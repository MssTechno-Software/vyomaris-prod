import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

/*
 * Bilingual setup (English default, French). Every namespace is bundled with the app, so
 * switching language is instant: no network request, no loading state, no key flashes.
 * The visitor's choice is stored in localStorage under STORAGE_KEY and restored on every visit;
 * the browser's own language is deliberately NOT consulted, so first visits open in English.
 */
export const STORAGE_KEY = 'vyomaris_language'
export const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English', locale: 'en-CA', og: 'en_CA' },
  { code: 'fr', short: 'FR', label: 'Français', locale: 'fr-CA', og: 'fr_CA' },
]

const modules = import.meta.glob('./locales/*/*.json', { eager: true, import: 'default' })
const resources = {}
for (const [path, data] of Object.entries(modules)) {
  const [, lng, ns] = path.match(/\.\/locales\/(\w+)\/(\w+)\.json$/)
  ;(resources[lng] ??= {})[ns] = data
}

const detector = new LanguageDetector(null, {
  order: ['localStorage'],
  lookupLocalStorage: STORAGE_KEY,
  caches: ['localStorage'],
})

i18n
  .use(detector)
  .use(initReactI18next)
  .init({
    resources,
    ns: Object.keys(resources.en),
    defaultNS: 'common',
    fallbackLng: 'en',
    supportedLngs: LANGUAGES.map((l) => l.code),
    load: 'languageOnly',
    nonExplicitSupportedLngs: false,
    returnNull: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    // Report genuinely missing keys during development instead of hiding them.
    saveMissing: import.meta.env.DEV,
    missingKeyHandler: (lngs, ns, key) => console.warn(`[i18n] Missing "${ns}:${key}" for ${lngs.join(', ')}`),
  })

function syncDocument(lng) {
  const code = LANGUAGES.some((l) => l.code === lng) ? lng : 'en'
  document.documentElement.lang = code === 'fr' ? 'fr-CA' : 'en-CA'
  try { localStorage.setItem(STORAGE_KEY, code) } catch { /* storage unavailable: keep in memory */ }
}
syncDocument(i18n.resolvedLanguage)
i18n.on('languageChanged', syncDocument)

/** The active language's metadata (code, locale for Intl, Open Graph locale). */
export const currentLanguage = () => LANGUAGES.find((l) => l.code === i18n.resolvedLanguage) ?? LANGUAGES[0]

export default i18n
