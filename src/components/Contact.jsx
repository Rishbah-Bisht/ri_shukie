import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react'
import { fadeInLeft, fadeInUp } from '../utils/animations'
import { usePortfolio } from '../context/PortfolioContext'
import { Link } from 'react-router-dom'

/* inline SVG components for brand icons */
const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
)

export default function Contact() {
  const { contact, profile } = usePortfolio()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState('success')

  const socialIcons = [
    { Icon: Mail, label: 'Email', href: `mailto:${contact.email}` },
    { Icon: GithubIcon, label: 'GitHub', href: contact.github },
    { Icon: LinkedinIcon, label: 'LinkedIn', href: contact.linkedin },
    { Icon: TwitterIcon, label: 'Twitter', href: contact.twitter },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatusType('error')
      setStatusMessage('PLEASE FILL OUT ALL FIELDS.')
      return
    }

    setSending(true)
    setStatusMessage('')

    const targetUrl = import.meta.env.DEV 
      ? 'http://localhost:3001/api/send' 
      : '/api/send'

    try {
      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      })

      const result = await response.json()
      if (response.ok) {
        setStatusType('success')
        setStatusMessage('MESSAGE SENT SUCCESSFULLY!')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatusType('error')
        setStatusMessage(result.error || 'FAILED TO SEND MESSAGE.')
      }
    } catch (err) {
      console.error(err)
      setStatusType('error')
      setStatusMessage('COULD NOT CONNECT TO SERVER.')
    } finally {
      setSending(false)
      setTimeout(() => setStatusMessage(''), 5000)
    }
  }

  return (
    <section id="contact" className="bg-[#F8F7F4] text-black py-20 md:py-32 px-5 sm:px-8 md:px-12">
      {/* Top area */}
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 mb-16 md:mb-24">
        {/* Left — headline & contact info */}
        <motion.div className="md:w-1/2" {...fadeInLeft}>
          <p
            id="contact-label"
            className="text-accent text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            CONTACT
          </p>

          <h2
            id="contact-headline"
            className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-widest uppercase leading-tight mt-4"
          >
            <span className="block text-black">LET'S</span>
            <span className="block text-accent">CONNECT</span>
          </h2>

          {/* Contact details */}
          <div className="mt-10 space-y-4">
            <a
              id="contact-email"
              href={`mailto:${contact.email}`}
              className="flex items-center gap-3 text-sm md:text-base font-semibold tracking-widest uppercase text-black hover:text-accent transition-colors group"
            >
              <Mail className="w-4 h-4 text-accent" />
              {contact.email}
            </a>

            <a
              id="contact-phone"
              href={`tel:${contact.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 text-sm md:text-base font-semibold tracking-widest uppercase text-black hover:text-accent transition-colors group"
            >
              <Phone className="w-4 h-4 text-accent" />
              {contact.phone}
            </a>

            <p
              id="contact-location"
              className="flex items-center gap-3 text-sm md:text-base font-semibold tracking-widest uppercase text-black/60"
            >
              <MapPin className="w-4 h-4 text-accent" />
              {contact.location}
            </p>
          </div>

          {/* Social icons */}
          <div className="flex gap-4 mt-8">
            {socialIcons.map(({ Icon, label, href }, i) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                id={`contact-social-${i}`}
                aria-label={label}
                className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-black hover:text-accent hover:border-accent/50 transition-all duration-300 cursor-pointer"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — contact form */}
        <motion.div className="md:w-1/2" {...fadeInUp(0.15)}>
          <form
            id="contact-form"
            className="flex flex-col gap-6"
            onSubmit={handleSubmit}
          >
            <motion.div {...fadeInUp(0.2)}>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                disabled={sending}
                placeholder="YOUR NAME"
                className="w-full bg-transparent border-b border-black/20 focus:border-accent outline-none py-3 text-sm font-semibold tracking-widest uppercase text-black placeholder:text-black/30 transition-colors disabled:opacity-50"
              />
            </motion.div>

            <motion.div {...fadeInUp(0.3)}>
              <input
                id="contact-email-input"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                disabled={sending}
                placeholder="YOUR EMAIL"
                className="w-full bg-transparent border-b border-black/20 focus:border-accent outline-none py-3 text-sm font-semibold tracking-widest uppercase text-black placeholder:text-black/30 transition-colors disabled:opacity-50"
              />
            </motion.div>

            <motion.div {...fadeInUp(0.4)}>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                disabled={sending}
                placeholder="YOUR MESSAGE"
                className="w-full bg-transparent border-b border-black/20 focus:border-accent outline-none py-3 text-sm font-semibold tracking-widest uppercase text-black placeholder:text-black/30 transition-colors h-32 resize-none disabled:opacity-50"
              />
            </motion.div>

            <motion.div {...fadeInUp(0.5)} className="flex flex-col gap-2">
              <button
                id="contact-submit"
                type="submit"
                disabled={sending}
                className="mt-6 bg-accent text-white px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase hover:bg-accent/90 transition-colors flex items-center gap-2 w-fit disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer animate-none"
              >
                {sending ? 'SENDING...' : 'SEND MESSAGE'}
                <ArrowUpRight className="w-5 h-5" />
              </button>
              {statusMessage && (
                <p className={`text-[10px] md:text-xs font-semibold tracking-widest uppercase mt-2 ${statusType === 'error' ? 'text-red-500' : 'text-accent'}`}>
                  {statusMessage}
                </p>
              )}
            </motion.div>
          </form>
        </motion.div>
      </div>

      {/* Footer bar */}
      <footer className="border-t border-black/10 pt-6 mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p
          id="contact-copyright"
          className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-black/40"
        >
          © 2026 {profile.name}. ALL RIGHTS RESERVED.
        </p>

        <div className="flex items-center gap-4">
          <Link
            id="contact-admin-link"
            to="/admin"
            className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-black/40 hover:text-accent transition-colors"
          >
            ADMIN PANEL
          </Link>
          <span className="text-black/20 text-xs">|</span>
          <button
            id="contact-back-to-top"
            onClick={scrollToTop}
            className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-black/40 hover:text-accent transition-colors cursor-pointer"
          >
            BACK TO TOP
          </button>
        </div>
      </footer>
    </section>
  )
}
