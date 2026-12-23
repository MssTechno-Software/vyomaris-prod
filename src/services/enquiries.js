import { api } from '../lib/api/client'
import { ApiError } from '../lib/api/errors'
import { isMockMode } from '../lib/config'
import { track } from '../lib/analytics'

/**
 * Enquiry submission boundary.
 *
 * LIVE MODE (VITE_API_BASE_URL set): POST {base}/enquiries with the payload below.
 *   The backend is expected to validate, store, forward to CRM, and send email
 *   notifications. Expected response: { id: string, receivedAt: ISOString }.
 *   This endpoint is a proposed contract only — no backend exists yet.
 *
 * NO BACKEND (default): nothing can be sent, so the submission fails with NOT_CONNECTED and the form
 *   tells the visitor to email or call instead. It never reports success for an unsent enquiry.
 */
export async function submitEnquiry(form) {
  const payload = {
    service: form.service,
    name: form.name.trim(),
    email: form.email.trim().toLowerCase(),
    company: form.company.trim(),
    phone: form.phone.trim() || null,
    message: form.message.trim(),
    consent: !!form.consent,
    source: typeof window !== 'undefined' ? window.location.pathname : '',
    submittedAt: new Date().toISOString(),
  }

  if (isMockMode) throw new ApiError('No enquiry backend is configured.', { code: 'NOT_CONNECTED' })

  const result = await api.post('/enquiries', payload)
  track('enquiry_submitted', { service: payload.service })
  return result
}
