/*
 * Parses a dollar amount typed by a visitor. Accepts thousands separators and an optional "$"
 * in either language ("1,250,000" in English, "1 250 000" or "1 250 000,50" in French).
 * Returns { value } or { error: 'negative' | 'number' }; blank input is { value: 0, empty: true }.
 */
export function parseAmount(raw, lang = 'en') {
  const s = String(raw ?? '').trim()
  if (!s) return { value: 0, empty: true }
  if (/^-|^\(.*\)$|-\s*\$?\s*\d/.test(s)) return { error: 'negative' }
  let c = s.replace(/[\s  $]/g, '')
  // French uses a comma for decimals; English uses it to group thousands.
  c = lang === 'fr' ? c.replace(',', '.') : c.replace(/,/g, '')
  if (!/^\d+(\.\d{1,2})?$/.test(c)) return { error: 'number' }
  return { value: Number(c) }
}
