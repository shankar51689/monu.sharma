'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Project } from '@/data/portfolio'
import UX4GShowcase from './UX4GShowcase'

/** Full-screen details view for UX4G: packages, docs sites, patterns, components and migration. */
export default function UX4GModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[2000] bg-ink/55 backdrop-blur-sm md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        initial={{ y: 48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 48, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative h-full max-w-[1240px] mx-auto bg-paper md:rounded-[28px] overflow-y-auto overscroll-contain"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 md:px-8 py-3.5 bg-paper/90 backdrop-blur-md border-b border-line">
          <p className="font-display font-semibold text-lg">{project.title}</p>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-surface border border-line grid place-items-center text-ink hover:bg-line transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 md:p-8">
          <UX4GShowcase />
        </div>
      </motion.div>
    </motion.div>
  )
}
