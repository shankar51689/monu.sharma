'use client'

import { motion } from 'framer-motion'
import { personalInfo } from '@/data/portfolio'
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative py-12 px-[5%] border-t border-white/5">
      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass-elevated flex items-center justify-center text-neutral-400 hover:text-primary transition-colors shadow-lg"
      >
        <ArrowUp size={18} />
      </motion.button>

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left - Branding */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 shrink-0">
                <div className="absolute inset-[-1.5px] rounded-lg bg-gradient-to-br from-primary via-secondary to-tertiary opacity-60 blur-[2px]" />
                <div className="relative w-full h-full rounded-lg bg-neutral-950 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
                  <span className="relative text-[0.6rem] font-bold font-mono tracking-tight">
                    <span className="text-primary">&lt;</span>
                    <span className="text-white">MS</span>
                    <span className="text-tertiary">/&gt;</span>
                  </span>
                </div>
              </div>
              <span className="font-display font-semibold">{personalInfo.name}</span>
            </div>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Mobile Application Developer building scalable solutions for Government & Enterprise.
            </p>
          </div>

          {/* Center - Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-neutral-400">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Right - Socials */}
          <div className="flex justify-end gap-3">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-primary transition-colors">
              <Github size={16} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-primary transition-colors">
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="w-10 h-10 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-primary transition-colors">
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          {/* <p className="flex items-center gap-1.5">
            Built with <Heart size={12} className="text-red-400" /> using React + Next.js + Framer Motion
          </p> */}
        </div>
      </div>
    </footer>
  )
}
