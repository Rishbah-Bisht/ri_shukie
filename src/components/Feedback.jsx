import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations'
import { usePortfolio } from '../context/PortfolioContext'

export default function Feedback() {
  const { education, certifications } = usePortfolio()
  return (
    <section
      id="certifications"
      className="bg-[#F8F7F4] text-gray-900 py-20 md:py-32 px-5 sm:px-8 md:px-12"
    >
      {/* ══ Education ══ */}
      <motion.p
        {...fadeInUp(0)}
        className="text-accent text-xs md:text-sm font-semibold tracking-widest uppercase"
      >
        EDUCATION
      </motion.p>

      <motion.div
        {...fadeInUp(0.1)}
        className="mt-6 mb-16 md:mb-24 border border-white/60 rounded-lg p-6 md:p-10 max-w-3xl bg-white/45 backdrop-blur-md flex flex-col gap-6 shadow-sm hover:shadow-md transition-shadow duration-300"
      >
        <div className="flex items-center gap-4 sm:gap-6">
          {education.logo && (
            <div className="w-12 h-12 sm:w-16 sm:h-16  flex items-center justify-center  shrink-0 overflow-hidden">
              <img
                src={education.logo}
                alt={`${education.university} Logo`}
                className="w-full h-full object-contain"
              />
            </div>
          )}
          <div>
            <h3 className="text-lg sm:text-2xl md:text-3xl font-semibold tracking-widest uppercase text-gray-900 leading-tight">
              {education.university}
            </h3>
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-gray-400 mt-1">
              {education.location}
            </p>
          </div>
        </div>

        <div className="w-12 h-0.5 bg-accent mt-2 mb-2" />

        <div>
          <p className="text-sm md:text-base font-semibold tracking-widest uppercase text-gray-700">
            {education.degree}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mt-3">
            <p className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-gray-400">
              {education.period}
            </p>
            <span className="hidden sm:block text-gray-300">|</span>
            <p className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-accent">
              {education.status}
            </p>
          </div>
        </div>
      </motion.div>

      {/* ══ Certifications ══ */}
      <motion.p
        {...fadeInUp(0.15)}
        className="text-accent text-xs md:text-sm font-semibold tracking-widest uppercase"
      >
        CERTIFICATIONS
      </motion.p>

      <motion.h2
        {...fadeInUp(0.2)}
        className="text-2xl md:text-4xl lg:text-5xl font-semibold tracking-widest uppercase text-gray-900 mt-4 mb-12 md:mb-16"
      >
        CREDENTIALS
      </motion.h2>

      <motion.div
        {...staggerContainer(0.1)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
      >
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            {...staggerItem}
            id={`cert-card-${i}`}
            className="group border border-white/60 rounded-lg p-5 md:p-6 hover:border-accent/50 hover:shadow-md transition-all duration-300 flex items-start gap-4 bg-white/45 backdrop-blur-md shadow-sm"
          >
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
              <Award size={18} className="text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase text-gray-900 leading-snug">
                {cert.title}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                <p className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-gray-400">
                  {cert.issuer}
                </p>
                <span className="text-gray-300">•</span>
                <p className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-accent">
                  {cert.year}
                </p>
              </div>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-3 text-[10px] md:text-xs font-semibold tracking-widest uppercase text-accent hover:opacity-80 transition-opacity"
                  id={`cert-link-${i}`}
                >
                  VIEW CREDENTIAL
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
