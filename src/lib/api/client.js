import { config } from '../config'
import { ApiError } from './errors'

/**
 * Thin fetch wrapper: base URL, JSON, timeout, and normalised errors.
 * Authentication hooks can be added in `buildHeaders` once a backend exists
 * (e.g. a short-lived token from an auth provider — never a static API key).
 */
function buildHeaders(extra) {
  return { Accept: 'application/json', 'Content-Type': 'application/json', ...extra }
}

export async function request(path, { method = 'GET', body, headers, signal, timeoutMs = config.apiTimeoutMs } = {}) {
  if (!config.apiBaseUrl) {
    throw new ApiError('API base URL is not configured.', { code: 'NOT_CONFIGURED' })
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort('timeout'), timeoutMs)
  signal?.addEventListener('abort', () => controller.abort(signal.reason))

  let res
  try {
    res = await fetch(`${config.apiBaseUrl}${path}`, {
      method,
      headers: buildHeaders(headers),
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
      credentials: 'same-origin',
    })
  } catch (cause) {
    const timedOut = controller.signal.reason === 'timeout'
    throw new ApiError(timedOut ? 'Request timed out.' : 'Network error.', { code: timedOut ? 'TIMEOUT' : 'NETWORK', cause })
  } finally {
    clearTimeout(timer)
  }

  const isJson = res.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await res.json().catch(() => null) : null

  if (!res.ok) {
    throw new ApiError(data?.message || `Request failed (${res.status}).`, {
      status: res.status,
      code: data?.code || 'HTTP_ERROR',
      fieldErrors: data?.fieldErrors || {},
    })
  }
  return data
}

export const api = {
  get: (path, opts) => request(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => request(path, { ...opts, method: 'POST', body }),
}
