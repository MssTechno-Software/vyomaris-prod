/**
 * Official Vyomaris contact details, and the only place they are written in the app: the footer,
 * mobile menu, Contact page, privacy notice, form messages and structured data all read from here.
 * (index.html repeats the email and the phone in its <noscript> text.)
 * Add only information Vyomaris has confirmed. Translated text lives in
 * src/i18n/locales/{en,fr}/common.json under `site`.
 */
export const site = {
  name: 'Vyomaris',
  email: 'suji@vyomaris.com',
  phone: '(416) 399-2622',
  phoneHref: 'tel:+14163992622',
  address: '7300 Warden Ave, Markham, L3R 9Y6',
}

/** Values for translated sentences that mention {{email}}, {{phone}} or {{address}}. */
export const contactText = { email: site.email, phone: site.phone, address: site.address }

/** schema.org Organization for JSON-LD. */
export const organizationSchema = (url) => ({
  '@type': 'Organization',
  name: site.name,
  url,
  email: site.email,
  telephone: site.phone,
  address: { '@type': 'PostalAddress', streetAddress: '7300 Warden Ave', addressLocality: 'Markham', postalCode: 'L3R 9Y6' },
})
