'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'
import ThemeToggle from '@/components/ThemeToggle'

const navLinks = [
  { name: 'Experience', href: '#experience' },
  { name: 'Work', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      let current = ''
      for (const link of navLinks) {
        const el = document.getElementById(link.href.slice(1))
        if (el && el.getBoundingClientRect().top <= 140) current = link.href.slice(1)
      }
      setActiveSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[1000] transition-colors duration-300 ${
        scrolled || open ? 'bg-paper/90 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-page mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="w-8 h-8 rounded-lg bg-ink text-paper grid place-items-center font-display font-bold text-sm">
            {personalInfo.initials}
          </span>
          <span className="font-display font-semibold text-[1.05rem] tracking-tight">{personalInfo.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = activeSection === link.href.slice(1)
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3 py-2 text-[0.95rem] transition-colors ${
                  active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.name}
                <span
                  className={`absolute left-3 right-3 -bottom-0.5 h-[2px] rounded bg-marigold transition-transform origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}
          <ThemeToggle className="ml-2" />
          <a
            href={personalInfo.resumeUrl}
            download
            className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-paper text-sm font-medium hover:bg-ink-soft transition-colors"
          >
            <Download size={15} />
            Resume
          </a>
        </div>

        <div className="md:hidden flex items-center gap-1">
        <ThemeToggle />
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 -mr-2 text-ink"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line bg-paper px-5 pb-6 pt-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-xl border-b border-line"
            >
              {link.name}
            </a>
          ))}
          <a
            href={personalInfo.resumeUrl}
            download
            className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-paper font-medium"
          >
            <Download size={16} />
            Download resume
          </a>
        </div>
      )}
    </header>
  )
}
