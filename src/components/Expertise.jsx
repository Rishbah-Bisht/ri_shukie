import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations'
import { usePortfolio } from '../context/PortfolioContext'

export default function Expertise() {
  const { skills } = usePortfolio()

  return (
    <section
      id="skills"
      className="bg-[#F8F7F4] text-gray-900 py-20 md:py-32 px-5 sm:px-8 md:px-12"
    >
      {/* ── Section label ── */}
      <motion.p
        {...fadeInUp(0)}
        className="text-accent text-xs md:text-sm font-semibold tracking-widest uppercase"
      >
        SKILLS
      </motion.p>

      {/* ── Headline ── */}
      <motion.h2
        {...fadeInUp(0.1)}
        className="text-2xl md:text-4xl lg:text-5xl font-semibold tracking-widest uppercase text-gray-900 mt-4 mb-12 md:mb-20"
      >
        WHAT I BRING
      </motion.h2>

      {/* ── Skill groups ── */}
      {skills.map((group, gi) => (
        <div key={group.category} className={gi > 0 ? 'mt-12 md:mt-16' : ''}>
          <motion.p
            {...fadeInUp(0.1 + gi * 0.1)}
            className="text-accent text-[10px] md:text-xs font-semibold tracking-widest uppercase mb-6 md:mb-8"
          >
            {group.category}
          </motion.p>

          <motion.div
            {...staggerContainer(0.08)}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {group.skills.map((skill, si) => {
              const Icon = LucideIcons[skill.iconName] || LucideIcons.Code
              return (
                <motion.div
                  key={skill.name}
                  {...staggerItem}
                  id={`skill-${group.category.toLowerCase()}-${si}`}
                  className="group border border-gray-200 rounded-lg p-5 md:p-6 hover:border-accent/50 transition-colors duration-300 bg-white"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={20}
                      className="text-accent transition-transform duration-300 group-hover:translate-x-1"
                    />
                    <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase text-gray-900">
                      {skill.name}
                    </h3>
                  </div>
                  <p className="text-[10px] md:text-xs font-semibold tracking-wide uppercase text-gray-400 mt-3 leading-relaxed">
                    {skill.desc}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      ))}
    </section>
  )
}
