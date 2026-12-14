import { apiRequest } from './api.js'

// Optional: set VITE_FORM_ENDPOINT (e.g. a Formspree URL) to receive messages without hosting the API.
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

async function sendToFormService({ website, ...message }) {
  if (website) return
  let response
  try {
    response = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(message) })
  } catch {
    throw new Error('Your note could not be sent. Please check your connection and try again.')
  }
  if (!response.ok) throw new Error('Your note could not be sent. Please try again.')
}

export const sendContactMessage = (message) => FORM_ENDPOINT ? sendToFormService(message) : apiRequest('/contact', { method: 'POST', body: message })
