'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo, education, stats } from '@/data/portfolio'
import { MapPin, GraduationCap, Calendar, Lightbulb, Zap, Code2, Users } from 'lucide-react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-24 px-[5%] relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label mb-3">// About Me</div>
          <h2 className="section-title text-4xl md:text-5xl">
            Building Mobile Experiences<br />
            <span className="text-gradient">That Matter</span>
          </h2>
          <p className="text-neutral-400 mt-4 max-w-xl leading-relaxed">
            Mobile Application Developer specializing in enterprise & government applications.
            4+ years of experience building scalable systems across Android, Flutter, and React Native.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left - About Card with Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="glass-elevated rounded-2xl p-6 space-y-5">
              {/* Profile Section */}
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/30">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{personalInfo.name}</h3>
                  <p className="text-sm text-neutral-400">{personalInfo.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-xs text-green-400">Open to opportunities</span>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="text-neutral-400 text-sm leading-relaxed">
                {personalInfo.description}
              </p>

              {/* Location */}
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <MapPin size={14} className="text-primary" />
                <span>{personalInfo.location}</span>
              </div>

              {/* Education */}
              <div className="space-y-3 pt-2 border-t border-white/5">
                <h4 className="text-sm font-semibold text-neutral-300 flex items-center gap-2">
                  <GraduationCap size={16} className="text-secondary" />
                  Education
                </h4>
                {education.map((edu, i) => (
                  <div key={i} className="pl-6 border-l border-secondary/20 space-y-0.5">
                    <p className="text-sm font-medium text-neutral-200">{edu.degree}</p>
                    <p className="text-xs text-neutral-400">{edu.institution}</p>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <Calendar size={10} />
                      {edu.year} • {edu.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Terminal style tech categories */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500" />
                <div className="terminal-dot bg-yellow-500" />
                <div className="terminal-dot bg-green-500" />
                <span className="ml-3 text-[0.7rem] text-neutral-500 font-mono">technologies.sh</span>
              </div>
              <div className="p-5 space-y-4">
                {[
                  { label: 'Languages', items: 'Kotlin • Java • Python • Dart • JavaScript' },
                  { label: 'Mobile', items: 'Android SDK • Flutter SDK • React Native • Jetpack Compose' },
                  { label: 'Architecture', items: 'MVVM • Clean Architecture • Repository Pattern • DI' },
                  { label: 'Libraries', items: 'Retrofit • Dagger-HILT • RoomDB • LiveData • Coroutines • ViewModel' },
                  { label: 'POS/Hardware', items: 'Sunmi SDK • Telpo SDK • Printing • Scanning • NFC' },
                  { label: 'Backend', items: 'REST APIs • Firebase • SQL • Python (FastAPI)' },
                  { label: 'Tools', items: 'Git • Android Studio • VS Code • Postman • Figma' },
                  { label: 'Domains', items: 'Government • Lottery/Gaming • Retail • Enterprise • Fintech' },
                ].map((category, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4"
                  >
                    <span className="text-xs font-mono text-tertiary min-w-[100px] shrink-0">
                      {category.label}
                    </span>
                    <span className="text-sm text-neutral-400 leading-relaxed">
                      {category.items}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Qualities Grid */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[
                { icon: <Lightbulb size={22} />, title: 'Problem Solving', desc: 'Elegant solutions to complex challenges', color: 'text-yellow-400' },
                { icon: <Zap size={22} />, title: 'Performance', desc: 'Optimized for speed & scalability', color: 'text-orange-400' },
                { icon: <Code2 size={22} />, title: 'Clean Code', desc: 'Maintainable & well-documented', color: 'text-cyan-400' },
                { icon: <Users size={22} />, title: 'Collaboration', desc: 'Cross-functional team player', color: 'text-green-400' },
              ].map((quality, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 + i * 0.1 }}
                  className="glass rounded-xl p-4 hover:border-primary/20 transition-colors group"
                >
                  <div className={`${quality.color}`}>{quality.icon}</div>
                  <h4 className="font-display font-semibold text-sm mt-2 group-hover:text-primary transition-colors">
                    {quality.title}
                  </h4>
                  <p className="text-xs text-neutral-500 mt-1">{quality.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
