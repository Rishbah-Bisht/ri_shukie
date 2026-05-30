import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { fadeInUp, scaleIn } from '../utils/animations'
import { usePortfolio } from '../context/PortfolioContext'

export default function Studios() {
  const { projects } = usePortfolio()
  return (
    <section id="projects" className="bg-[#F8F7F4] text-black py-20 md:py-32 px-5 sm:px-8 md:px-12">
      <motion.p
        id="projects-label"
        className="text-accent text-xs md:text-sm font-semibold tracking-widest uppercase"
        {...fadeInUp(0)}
      >
        PROJECTS
      </motion.p>

      <motion.h2
        id="projects-headline"
        className="text-2xl md:text-4xl lg:text-5xl font-semibold tracking-widest uppercase text-black mt-4 mb-12 md:mb-20"
        {...fadeInUp(0.1)}
      >
        WHAT I'VE BUILT
      </motion.h2>

      {/* Project cards */}
      <div className="flex flex-col gap-12 md:gap-16">
        {projects.map((project, i) => (
          <React.Fragment key={project.title}>
            {/* Elegant Divider between projects */}
            {i > 0 && (
              <motion.div
                {...fadeInUp(0)}
                className="w-full flex items-center justify-center gap-4 py-8 md:py-12 select-none"
              >
                <div className="h-[1px] bg-gray-200 flex-1" />
                <div className="flex items-center gap-2 px-3">
                  <span className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-accent">
                    0{i + 1}
                  </span>
                  <span className="text-[9px] md:text-[10px] font-semibold tracking-widest uppercase text-gray-400">
                    / NEXT PROJECT
                  </span>
                </div>
                <div className="h-[1px] bg-gray-200 flex-1" />
              </motion.div>
            )}

            <motion.div
              id={`project-card-${i}`}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 md:gap-10 items-center`}
              {...scaleIn(i * 0.12)}
            >
            {/* Image */}
            <div className="md:w-1/2 w-full relative group rounded-lg overflow-hidden cursor-pointer">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[250px] md:h-[350px] lg:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm md:text-base font-semibold tracking-widest uppercase text-white flex items-center gap-2 hover:underline"
                    id={`project-live-${i}`}
                  >
                    VIEW LIVE
                    <ExternalLink className="w-5 h-5" />
                  </a>
                ) : (
                  <span className="text-sm md:text-base font-semibold tracking-widest uppercase text-white/70">
                    COMING SOON
                  </span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="md:w-1/2 w-full">
              <p className="text-accent text-[10px] md:text-xs font-semibold tracking-widest uppercase">
                {project.category}
              </p>
              <h3 className="text-xl md:text-3xl lg:text-4xl font-semibold tracking-widest uppercase text-black mt-2 leading-tight">
                {project.title}
              </h3>
              <p className="text-sm md:text-base font-semibold tracking-widest uppercase text-black/50 mt-1">
                {project.subtitle}
              </p>

              {/* Features list */}
              <ul className="mt-6 space-y-2">
                {project.features.map((feat, fi) => (
                  <li
                    key={fi}
                    className="flex items-start gap-2 text-[10px] md:text-xs font-semibold tracking-wide uppercase text-black/70"
                  >
                    <span className="text-accent mt-0.5">▸</span>
                    {feat}
                  </li>
                ))}
              </ul>

              {/* Live link button */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 text-sm font-semibold tracking-widest uppercase text-accent hover:opacity-80 transition-opacity"
                  id={`project-link-${i}`}
                >
                  VISIT PROJECT
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}
