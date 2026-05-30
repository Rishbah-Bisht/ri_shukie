import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { fadeDown, EASE } from '../utils/animations'

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certifications', id: 'certifications' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* lock body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* ════════ FIXED NAVBAR ════════ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 sm:px-8 md:px-12 pt-5 md:pt-6 pb-4 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        }`}
        id="main-nav"
      >
        {/* logo */}
        <motion.a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          variants={fadeDown}
          initial="initial"
          animate="animate"
          custom={0}
          className="w-8 h-8 rounded-full border-2 border-accent flex items-center justify-center cursor-pointer"
          id="nav-logo"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
        </motion.a>

        {/* desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              variants={fadeDown}
              initial="initial"
              animate="animate"
              custom={i + 1}
              className="text-sm font-semibold tracking-widest uppercase text-black hover:text-accent transition-colors duration-200"
              id={`nav-link-${link.id}`}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* hamburger */}
        <motion.button
          variants={fadeDown}
          initial="initial"
          animate="animate"
          custom={5}
          onClick={() => setMenuOpen(true)}
          className="w-9 h-9 rounded-full bg-black flex flex-col items-center justify-center gap-1 cursor-pointer"
          aria-label="Open menu"
          id="nav-hamburger"
        >
          <span className="w-4 h-0.5 bg-white" />
          <span className="w-4 h-0.5 bg-white" />
          <span className="w-4 h-0.5 bg-white" />
        </motion.button>
      </nav>

      {/* ════════ MOBILE MENU OVERLAY ════════ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-50 bg-white flex flex-col px-5 sm:px-8 md:px-12 pt-5 md:pt-6 pb-8"
            id="mobile-menu"
          >
            {/* top row */}
            <div className="flex items-center justify-between">
              <div
                className="w-8 h-8 rounded-full border-2 border-accent flex items-center justify-center"
                id="mobile-menu-logo"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-accent" />
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="w-9 h-9 rounded-full bg-black flex items-center justify-center cursor-pointer"
                aria-label="Close menu"
                id="mobile-menu-close"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* nav links */}
            <div className="flex flex-col gap-8 mt-16">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: EASE }}
                  className="text-3xl font-semibold tracking-widest uppercase text-black hover:text-accent transition-colors duration-200"
                  id={`mobile-nav-${link.id}`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* bottom CTA */}
            <motion.div
              className="mt-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4, ease: EASE }}
            >
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="flex items-center gap-1 text-xl font-semibold text-accent hover:opacity-80 transition-opacity duration-200"
                id="mobile-cta-contact"
              >
                Get In Touch
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
