import i18n from '../../i18n'
import { contactText } from '../../data/site'

/** Normalised error shape for every API call, so UI code handles one type. */
export class ApiError extends Error {
  /**
   * @param {string} message  Human-readable, safe to show to users
   * @param {{status?: number, code?: string, fieldErrors?: Record<string,string>, cause?: unknown}} [meta]
   */
  constructor(message, { status = 0, code = 'UNKNOWN', fieldErrors = {}, cause } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fieldErrors = fieldErrors
    this.cause = cause
  }
}

/** Maps any thrown value to a user-facing message in the active language. */
export function toUserMessage(err) {
  const t = (k) => i18n.t(`common:errors.${k}`)
  if (err instanceof ApiError) {
    if (err.code === 'NOT_CONNECTED') return i18n.t('common:errors.notConnected', contactText)
    if (err.code === 'TIMEOUT') return t('timeout')
    if (err.code === 'NETWORK') return t('network')
    if (err.status === 429) return t('rateLimit')
    if (err.status >= 500) return t('server')
    return err.message
  }
  return t('unexpected')
}
