/**
 * Central runtime configuration. Reads only public VITE_* variables.
 * Never place secrets in these variables: they are bundled into client code.
 */
const env = import.meta.env

const trimSlash = (v = '') => v.replace(/\/+$/, '')

export const config = Object.freeze({
  siteUrl: trimSlash(env.VITE_SITE_URL || 'https://www.vyomoris.com'),
  apiBaseUrl: trimSlash(env.VITE_API_BASE_URL || ''),
  apiTimeoutMs: Number(env.VITE_API_TIMEOUT_MS) || 15000,
  analyticsId: env.VITE_ANALYTICS_ID || '',
  isDev: env.DEV,
})

/** True when no backend is configured: services fall back to local mock behaviour. */
export const isMockMode = !config.apiBaseUrl
