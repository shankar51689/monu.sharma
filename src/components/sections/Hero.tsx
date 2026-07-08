'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo, codeSnippets } from '@/data/portfolio'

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
            className={`${(line && line.includes('✓')) || (line && line.includes('running')) ? 'text-green-400' :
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
      className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-24 px-[5%]"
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
            {['Android', 'Kotlin', 'Flutter', 'React Native', 'Jetpack Compose', 'Python', 'Java'].map((tech, i) => (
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
            <a href={`https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-[#25D366] hover:border-[#25D366]/40 transition-all duration-300 hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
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
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-neutral-950 font-semibold text-sm shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all duration-300 hover:-translate-y-1"
            >
              <Download size={16} className="group-hover:animate-bounce" />
              Download Resume
            </a>
            <a
              href="#projects"
              className="px-7 py-3.5 rounded-full border-2 border-primary/30 text-primary font-semibold text-sm hover:bg-primary/10 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all duration-300 hover:-translate-y-1"
            >
              View Projects →
            </a>
          </motion.div>
        </div>

        {/* Right - Profile Image + Terminal */}
        <div className="flex flex-col items-center gap-8">
          {/* Profile Image with 3D animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative group z-20"
            style={{ perspective: 1000 }}
          >
            <div
              className="w-64 h-64 md:w-[320px] md:h-[320px] relative transition-transform duration-700 ease-out group-hover:rotate-x-12 group-hover:-rotate-y-12"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Outer 3D Orbit */}
              <div className="absolute inset-[-30px] rounded-full border border-primary/20 border-r-primary/60 border-b-secondary/60 shadow-[0_0_20px_rgba(0,212,255,0.1)] animate-spin-slow" style={{ transform: 'translateZ(-30px)' }} />

              {/* Middle 3D Orbit */}
              <div className="absolute inset-[-15px] rounded-full border border-secondary/20 border-t-tertiary/60 border-l-primary/60 shadow-[0_0_15px_rgba(139,92,246,0.1)]" style={{ animation: 'spin 8s linear infinite reverse', transform: 'translateZ(-15px)' }} />

              {/* Core Glow Ring */}
              <div className="absolute inset-[-4px] rounded-full bg-gradient-to-br from-primary via-secondary to-tertiary opacity-80 shadow-[0_0_50px_rgba(0,212,255,0.4)] group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />

              {/* Inner Base */}
              <div className="absolute inset-[2px] rounded-full bg-neutral-950" />

              {/* Image Container */}
              <div className="absolute inset-[6px] rounded-full overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out z-10" style={{ transform: 'translateZ(10px)' }}>
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top filter contrast-[1.05] brightness-105 transition-transform duration-700"
                />
              </div>

              {/* Holographic Overlay on Hover */}
              <div className="absolute inset-[6px] rounded-full bg-gradient-to-tr from-primary/30 to-transparent opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity duration-500 pointer-events-none z-20" style={{ transform: 'translateZ(12px)' }} />
            </div>

            {/* Floating status badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -right-4 z-30 px-5 py-2.5 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/10 shadow-lg shadow-black/30"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                <span className="text-xs font-mono font-semibold text-neutral-200 tracking-wide">4+ Years Exp</span>
              </div>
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
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs text-neutral-500 font-mono">Scroll</span>
        <ArrowDown size={16} className="text-neutral-500 animate-bounce" />
      </motion.div>
    </section>
  )
}
