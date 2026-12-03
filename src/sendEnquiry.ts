import { web3formsAccessKey } from './data'

export type Enquiry = {
  name: string
  company: string
  email: string
  phone: string
  workType: string
  location: string
  scope: string
}

export async function sendEnquiry(enquiry: Enquiry) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: web3formsAccessKey,
      subject: `Website enquiry from ${enquiry.name}`,
      from_name: 'Danspec Civil Website',
      replyto: enquiry.email,
      botcheck: '',
      name: enquiry.name,
      email: enquiry.email,
      company: enquiry.company,
      phone: enquiry.phone,
      work_type: enquiry.workType,
      location: enquiry.location,
      message: enquiry.scope,
    }),
  })

  let message = 'The enquiry could not be sent.'
  try {
    const body = (await response.json()) as { success?: boolean; message?: string }
    if (response.ok && body.success) return
    if (body.message) message = body.message
  } catch {
    // The service did not return JSON.
  }
  throw new Error(message)
}
