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
 * MOCK MODE (default): simulates latency and returns a local reference.
 *   NOTHING is sent or stored. A visible notice is shown in development builds.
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

  if (isMockMode) {
    await new Promise((r) => setTimeout(r, 900))
    // Allows QA to exercise the error state: use an email containing "+fail".
    if (payload.email.includes('+fail')) {
      throw new ApiError('Simulated server error (mock mode).', { status: 503, code: 'MOCK_FAILURE' })
    }
    track('enquiry_submitted', { service: payload.service, mode: 'mock' })
    return { id: `MOCK-${Date.now().toString(36).toUpperCase()}`, receivedAt: payload.submittedAt, mock: true }
  }

  const result = await api.post('/enquiries', payload)
  track('enquiry_submitted', { service: payload.service })
  return result
}
