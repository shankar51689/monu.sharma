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
          <div className="section-label mb-3"> Skills</div>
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
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
          >
            {activeSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative flex flex-col items-center justify-center p-6 glass rounded-2xl group hover:bg-white/[0.02] border border-white/5 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Glow Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon Container */}
                <div className="relative w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/5 group-hover:border-primary/20">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className={`w-8 h-8 object-contain drop-shadow-lg filter group-hover:brightness-110 transition-all ${skill.icon.includes('github') || skill.icon.includes('archlinux') ? 'brightness-0 invert opacity-80 group-hover:opacity-100' : ''
                      }`}
                  />
                </div>

                {/* Skill Name */}
                <span className="relative font-display font-medium text-neutral-300 group-hover:text-white transition-colors text-center text-sm tracking-wide">
                  {skill.name}
                </span>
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
