'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { Briefcase, Smartphone, Landmark } from 'lucide-react'
import { opt } from '@/lib/img'

const phones = [
  { src: '/projects/NBT/nbt home.png', alt: 'NBT book reader app home screen', r: '-9deg', x: '-60%', y: '36px', d: '0.2s', z: 1, depth: 10, float: '0s' },
  { src: '/projects/NCS/ncs home.png', alt: 'National Career Service app home screen', r: '9deg', x: '60%', y: '36px', d: '0.35s', z: 2, depth: 12, float: '-3s' },
  { src: '/projects/EPFO/epfo home.png', alt: 'EPFO app home screen', r: '0deg', x: '0%', y: '0px', d: '0.05s', z: 3, depth: 18, float: '-1.5s', zoom: true },
]

/** A layer that drifts with the pointer by `depth` px. */
function Layer({ depth, className = '', style, children }: { depth: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={`parallax ${className}`}
      style={{ ...style, '--depth': depth } as CSSProperties}
    >
      {children}
    </div>
  )
}

function Chip({ children, className, delay, depth, dark }: { children: ReactNode; className: string; delay: string; depth: number; dark?: boolean }) {
  return (
    <Layer depth={depth} className={`absolute z-10 ${className}`}>
      <div className="chip-in" style={{ '--d': delay } as CSSProperties}>
        <div
          className={`bob rounded-2xl shadow-lift px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-3 ${
            dark ? 'bg-night text-snow border border-night-line' : 'bg-surface border border-line'
          }`}
          style={{ '--bob-delay': `-${parseFloat(delay) * 2}s` } as CSSProperties}
        >
          {children}
        </div>
      </div>
    </Layer>
  )
}

export default function HeroShowcase() {
  const ref = useRef<HTMLDivElement>(null)

  // Smooth pointer parallax: ease toward the target every frame
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - (r.left + r.width / 2)) / r.width) * 2
      ty = ((e.clientY - (r.top + r.height / 2)) / r.height) * 2
      tx = Math.max(-1, Math.min(1, tx))
      ty = Math.max(-1, Math.min(1, ty))
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onLeave = () => {
      tx = 0
      ty = 0
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const tick = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      el.style.setProperty('--px', cx.toFixed(4))
      el.style.setProperty('--py', cy.toFixed(4))
      raf = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0
    }
    const section = el.closest('section') ?? el
    section.addEventListener('pointermove', onMove as EventListener)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      section.removeEventListener('pointermove', onMove as EventListener)
      section.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="relative h-[400px] sm:h-[540px] -mx-2 sm:mx-0">
      {phones.map((p) => (
        <Layer key={p.src} depth={p.depth} className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: p.z }}>
          <div
            className="hero-phone w-[138px] sm:w-[210px] lg:w-[185px] xl:w-[220px]"
            style={{ '--x': p.x, '--y': p.y, '--r': p.r, '--d': p.d } as CSSProperties}
          >
            <div className="bob phone" style={{ '--bob-delay': p.float, '--bob-dist': '-10px', '--bob-time': '7s' } as CSSProperties}>
              <div className="phone-screen">
                <img
                  src={opt(p.src)}
                  alt={p.alt}
                  fetchPriority={p.z === 3 ? 'high' : 'auto'}
                  style={p.zoom ? { transform: 'scale(1.09)', transformOrigin: 'center 40%' } : undefined}
                />
              </div>
            </div>
          </div>
        </Layer>
      ))}

      <Chip className="left-1 sm:left-2 top-2 sm:top-6" delay="0.7s" depth={28}>
        <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-marigold-soft text-marigold-deep grid place-items-center"><Briefcase size={19} /></span>
        <span>
          <span className="block font-display text-lg sm:text-xl font-bold leading-none">5 years</span>
          <span className="text-[0.7rem] sm:text-xs text-ink-muted">professional experience</span>
        </span>
      </Chip>

      <Chip className="right-1 sm:right-2 bottom-6 sm:bottom-16" delay="0.9s" depth={34}>
        <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#E5EEFB] text-[#1D4ED8] dark:bg-[#1D4ED8]/20 dark:text-[#93B4FF] grid place-items-center"><Smartphone size={19} /></span>
        <span>
          <span className="block font-display text-lg sm:text-xl font-bold leading-none">15+ apps</span>
          <span className="text-[0.7rem] sm:text-xs text-ink-muted">built from scratch</span>
        </span>
      </Chip>

      <Chip className="left-2 sm:left-6 bottom-2 hidden sm:block" delay="1.1s" depth={24} dark>
        <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/10 grid place-items-center"><Landmark size={19} /></span>
        <span>
          <span className="block font-display text-lg sm:text-xl font-bold leading-none">5 govt apps</span>
          <span className="text-[0.7rem] sm:text-xs text-night-text">for Government of India</span>
        </span>
      </Chip>
    </div>
  )
}
