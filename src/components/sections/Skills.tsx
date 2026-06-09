'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { skills } from '@/data/portfolio'

const categories = [
  { key: 'languages', label: 'Languages' },
  { key: 'frameworks', label: 'Frameworks' },
  { key: 'libraries', label: 'Libraries' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'tools', label: 'Tools' },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('languages')

  const activeSkills = skills[activeCategory as keyof typeof skills]

  return (
    <section id="skills" ref={ref} className="py-24 px-[5%] relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-label mb-3">// Skills</div>
          <h2 className="section-title text-4xl md:text-5xl">
            Technologies I <span className="text-gradient">Master</span>
          </h2>
          <p className="text-neutral-400 mt-4 max-w-lg">
            Comprehensive tech stack for building enterprise mobile solutions
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat.key
                ? 'bg-primary/20 text-primary border border-primary/30 shadow-lg shadow-primary/10'
                : 'glass text-neutral-400 hover:text-neutral-200 hover:border-white/10'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {activeSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-elevated rounded-xl p-5 group hover:border-primary/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img src={skill.icon} alt={skill.name} className="w-7 h-7" />
                    <span className="font-display font-medium text-neutral-200 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-primary">{skill.level}%</span>
                </div>

                {/* Progress bar */}
                <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-tertiary"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Marquee of all tech */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 overflow-hidden"
        >
          <div className="flex gap-8 animate-marquee">
            {[...Object.values(skills).flat(), ...Object.values(skills).flat()].map((s, i) => (
              <div key={i} className="flex items-center gap-2 whitespace-nowrap text-neutral-500 text-sm">
                <img src={s.icon} alt={s.name} className="w-4 h-4" />
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
