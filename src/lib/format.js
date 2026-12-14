import i18n, { currentLanguage } from '../i18n'

/** Long-form date in the active language (e.g. "November 20, 2026" / "20 novembre 2026"). */
export const formatDate = (iso, locale = currentLanguage().locale) =>
  new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${iso}T12:00:00`))

export { i18n }
