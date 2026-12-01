import { Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import HeroShowcase from './HeroShowcase'
import { personalInfo } from '@/data/portfolio'
import { opt } from '@/lib/img'
import type { CSSProperties } from 'react'

const shippedFor = [
  { name: 'EPFO', logo: '/projects/EPFO/epfologo.png' },
  { name: 'National Career Service', logo: '/projects/NCS/ncs logo.png' },
  { name: 'National Book Trust', logo: '/projects/NBT/nbt logo.png' },
  { name: 'UX4G (MeitY)', logo: '/projects/UX4G/ux4g logo.png' },
  { name: 'IAS Association', logo: '/projects/IAS/logo.png' },
]

const d = (s: string) => ({ '--d': s }) as CSSProperties

export default function Hero() {
  const phoneDigits = personalInfo.phone.replace(/[^0-9]/g, '')

  const contacts = [
    { icon: <Mail size={17} />, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <Phone size={17} />, label: personalInfo.phone, href: `https://wa.me/${phoneDigits}`, external: true },
    { icon: <Linkedin size={17} />, label: 'LinkedIn', href: personalInfo.linkedin, external: true },
    { icon: <Github size={17} />, label: 'GitHub', href: personalInfo.github, external: true },
  ]

  return (
    <section id="hero" className="relative pt-28 md:pt-36 pb-14 md:pb-20 overflow-hidden">
      {/* Background: dotted grid + marigold glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.55]"
        style={{
          backgroundImage: 'radial-gradient(var(--hero-dot) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse at 70% 40%, #000 20%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, #000 20%, transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="absolute right-[-40%] sm:right-[-10%] top-[30%] sm:top-[5%] w-[480px] h-[480px] sm:w-[720px] sm:h-[720px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, var(--hero-glow), transparent 72%)' }}
      />

      <div className="relative max-w-page mx-auto px-5 md:px-8 grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12 lg:gap-6 items-center">
        <div>
          <div className="rise inline-flex items-center gap-2 text-sm text-ink-soft bg-surface border border-line rounded-full pl-2 pr-3.5 py-1.5 shadow-sm" style={d('0s')}>
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping" />
              <span className="relative w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </span>
            Open to new roles
          </div>

          <h1 className="rise mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[3.6rem] xl:text-[4.1rem] font-bold text-ink" style={d('0.08s')}>
            I build mobile apps people rely on{' '}
            <span className="relative inline-block whitespace-nowrap">
              every day.
              <svg aria-hidden viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute left-0 -bottom-2 w-full h-3.5">
                <path d="M3 13 C 80 3, 180 3, 297 10" fill="none" stroke="#F0A019" strokeWidth="6" strokeLinecap="round" className="draw-line" />
              </svg>
            </span>
          </h1>

          <p className="rise mt-7 text-lg md:text-xl text-ink-soft max-w-[34rem]" style={d('0.16s')}>
            I&apos;m <strong className="text-ink font-semibold">{personalInfo.name}</strong>, SDE II at Netoyed with 5 years in Android, Flutter and
            React Native. I ship citizen apps for the Government of India and lottery apps that run on Sunmi and Telpo POS terminals.
          </p>

          <div className="rise mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3" style={d('0.24s')}>
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-full bg-ink text-paper font-medium text-[0.95rem] sm:text-base shadow-lift hover:bg-ink-soft hover:-translate-y-0.5 transition-all"
            >
              See my work
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-full bg-marigold text-night font-semibold text-[0.95rem] sm:text-base whitespace-nowrap hover:bg-[#F6B43D] hover:-translate-y-0.5 transition-all"
            >
              <Download size={17} />
              Download resume
            </a>
          </div>

          {/* Contact details, always visible */}
          <ul className="rise mt-7 sm:mt-8 flex flex-wrap gap-2 sm:gap-2.5" style={d('0.32s')}>
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2 bg-surface border border-line rounded-full px-3 sm:px-3.5 py-1.5 sm:py-2 text-[0.88rem] sm:text-[0.92rem] text-ink-soft hover:text-ink hover:border-ink/30 hover:shadow-sm transition-all"
                >
                  <span className="text-marigold-deep">{c.icon}</span>
                  {c.label}
                </a>
              </li>
            ))}
            <li className="inline-flex items-center gap-1.5 px-2 py-1.5 sm:py-2 text-[0.88rem] sm:text-[0.92rem] text-ink-muted">
              <MapPin size={16} /> Noida, India
            </li>
          </ul>
        </div>

        <HeroShowcase />
      </div>

      {/* Shipped for */}
      <div className="relative max-w-page mx-auto px-5 md:px-8 mt-14 md:mt-16">
        <div className="reveal bg-surface/70 backdrop-blur border border-line rounded-[20px] px-5 sm:px-6 py-5 sm:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
          <p className="text-sm font-medium text-ink-muted shrink-0">Apps shipped for</p>
          <ul className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-4 sm:gap-x-8 gap-y-3 sm:gap-y-4">
            {shippedFor.map((c) => (
              <li key={c.name} className="flex items-center gap-2.5 grayscale-[35%] hover:grayscale-0 transition">
                <img src={opt(c.logo)} alt="" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 object-contain dark:bg-white dark:rounded-md dark:p-0.5" loading="lazy" />
                <span className="text-[0.85rem] sm:text-[0.95rem] font-medium text-ink-soft leading-tight">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
