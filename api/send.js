import { Resend } from 'resend'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { firstName, lastName, email, phone, message } = req.body || {}

  if (!email || !message) {
    return res.status(400).json({ error: 'Email and message are required.' })
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim()

  if (!resendApiKey) {
    return res.status(500).json({ error: 'Server is missing RESEND_API_KEY.' })
  }

  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim()

  if (!contactToEmail) {
    return res.status(500).json({ error: 'Server is missing CONTACT_TO_EMAIL.' })
  }

  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>'
  const safeFirstName = firstName?.trim() || 'N/A'
  const safeLastName = lastName?.trim() || ''
  const safePhone = phone?.trim() || 'Not provided'
  const safeEmail = email.trim()
  const safeMessage = message.trim()
  const fullName = `${safeFirstName} ${safeLastName}`.trim()
  const resend = new Resend(resendApiKey)

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [contactToEmail],
      replyTo: safeEmail,
      subject: `New portfolio message from ${fullName}`,
      html: `
        <h2>New contact form message</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage.replace(/\n/g, '<br />')}</p>
      `,
    })

    if (error) {
      return res.status(500).json({
        error: error.message || 'Resend rejected the email request.',
      })
    }

    return res.status(200).json({ success: true, data })
  } catch (error) {
    return res.status(500).json({
      error: error?.message || 'Unable to send email at the moment.',
    })
  }
}
