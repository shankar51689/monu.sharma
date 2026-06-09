'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { personalInfo, stats, codeSnippets } from '@/data/portfolio'

function TerminalAnimation() {
  const [lines, setLines] = useState<string[]>([])
  const terminalLinesRef = useRef([
    '> monu@dev:~$ flutter run',
    '  Launching lib/main.dart...',
    '  Running Gradle task assembleDebug...',
    '  ✓ Built build/app/outputs/flutter-apk/app-debug.apk',
    '  Installing build/app/outputs...',
    '  Syncing files to device...',
    '  Application running on device.',
    '> monu@dev:~$ _',
  ])

  useEffect(() => {
    let i = 0
    const allLines = terminalLinesRef.current
    const interval = setInterval(() => {
      if (i < allLines.length) {
        const currentLine = allLines[i]
        setLines(prev => [...prev, currentLine])
        i++
      } else {
        clearInterval(interval)
      }
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="terminal max-w-md w-full">
      <div className="terminal-header">
        <div className="terminal-dot bg-red-500" />
        <div className="terminal-dot bg-yellow-500" />
        <div className="terminal-dot bg-green-500" />
        <span className="ml-3 text-[0.7rem] text-neutral-500 font-mono">monu@dev — bash 80x24</span>
      </div>
      <div className="terminal-body min-h-[200px]">
        {lines.map((line, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`${
              (line && line.includes('✓')) || (line && line.includes('running')) ? 'text-green-400' :
              (line && line.includes('>')) ? 'text-tertiary' : 'text-neutral-500'
            }`}
          >
            {line}
          </motion.div>
        ))}
        <span className="inline-block w-2 h-4 bg-tertiary animate-pulse ml-1" />
      </div>
    </div>
  )
}

function FloatingCodeSnippets() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {codeSnippets.slice(0, 12).map((snippet, i) => (
        <div
          key={i}
          className="floating-code"
          style={{
            left: `${(i * 8.3) % 100}%`,
            animationDelay: `${i * 1.7}s`,
            animationDuration: `${15 + i * 2}s`,
          }}
        >
          {snippet}
        </div>
      ))}
    </div>
  )
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.5 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  const name = personalInfo.name.split('')

  return (
    <section
      id="hero"
      ref={containerRef}
      className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-56 px-[5%]"
    >
      <FloatingCodeSnippets />

      {/* Mesh gradient background */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-60 animate-pulse-slow" />

      {/* Radial glow behind profile */}
      <div className="absolute top-1/2 right-[20%] -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-primary/10 via-secondary/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left - Text */}
        <div className="space-y-6">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-green-500/20"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-green-400 font-mono">Available for new opportunities</span>
          </motion.div>

          {/* Name with letter animation */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] whitespace-nowrap">
            {name.map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                {letter === ' ' ? ' ' : letter}
              </motion.span>
            ))}
          </h1>

          {/* Role */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-2xl md:text-3xl font-display font-semibold text-gradient"
          >
            {personalInfo.role}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="text-neutral-400 text-lg leading-relaxed max-w-lg"
          >
            {personalInfo.tagline}. Expert in Android, Flutter & React Native.
            Building enterprise-grade mobile solutions for Government & Private sectors.
          </motion.p>

          {/* Tech badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-wrap gap-3"
          >
            {['Kotlin', 'Flutter', 'React Native', 'Jetpack Compose', 'MVVM', 'Python'].map((tech, i) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full text-xs font-mono glass border border-primary/20 text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex items-center gap-4 pt-2"
          >
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-primary hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
              <Github size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-primary hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="w-11 h-11 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-primary hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
              <Mail size={18} />
            </a>
            <a href={`tel:${personalInfo.phone}`} className="w-11 h-11 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-primary hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
              <Phone size={18} />
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 }}
            className="flex items-center gap-4 pt-4"
          >
            <a
              href={personalInfo.resumeUrl}
              download
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1"
            >
              <Download size={16} className="group-hover:animate-bounce" />
              Download Resume
            </a>
            <a
              href="#projects"
              className="px-7 py-3.5 rounded-full border-2 border-white/10 text-white font-semibold text-sm hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              View Projects →
            </a>
          </motion.div>
        </div>

        {/* Right - Profile Image + Terminal */}
        <div className="flex flex-col items-center gap-8">
          {/* Profile Image with animated border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full relative">
              {/* Animated gradient ring */}
              <div className="absolute inset-[-4px] rounded-full bg-gradient-conic from-primary via-secondary to-tertiary animate-spin-slow opacity-75" />
              <div className="absolute inset-[3px] rounded-full bg-neutral-950" />
              <div className="absolute inset-[6px] rounded-full overflow-hidden">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            {/* Floating status badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 -right-2 px-4 py-2 rounded-full glass-elevated text-xs font-mono text-tertiary border border-tertiary/20"
            >
              4+ years exp
            </motion.div>
          </motion.div>

          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="w-full max-w-md"
          >
            <TerminalAnimation />
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="absolute bottom-36 left-1/2 -translate-x-1/2 flex items-center gap-8 md:gap-12 z-10"
      >
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-2xl md:text-3xl font-display font-bold text-gradient">
              {stat.value}
            </div>
            <div className="text-xs text-neutral-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs text-neutral-500 font-mono">Scroll</span>
        <ArrowDown size={16} className="text-neutral-500 animate-bounce" />
      </motion.div>
    </section>
  )
}
