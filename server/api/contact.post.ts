import nodemailer from 'nodemailer'

interface ContactPayload {
  fullName?: string
  email?: string
  message?: string
}

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactPayload>(event)
  const fullName = body.fullName?.trim() || ''
  const email = body.email?.trim() || ''
  const message = body.message?.trim() || ''

  if (!fullName || !email || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide your name, email address, and message.'
    })
  }

  if (!isValidEmail(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide a valid email address.'
    })
  }

  const config = useRuntimeConfig()
  const smtp = config.smtp

  if (!smtp.host || !smtp.user || !smtp.pass || !smtp.fromEmail) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Email service is not configured.'
    })
  }

  const toEmail = smtp.toEmail || config.public.contactEmail
  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass
    }
  })

  await transporter.sendMail({
    from: `"${config.public.companyName}" <${smtp.fromEmail}>`,
    to: toEmail,
    replyTo: `"${fullName}" <${email}>`,
    subject: `Website inquiry from ${fullName}`,
    text: [
      `Name: ${fullName}`,
      `Email: ${email}`,
      '',
      'Message:',
      message
    ].join('\n'),
    html: `
      <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
    `
  })

  return { ok: true }
})
