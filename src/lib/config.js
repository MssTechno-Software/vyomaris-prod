/**
 * Central runtime configuration. Reads only public VITE_* variables.
 * Never place secrets in these variables: they are bundled into client code.
 */
const env = import.meta.env

const trimSlash = (v = '') => v.replace(/\/+$/, '')

export const config = Object.freeze({
  // Without VITE_SITE_URL, canonical and share URLs use the address the site is served from.
  siteUrl: trimSlash(env.VITE_SITE_URL || globalThis.location?.origin),
  apiBaseUrl: trimSlash(env.VITE_API_BASE_URL || ''),
  apiTimeoutMs: Number(env.VITE_API_TIMEOUT_MS) || 15000,
  analyticsId: env.VITE_ANALYTICS_ID || '',
  isDev: env.DEV,
})

/** True when no backend is configured: Insights shows the articles in data/mock and the enquiry form cannot send. */
export const isMockMode = !config.apiBaseUrl
