import { config } from './config'

/**
 * Analytics boundary. Disabled unless VITE_ANALYTICS_ID is set AND a provider
 * script has been added (see docs/03-integrations.md). Components call `track`
 * without knowing which provider is used. Consent handling should be added here.
 */
export function track(event, props = {}) {
  if (!config.analyticsId) {
    if (config.isDev) console.debug('[analytics:disabled]', event, props)
    return
  }
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...props })
}

export function trackPageView(path) {
  track('page_view', { page_path: path })
}
