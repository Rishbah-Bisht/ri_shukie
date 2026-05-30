import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY || 're_NC3SHyns_5WW7tbhqK2MnFEfKR2smj1io')

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  )

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD NOT ALLOWED.' })
  }

  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'NAME, EMAIL, AND MESSAGE ARE REQUIRED.' })
  }

  try {
    const data = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'rishabhbisht69@gmail.com',
      subject: `NEW PORTFOLIO MESSAGE FROM ${name.toUpperCase()}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #5E0ED7; border-bottom: 2px solid #5E0ED7; padding-bottom: 10px; margin-top: 0; text-transform: uppercase; font-size: 18px; tracking-widest: 0.1em;">New Portfolio Message</h2>
          <p style="margin: 15px 0;"><strong>NAME:</strong> ${name.toUpperCase()}</p>
          <p style="margin: 15px 0;"><strong>EMAIL:</strong> <a href="mailto:${email}" style="color: #5E0ED7; text-decoration: none;">${email.toUpperCase()}</a></p>
          <div style="margin-top: 25px; padding: 15px; background-color: #F8F7F4; border-left: 4px solid #5E0ED7; border-radius: 4px;">
            <p style="margin: 0; white-space: pre-wrap; font-weight: 500; color: #1a1a1a;">${message.toUpperCase()}</p>
          </div>
        </div>
      `
    })
    res.status(200).json({ success: true, data })
  } catch (error) {
    res.status(500).json({ error: error.message || 'FAILED TO SEND EMAIL.' })
  }
}
