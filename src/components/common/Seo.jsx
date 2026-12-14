import { useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { config } from '../../lib/config'
import { currentLanguage, LANGUAGES } from '../../i18n'

/**
 * Per-route metadata in the active language. React 19 hoists these tags into <head>, and they
 * re-render when the language changes. <html lang> is kept in sync by src/i18n.
 * Both languages share the same URLs (the language is a stored preference, not a path), so no
 * per-language canonical/hreflang alternates are emitted; og:locale identifies the language.
 */
export default function Seo({ title, description, image = '/og-image.png', type = 'website', noindex = false }) {
  const { pathname } = useLocation()
  const { t } = useTranslation()
  const lang = currentLanguage()
  description ??= t('site.description')
  const fullTitle = title ? `${title} — ${t('seo.titleSuffix')}` : t('seo.defaultTitle')
  const url = `${config.siteUrl}${pathname === '/' ? '' : pathname}`
  const img = image.startsWith('http') ? image : `${config.siteUrl}${image}`
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content={lang.og} />
      {LANGUAGES.filter((l) => l.code !== lang.code).map((l) => <meta key={l.code} property="og:locale:alternate" content={l.og} />)}
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}
