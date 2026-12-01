'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, Project } from '@/data/portfolio'
import { X, ChevronLeft, ChevronRight, BookOpen, Package, Play, ArrowUpRight, Sparkles, Landmark, Dices } from 'lucide-react'
import { opt, logoTile, isPhoneShot } from '@/lib/img'
import Screen from '@/components/Screen'
import UX4GModal from './UX4GModal'

function Logo({ src, className }: { src: string; className: string }) {
  return (
    <span className={`shrink-0 grid place-items-center border overflow-hidden ${logoTile(src)} ${className}`}>
      <img src={opt(src)} alt="" loading="lazy" className="w-full h-full object-contain" />
    </span>
  )
}

const categoryLabel: Record<Project['category'], string> = {
  government: 'Government',
  lottery: 'Lottery & POS',
  enterprise: 'Freelance',
}

// UX4G leads the list as a wide card; its full details open in their own view
const featured = projects
  .filter((p) => p.category === 'government')
  .sort((a, b) => Number(b.id === 'ux4g') - Number(a.id === 'ux4g'))
const others = projects.filter((p) => p.category !== 'government')

function ProjectLinks({ project, size = 'sm' }: { project: Project; size?: 'sm' | 'md' }) {
  const cls =
    size === 'sm'
      ? 'inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-marigold-deep transition-colors'
      : 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/15 text-sm font-medium text-ink hover:border-ink transition-colors'
  const stop = (e: React.MouseEvent) => e.stopPropagation()
  return (
    <>
      {project.playStoreUrl && (
        <a href={project.playStoreUrl} target="_blank" rel="noreferrer" onClick={stop} className={cls}>
          <Play size={14} /> Google Play
        </a>
      )}
      {project.docsUrl && (
        <a href={project.docsUrl} target="_blank" rel="noreferrer" onClick={stop} className={cls}>
          <BookOpen size={14} /> Documentation
        </a>
      )}
      {project.packageUrl && (
        <a href={project.packageUrl} target="_blank" rel="noreferrer" onClick={stop} className={cls}>
          <Package size={14} /> pub.dev package
        </a>
      )}
    </>
  )
}

function FeaturedCard({ project, onOpen, wide, delay }: { project: Project; onOpen: () => void; wide?: boolean; delay: string }) {
  const screens = project.images.filter(isPhoneShot).slice(0, wide ? 4 : 2)

  return (
    <div className={`reveal min-w-0 ${wide ? 'md:col-span-2' : ''}`} style={{ '--d': delay } as React.CSSProperties}>
    <article
      onClick={onOpen}
      className="group h-full cursor-pointer bg-surface border border-line rounded-[20px] overflow-hidden flex flex-col hover:shadow-lift hover:border-ink/15 hover:-translate-y-1 transition-[box-shadow,border-color,transform] duration-300"
    >
      <div
        className="media-bg relative h-64 sm:h-72 md:h-80 overflow-hidden flex items-center justify-center gap-3 sm:gap-4 md:gap-5 px-4 sm:px-6 pt-12 pb-5 sm:py-7"
        
      >
        {screens.length > 0 ? (
          screens.map((src, i) => (
            <div
              key={src}
              className={`h-full card-screen ${i >= 2 ? 'hidden sm:block' : ''} ${i >= 3 ? 'sm:hidden md:block' : ''}`}
              style={{ '--i': i, '--n': screens.length } as React.CSSProperties}
            >
              <Screen src={src} alt={`${project.title} screen ${i + 1}`} className="h-full" />
            </div>
          ))
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div className="bg-surface rounded-2xl px-8 py-6 shadow-lift group-hover:scale-105 transition-transform duration-500">
              <img src={opt(project.logo)} alt="" className="h-16 w-auto object-contain" loading="lazy" />
            </div>
          </div>
        )}
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 bg-surface/90 backdrop-blur border border-line text-ink">
          {project.id === 'ux4g' ? (
            <><Sparkles size={13} className="text-marigold-deep" /> Design system: 3 packages</>
          ) : project.playStoreUrl ? (
            <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Live on Google Play</>
          ) : (
            <><Landmark size={13} /> Government app</>
          )}
        </span>
        <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-ink text-paper grid place-items-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="p-5 md:p-7 flex flex-col flex-1">
        <div className="flex items-center gap-3">
          <Logo src={project.logo} className="w-10 h-10 rounded-lg p-1" />
          <h3 className="text-xl md:text-2xl font-semibold leading-tight">{project.title}</h3>
        </div>
        <p className="mt-3 text-ink-soft max-w-[62ch]">{project.shortDescription}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, wide ? 7 : 4).map((t) => (
            <li key={t} className="text-xs font-medium text-ink-soft bg-paper border border-line rounded-md px-2 py-1">{t}</li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <div className="pt-5 border-t border-line flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:gap-2.5 transition-all">
              View details <ArrowUpRight size={15} className="text-marigold-deep" />
            </span>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </article>
    </div>
  )
}

function ProjectTile({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const shots = project.images.filter(isPhoneShot).slice(0, 2)
  return (
    <button
      onClick={onOpen}
      className="group relative w-full h-full min-h-[230px] text-left bg-surface border border-line rounded-[20px] p-5 overflow-hidden hover:border-ink/15 hover:shadow-lift hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="flex items-start justify-between gap-3">
        <Logo src={project.logo} className="w-12 h-12 rounded-xl p-1.5 group-hover:scale-105 transition-transform" />
        <span className="text-xs font-medium text-ink-soft bg-paper border border-line rounded-full px-2.5 py-1 whitespace-nowrap">
          {categoryLabel[project.category]}
        </span>
      </div>
      <h4 className="mt-4 text-lg font-semibold">{project.title}</h4>
      <p className="mt-1.5 text-[0.95rem] text-ink-soft line-clamp-2 pr-2">{project.shortDescription}</p>
      <div className="mt-auto pt-4 flex items-end justify-between gap-3">
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
          View <ArrowUpRight size={15} className="text-marigold-deep group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
        {shots.length > 0 && (
          <span className="flex items-end -mb-14 group-hover:-mb-9 transition-all duration-500">
            {shots.map((src, i) => (
              <span key={src} className={`block h-28 ${i ? '-ml-6 rotate-6' : '-rotate-3'} transition-transform duration-500 group-hover:rotate-0`}>
                <Screen src={src} alt="" className="h-full" />
              </span>
            ))}
          </span>
        )}
      </div>
    </button>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const images = project.images

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [images.length, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] flex items-end md:items-center justify-center md:p-8 bg-ink/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-surface rounded-t-[24px] md:rounded-[24px] grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-paper border border-line grid place-items-center text-ink hover:bg-line transition-colors"
        >
          <X size={18} />
        </button>

        {/* Screens */}
        <div
          className="media-bg p-6 md:p-8 flex flex-col items-center justify-center gap-5"
          
        >
          <div className="relative h-[420px] md:h-[500px] w-full grid place-items-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={images[index]}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full flex items-center justify-center"
              >
                <Screen
                  src={images[index]}
                  alt={`${project.title} screen ${index + 1}`}
                  eager
                  className={isPhoneShot(images[index]) ? 'h-full' : 'max-w-full p-6'}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 max-w-full overflow-x-auto pb-1">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setIndex(i)}
                  aria-label={`Show screen ${i + 1}`}
                  aria-current={i === index}
                  className={`shrink-0 w-12 h-16 rounded-lg overflow-hidden border-2 bg-surface transition-all ${
                    i === index ? 'border-marigold scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={opt(src)} alt="" className={`w-full h-full ${isPhoneShot(src) ? 'object-cover object-top' : 'object-contain p-1'}`} />
                </button>
              ))}
            </div>
          )}

          {images.length > 1 && (
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
                aria-label="Previous screen"
                className="w-9 h-9 rounded-full bg-surface border border-line grid place-items-center hover:border-ink/30"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm text-ink-muted tabular-nums">
                {index + 1} of {images.length}
              </span>
              <button
                onClick={() => setIndex((i) => (i + 1) % images.length)}
                aria-label="Next screen"
                className="w-9 h-9 rounded-full bg-surface border border-line grid place-items-center hover:border-ink/30"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-7 md:p-10">
          <div className="flex items-center gap-3 pr-12">
            <Logo src={project.logo} className="w-11 h-11 rounded-xl p-1.5" />
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold">{project.title}</h3>
              <p className="text-sm text-ink-muted">{categoryLabel[project.category]}</p>
            </div>
          </div>

          <p className="mt-6 text-ink-soft">{project.fullDescription}</p>

          <h4 className="mt-8 text-base font-semibold">What I built</h4>
          <ul className="mt-3 space-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-ink-soft">
                <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-marigold shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <h4 className="mt-8 text-base font-semibold">Stack</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span key={t} className="text-sm text-ink-soft bg-paper border border-line rounded-full px-3 py-1">
                {t}
              </span>
            ))}
          </div>

          {(project.playStoreUrl || project.docsUrl || project.packageUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              <ProjectLinks project={project} size="md" />
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState<'all' | 'lottery' | 'enterprise'>('all')
  const list = filter === 'all' ? others : others.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="title-rule" />
            <h2 className="text-4xl md:text-5xl font-bold">Selected work</h2>
            <p className="mt-4 text-lg text-ink-soft">
              A national design system, citizen apps for Indian government departments, and POS apps for lottery operators. Tap any project for screens and details.
            </p>
          </div>
          <dl className="grid grid-cols-3 sm:flex gap-2 sm:gap-3">
            {[
              { n: projects.length, label: 'projects' },
              { n: projects.filter((p) => p.category === 'government').length, label: 'government' },
              { n: projects.filter((p) => p.playStoreUrl).length, label: 'on Google Play' },
            ].map((st) => (
              <div key={st.label} className="bg-surface border border-line rounded-2xl px-3 sm:px-4 py-3 sm:min-w-[96px]">
                <dd className="font-display text-2xl font-bold">{st.n}</dd>
                <dt className="text-xs text-ink-muted">{st.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal mt-12 mb-5 flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-ink text-paper grid place-items-center"><Landmark size={17} /></span>
          <h3 className="text-xl md:text-2xl font-bold">Government of India</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} project={p} delay={`${(i % 2) * 0.1}s`} wide={p.id === 'ux4g'} onOpen={() => setSelected(p)} />
          ))}
        </div>

        {/* Other projects */}
        <div className="reveal mt-20 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-marigold text-night grid place-items-center"><Dices size={17} /></span>
              <h3 className="text-xl md:text-2xl font-bold">Lottery, POS and freelance</h3>
            </div>
            <p className="mt-3 text-ink-soft">
              Apps for lottery operators on Sunmi and Telpo terminals, with ticket printing and scanning, plus freelance builds for small businesses.
            </p>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap" role="tablist" aria-label="Filter projects">
            {[
              { key: 'all', label: 'All', n: others.length },
              { key: 'lottery', label: 'Lottery & POS', n: others.filter((p) => p.category === 'lottery').length },
              { key: 'enterprise', label: 'Freelance', n: others.filter((p) => p.category === 'enterprise').length },
            ].map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={filter === t.key}
                onClick={() => setFilter(t.key as typeof filter)}
                className={`shrink-0 inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  filter === t.key ? 'bg-ink text-paper border-ink' : 'bg-surface text-ink-soft border-line hover:border-ink/30'
                }`}
              >
                {t.label}
                <span className={`text-xs rounded-full px-2 py-0.5 ${filter === t.key ? 'bg-paper/20' : 'bg-paper'}`}>{t.n}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul
          key={filter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="no-scrollbar mt-6 sm:mt-8 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-0 -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0"
        >
          {list.map((p) => (
            <li key={p.id} className="shrink-0 w-[80%] sm:w-auto snap-start">
              <ProjectTile project={p} onOpen={() => setSelected(p)} />
            </li>
          ))}
        </motion.ul>
        <p className="sm:hidden mt-3 text-center text-xs text-ink-muted">Swipe to see more projects</p>
      </div>

      <AnimatePresence>
        {selected &&
          (selected.id === 'ux4g' ? (
            <UX4GModal key="ux4g" project={selected} onClose={() => setSelected(null)} />
          ) : (
            <ProjectModal key={selected.id} project={selected} onClose={() => setSelected(null)} />
          ))}
      </AnimatePresence>
    </section>
  )
}
