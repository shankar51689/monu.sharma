'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { experience } from '@/data/portfolio'
import { Briefcase, MapPin, Calendar } from 'lucide-react'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" ref={ref} className="py-24 px-[5%] relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="section-label mb-3"> Experience</div>
          <h2 className="section-title text-4xl md:text-5xl">
            My <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto">
            From education to enterprise development — building impactful mobile solutions
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[20px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px]">
            <motion.div
              initial={{ height: 0 }}
              animate={isInView ? { height: '100%' } : {}}
              transition={{ duration: 2, ease: 'easeInOut' }}
              className="w-full bg-gradient-to-b from-primary via-secondary to-tertiary rounded-full"
            />
          </div>

          {/* Experience Items */}
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.3, duration: 0.6 }}
              className={`relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
            >
              {/* Timeline dot */}
              <div className="absolute left-[12px] md:left-1/2 md:-translate-x-1/2 w-[18px] h-[18px] rounded-full z-10">
                <div className={`w-full h-full rounded-full ${exp.type === 'current'
                    ? 'bg-green-400 shadow-lg shadow-green-400/40'
                    : 'bg-gradient-to-br from-primary to-secondary'
                  } flex items-center justify-center`}>
                  <div className="w-2 h-2 rounded-full bg-neutral-950" />
                </div>
                {exp.type === 'current' && (
                  <div className="absolute inset-0 rounded-full bg-green-400/30 animate-ping" />
                )}
              </div>

              {/* Content Card */}
              <div className={`ml-12 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="group relative glass rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-black/20 overflow-hidden">
                  {/* Top accent line */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${i % 2 === 0 ? 'from-primary/60 to-transparent' : 'from-transparent to-primary/60 md:bg-gradient-to-l'}`} />

                  {/* Period badge */}
                  <div className="flex items-center gap-2 text-xs text-tertiary font-mono mb-3">
                    <Calendar size={12} />
                    {exp.period}
                  </div>

                  {/* Title & Company */}
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-gradient transition-all">
                    {exp.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2 text-sm text-neutral-400">
                    <div className="flex items-center gap-1.5">
                      <Briefcase size={13} className="text-secondary" />
                      {exp.company}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-primary" />
                      {exp.location}
                    </div>
                  </div>

                  {/* Points */}
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((point, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.8 + i * 0.3 + j * 0.1 }}
                        className="text-sm text-neutral-400 leading-relaxed flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                        {point}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-[0.65rem] font-mono bg-primary/10 text-primary/80 border border-primary/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Education milestone at bottom */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2 }}
            className="relative flex items-start gap-6 flex-row"
          >
            <div className="absolute left-[12px] md:left-1/2 md:-translate-x-1/2 w-[18px] h-[18px] rounded-full bg-gradient-to-br from-tertiary to-primary flex items-center justify-center z-10">
              <div className="w-2 h-2 rounded-full bg-neutral-950" />
            </div>
            <div className="ml-12 md:ml-0 md:w-[45%] md:pr-12">
              <div className="glass rounded-xl p-5">
                <div className="text-xs text-tertiary font-mono mb-2 flex items-center gap-2">
                  <Calendar size={12} />
                  Aug 2021
                </div>
                <h3 className="font-display font-semibold text-lg">B.Tech - Computer Science</h3>
                <p className="text-sm text-neutral-400 mt-1">IIMT University, Meerut, U.P</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
