'use client'

import { useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Check, Copy, ExternalLink, FileText, Package, Sparkles } from 'lucide-react'
import { ux4g } from '@/data/portfolio'
import { opt } from '@/lib/img'
import Screen from '@/components/Screen'

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setDone(true)
          setTimeout(() => setDone(false), 1600)
        })
      }}
      aria-label={label}
      className="shrink-0 w-8 h-8 rounded-lg grid place-items-center text-night-text hover:text-snow hover:bg-white/10 transition-colors"
    >
      {done ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
    </button>
  )
}

function BrowserFrame({ host, src, alt }: { host: string; src: string; alt: string }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-night-line bg-night shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-night-raised border-b border-night-line">
        <span className="w-2.5 h-2.5 rounded-full bg-[#F87171]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
        <span className="ml-3 flex-1 max-w-[260px] truncate text-xs text-night-text bg-night rounded-md px-3 py-1">{host}</span>
      </div>
      <img src={opt(src)} alt={alt} loading="lazy" className="block w-full aspect-[16/10] object-cover object-top" />
    </div>
  )
}

export default function UX4GShowcase() {
  const [active, setActive] = useState(ux4g.platforms[0].id)
  const p = ux4g.platforms.find((x) => x.id === active)!

  return (
    <div className="space-y-6">
      {/* Packages + docs */}
      <div className="relative overflow-hidden rounded-[28px] bg-night text-snow p-6 md:p-10">
        <div
          aria-hidden
          className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(124,92,255,0.28), transparent)' }}
        />
        <div
          aria-hidden
          className="absolute -bottom-48 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(240,160,25,0.16), transparent)' }}
        />

        <div className="relative grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="bg-white rounded-xl px-3 py-2">
                <img src={opt('/projects/UX4G/ux4g logo.png')} alt="UX4G" className="h-6 w-auto" />
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-marigold bg-marigold/10 border border-marigold/25 rounded-full px-3 py-1">
                <Sparkles size={14} /> Flagship project
              </span>
            </div>
            <h3 className="mt-5 text-3xl md:text-5xl font-bold text-snow">UX4G Design System</h3>
            <p className="mt-4 text-lg text-night-text max-w-[60ch]">
              The Government of India&apos;s mobile design system, built for MeitY. I created three production packages and an
              interactive documentation site for each one, so ministries can build accessible citizen apps on any stack.
            </p>
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 lg:w-[300px]">
            {ux4g.stats.map((s) => (
              <div key={s.label} className="bg-white/[0.04] border border-night-line rounded-2xl px-4 py-3">
                <dd className="font-display text-2xl md:text-3xl font-bold text-snow">{s.value}</dd>
                <dt className="text-xs md:text-sm text-night-text">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Platform switcher */}
        <div role="tablist" aria-label="UX4G packages" className="relative mt-10 flex flex-wrap gap-2">
          {ux4g.platforms.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={active === x.id}
              onClick={() => setActive(x.id)}
              className={`relative inline-flex items-center gap-2.5 rounded-full pl-2 pr-5 py-2 text-[0.95rem] font-medium transition-all duration-300 ${
                active === x.id ? 'text-night bg-snow border border-snow' : 'text-night-text hover:text-snow bg-white/[0.04] border border-night-line'
              }`}
            >
              <span className="relative w-8 h-8 rounded-full bg-white grid place-items-center">
                <img src={x.icon} alt="" className="w-[18px] h-[18px]" />
              </span>
              <span className="relative">{x.name}</span>
            </button>
          ))}
        </div>

          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-6 grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-6 items-start"
          >
            <a href={p.docsUrl} target="_blank" rel="noreferrer" className="group block">
              <div className="transition-transform duration-500 group-hover:-translate-y-1">
                <BrowserFrame host={p.docsHost} src={p.screenshot} alt={`${p.name} documentation site for UX4G`} />
              </div>
            </a>

            <div className="space-y-4">
              <div className="bg-white/[0.04] border border-night-line rounded-2xl p-5">
                <p className="text-sm text-night-text">Package on {p.registry}</p>
                <div className="mt-2 flex items-center gap-2">
                  <code className="flex-1 min-w-0 break-all font-mono text-[0.95rem] text-snow">{p.packageName}</code>
                  <CopyButton text={p.packageName} label="Copy package name" />
                </div>
              </div>

              <div className="bg-black/30 border border-night-line rounded-2xl p-5">
                <p className="text-sm text-night-text">{p.id === 'android' ? 'Add to build.gradle.kts' : 'Install'}</p>
                <div className="mt-2 flex items-start gap-2">
                  <code className="flex-1 min-w-0 break-all font-mono text-sm text-[#A7F3D0]">
                    {p.id !== 'android' && <span className="text-night-text select-none">$ </span>}
                    {p.install}
                  </code>
                  <CopyButton text={p.install} label="Copy install command" />
                </div>
              </div>

              <ul className="text-night-text space-y-2 px-1">
                <li className="flex gap-2.5"><Check size={18} className="mt-0.5 text-marigold shrink-0" /> 45+ components built natively in {p.framework}</li>
                <li className="flex gap-2.5"><Check size={18} className="mt-0.5 text-marigold shrink-0" /> Live previews and copy-ready code for every component</li>
                <li className="flex gap-2.5"><Check size={18} className="mt-0.5 text-marigold shrink-0" /> Token, theming and migration guides</li>
              </ul>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={p.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-marigold text-night font-semibold hover:bg-[#F6B43D] transition-colors"
                >
                  <BookOpen size={17} /> Open docs site
                </a>
                <a
                  href={p.packageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-night-line text-snow font-medium hover:border-snow/40 transition-colors"
                >
                  <Package size={17} /> View on {p.registry}
                </a>
              </div>
            </div>
          </motion.div>
      </div>

      {/* Service patterns */}
      <div className="bg-surface border border-line rounded-[28px] p-6 md:p-10 overflow-hidden">
        <div className="grid lg:grid-cols-[minmax(0,320px)_1fr] gap-8 lg:gap-12">
          <div>
            <h4 className="text-2xl md:text-3xl font-bold">Service patterns</h4>
            <p className="mt-3 text-ink-soft">
              Ready-made screens for the flows every citizen service needs, composed from UX4G components and tested at a
              360px phone width.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {ux4g.patternGroups.map((g) => (
                <li key={g} className="text-sm text-ink-soft bg-paper border border-line rounded-full px-3 py-1">
                  {g}
                </li>
              ))}
            </ul>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-marigold-deep bg-marigold-soft rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-marigold animate-pulse" />
              More service patterns coming soon
            </p>
          </div>

          <div className="marquee overflow-hidden -mx-2">
            <ul className="marquee-track gap-5 px-2 py-4" style={{ animationDuration: '48s' } as CSSProperties}>
              {[...ux4g.patterns, ...ux4g.patterns].map((pt, i) => (
                <li key={i} aria-hidden={i >= ux4g.patterns.length} className="group shrink-0 text-center">
                  <div className="h-[380px] transition-transform duration-500 group-hover:-translate-y-2">
                    <Screen src={pt.src} alt={pt.title} className="h-full" />
                  </div>
                  <p className="mt-3 text-sm font-medium text-ink-soft">{pt.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Components + migration */}
      <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6">
        <div className="bg-surface border border-line rounded-[28px] p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h4 className="text-2xl md:text-3xl font-bold">Components</h4>
              <p className="mt-2 text-ink-soft">Including inputs made for Indian public services, like Aadhaar, PAN and OTP.</p>
            </div>
            <a
              href="https://android.ux4g.gov.in/components/accordion"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-marigold decoration-2 underline-offset-4"
            >
              Browse all 45+ <ExternalLink size={14} />
            </a>
          </div>
          <ul className="mt-6 columns-1 sm:columns-2 gap-4 [&>li]:mb-4">
            {ux4g.components.map((c, i) => (
              <li
                key={c.src}
                className="break-inside-avoid group rounded-2xl border border-line bg-paper overflow-hidden"
                style={{ '--d': `${(i % 4) * 0.05}s` } as CSSProperties}
              >
                <div className="overflow-hidden">
                  <img
                    src={opt(c.src)}
                    alt={`${c.title} component preview`}
                    loading="lazy"
                    className="w-full h-auto group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <p className="px-4 py-2.5 text-sm font-medium border-t border-line">{c.title}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface border border-line rounded-[28px] p-6 md:p-8 lg:self-start lg:sticky lg:top-4">
          <span className="w-11 h-11 rounded-xl bg-[#EFE9FB] text-[#6D28D9] dark:bg-[#6D28D9]/20 dark:text-[#C4B5FD] grid place-items-center">
            <FileText size={20} />
          </span>
          <h4 className="mt-4 text-2xl md:text-3xl font-bold">Migration guides</h4>
          <p className="mt-2 text-ink-soft">Teams can move existing apps onto UX4G without a rewrite.</p>
          <ul className="mt-5 space-y-3">
            {ux4g.migration.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-ink-soft">
                <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-marigold shrink-0" />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {['migration.md', 'migration-prompt.md'].map((f) => (
              <span key={f} className="inline-flex items-center gap-1.5 font-mono text-sm bg-paper border border-line rounded-lg px-2.5 py-1">
                <FileText size={14} /> {f}
              </span>
            ))}
          </div>
          <a href={ux4g.migration.url} target="_blank" rel="noreferrer" className="group mt-6 block rounded-2xl overflow-hidden border border-line">
            <img
              src={opt(ux4g.migration.screenshot)}
              alt="UX4G migration and parity report"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
            />
          </a>
        </div>
      </div>
    </div>
  )
}
