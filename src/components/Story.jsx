import { motion } from 'framer-motion'
import { fadeInLeft, fadeInRight, fadeInUp } from '../utils/animations'
import { usePortfolio } from '../context/PortfolioContext'

export default function Story() {
  const { profile, aboutStats } = usePortfolio()

  return (
    <section id="about" className="bg-[#F8F7F4] text-black py-20 md:py-32 px-5 sm:px-8 md:px-12">
      <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
        {/* Left column — portrait image */}
        <motion.div className="md:w-5/12" {...fadeInLeft}>
          <div className="rounded-lg overflow-hidden">
            <img
              id="about-portrait"
              src={profile.portrait}
              alt={profile.name}
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
          </div>
          <div className="w-16 h-0.5 bg-accent mt-6" />
        </motion.div>

        {/* Right column — copy & stats */}
        <motion.div className="md:w-7/12" {...fadeInRight}>
          <p
            id="about-label"
            className="text-accent text-xs md:text-sm font-semibold tracking-widest uppercase"
          >
            {profile.bioLabel || 'ABOUT ME'}
          </p>

          <h2
            id="about-headline"
            className="text-2xl md:text-4xl lg:text-5xl font-semibold tracking-widest uppercase text-black mt-4 leading-tight"
          >
            {profile.bioHeadline || 'CODE. CREATE. CONQUER.'}
          </h2>

          <p
            id="about-body-1"
            className="text-xs md:text-sm font-semibold tracking-wide uppercase text-black/70 mt-6 leading-relaxed max-w-lg"
          >
            {profile.bioParagraph1}
          </p>

          <p
            id="about-body-2"
            className="text-xs md:text-sm font-semibold tracking-wide uppercase text-black/70 mt-4 leading-relaxed max-w-lg"
          >
            {profile.bioParagraph2}
          </p>

          {/* Mini stats */}
          <div className="flex gap-8 md:gap-12 mt-10">
            {aboutStats.map((stat, i) => (
              <motion.div key={stat.label} {...fadeInUp(0.2 + i * 0.12)}>
                <p
                  id={`about-stat-value-${i}`}
                  className="text-2xl md:text-3xl font-semibold text-black"
                >
                  {stat.value}
                </p>
                <p
                  id={`about-stat-label-${i}`}
                  className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-black/50 mt-1"
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

