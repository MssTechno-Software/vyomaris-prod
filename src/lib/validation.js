import i18n from '../i18n'

/**
 * Small, dependency-free validators. Each returns an error string or ''.
 * Messages come from common:validation, keyed by field, in the active language.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FREE_MAIL = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'proton.me', 'protonmail.com']

const msg = (key, opts) => i18n.t(`common:validation.${key}`, opts)

export const rules = {
  required: (field) => (v) => (String(v ?? '').trim() ? '' : msg(`required.${field}`)),
  minLength: (n, field) => (v) => (String(v ?? '').trim().length >= n ? '' : msg(`minLength.${field}`, { n })),
  maxLength: (n, field) => (v) => (String(v ?? '').length <= n ? '' : msg(`maxLength.${field}`, { n })),
  email: () => (v) => (EMAIL_RE.test(String(v ?? '').trim()) ? '' : msg('email')),
  phone: () => (v) => {
    const s = String(v ?? '').trim()
    if (!s) return ''
    return /^[+()\d\s.-]{7,20}$/.test(s) && (s.match(/\d/g) || []).length >= 7 ? '' : msg('phone')
  },
  choice: (field) => (v) => (v ? '' : msg(`choice.${field}`)),
  checked: (field) => (v) => (v ? '' : msg(`checked.${field}`)),
}

/** Soft hint only (not blocking): business email requested but personal accepted. */
export function isFreeMailDomain(email = '') {
  const domain = email.split('@')[1]?.toLowerCase().trim()
  return !!domain && FREE_MAIL.includes(domain)
}

export function validate(values, schema) {
  const errors = {}
  for (const [field, fns] of Object.entries(schema)) {
    for (const fn of fns) {
      const msg = fn(values[field])
      if (msg) { errors[field] = msg; break }
    }
  }
  return errors
}
