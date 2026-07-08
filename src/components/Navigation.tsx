'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navLinks.map(link => link.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 200) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-[1000] rounded-full transition-all duration-500 ${
          scrolled
            ? 'glass-elevated shadow-lg shadow-black/20'
            : 'glass'
        }`}
      >
        <div className="flex items-center px-1.5 py-1.5">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-white/5 transition-colors mr-0.5 group"
          >
            <div className="relative w-9 h-9 shrink-0">
              {/* Animated glow ring */}
              <div className="absolute inset-[-2px] rounded-xl bg-gradient-to-br from-primary via-secondary to-tertiary opacity-70 group-hover:opacity-100 blur-[3px] transition-opacity duration-500" />
              {/* Logo body */}
              <div className="relative w-full h-full rounded-xl bg-neutral-950 flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-primary/30 transition-colors">
                {/* Subtle inner gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-50" />
                <span className="relative text-[0.6rem] font-bold font-mono tracking-tight">
                  <span className="text-primary">&lt;</span>
                  <span className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">MS</span>
                  <span className="text-tertiary">/&gt;</span>
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center relative">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-[0.78rem] font-medium transition-all duration-300 relative whitespace-nowrap ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {activeSection === link.href.replace('#', '') && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-primary/15 border border-primary/30 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.12)]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </div>

          {/* Resume Button */}
          <a
            href={personalInfo.resumeUrl}
            download
            className="hidden md:flex items-center gap-1.5 px-4 py-1.5 ml-1 rounded-full bg-primary text-neutral-950 text-[0.78rem] font-medium shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-0.5 shrink-0"
          >
            <Download size={13} />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-300 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-neutral-950/98 backdrop-blur-xl flex flex-col items-center justify-center gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-3xl font-semibold text-neutral-300 hover:text-white transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href={personalInfo.resumeUrl}
              download
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-neutral-950 font-medium shadow-[0_0_20px_rgba(16,185,129,0.25)]"
            >
              <Download size={18} />
              Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
