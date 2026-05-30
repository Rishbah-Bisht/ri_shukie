import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { fadeUp, slideUp } from '../utils/animations'
import { usePortfolio } from '../context/PortfolioContext'

export default function Hero() {
  const { profile, stats } = usePortfolio()

  return (
    <section className="relative min-h-screen flex flex-col font-inter text-black" id="hero">
      {/* ── background video ── */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={profile.videoUrl}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* ── content overlay ── */}
      <div className="relative z-10 flex flex-col min-h-screen justify-between">
        {/* spacer for fixed navbar */}
        <div className="h-16 md:h-20 shrink-0" />

        {/* ════════ UPPER SECTION ════════ */}
        <div className="px-5 sm:px-8 md:px-12 pt-6 md:pt-12 flex flex-col items-end w-full shrink-0">
          <div className="w-full text-right flex flex-col items-end gap-6">
            {/* Main Heading (Prominent Intro) */}
            <h1 className="text-right font-semibold uppercase tracking-tight select-none" id="main-heading">
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-black"
                  style={{
                    fontSize: 'clamp(2.5rem, 8.5vw, 8rem)',
                    lineHeight: 0.9,
                  }}
                  variants={slideUp(0)}
                  initial="initial"
                  animate="animate"
                >
                 Rishabh
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-accent"
                  style={{
                    fontSize: 'clamp(2.5rem, 8.5vw, 8rem)',
                    lineHeight: 0.9,
                  }}
                  variants={slideUp(1)}
                  initial="initial"
                  animate="animate"
                >
                  Bisht
                </motion.span>
              </span>
            </h1>

            {/* Project, Tech Stack & Certificate Stats */}
            <div className="flex gap-6 sm:gap-10 justify-end">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  initial="initial"
                  animate="animate"
                  custom={i + 2}
                  className="text-right"
                  id={`stat-${i}`}
                >
                  <p
                    className="font-semibold leading-none text-black"
                    style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
                  >
                    <span className="text-accent" style={{ fontSize: '0.5em' }}>
                      +
                    </span>
                    <span>{stat.number}</span>
                  </p>
                  <p className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase whitespace-pre-line leading-tight mt-1 text-black/500">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Spacer to push description, tagline and CTA to bottom */}
        <div className="flex-1" />

        {/* ════════ BOTTOM SECTION ════════ */}
        <div className="px-5 sm:px-8 md:px-12 pb-8 md:pb-12 flex flex-col gap-6 md:gap-12 shrink-0">
          {/* Row A — tagline + CTA */}
          <div className="flex items-center justify-between gap-4">
            <motion.p
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={4}
              className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase max-w-[130px] sm:max-w-[160px] md:max-w-xs"
              id="tagline"
            >
              {profile.tagline.split('\n').map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx < profile.tagline.split('\n').length - 1 && <br />}
                </React.Fragment>
              ))}
            </motion.p>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={5}
              className="flex items-center gap-1 text-base sm:text-xl md:text-2xl font-semibold text-accent whitespace-nowrap hover:opacity-80 transition-opacity duration-200"
              id="cta-get-in-touch"
            >
              Get In Touch
              <ArrowUpRight className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
            </motion.a>
          </div>

          {/* Row B — description */}
          <div className="flex items-end justify-between gap-3 sm:gap-4">
            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={6}
              className="w-full max-w-[280px] md:max-w-[400px]"
              id="description-block"
            >
              <p className="text-[9px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-left text-black/70">
                {profile.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

