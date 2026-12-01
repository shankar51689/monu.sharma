import { experience, education } from '@/data/portfolio'
import { MapPin, GraduationCap, Briefcase } from 'lucide-react'
import type { CSSProperties } from 'react'
import Duration from '@/components/Duration'

const icon = (p: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${p}.svg`
const techIcons: Record<string, string> = {
  Kotlin: icon('kotlin/kotlin-original'),
  Java: icon('java/java-original'),
  Flutter: icon('flutter/flutter-original'),
  'React Native': icon('react/react-original'),
  Python: icon('python/python-original'),
  'Jetpack Compose': icon('jetpackcompose/jetpackcompose-original'),
  RoomDB: icon('sqlite/sqlite-original'),
}

// Career strip axis: first role start → end of the current year
const AXIS_START = 2021 + 7 / 12
const AXIS_END = new Date().getFullYear() + 1
const pos = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return ((y + (m - 1) / 12 - AXIS_START) / (AXIS_END - AXIS_START)) * 100
}
const years = Array.from({ length: Math.floor(AXIS_END) - 2021 }, (_, i) => 2022 + i).filter((y) => y < AXIS_END)
const now = () => `${new Date().getFullYear()}-${new Date().getMonth() + 1}`

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 border-b border-line">
      <div className="max-w-page mx-auto px-5 md:px-8">
        {/* Header + career strip */}
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] gap-10 items-end">
          <div className="reveal max-w-2xl">
            <span className="title-rule" />
            <h2 className="text-4xl md:text-5xl font-bold">Experience</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Five years shipping production Android and cross-platform apps, from POS lottery terminals to Government of India services.
            </p>
          </div>

          <div className="reveal bg-surface border border-line rounded-[20px] p-5" style={{ '--d': '0.1s' } as CSSProperties}>
            <div className="relative h-8">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-line" />
              {experience.map((r) => {
                const left = pos(r.start)
                const right = Math.min(100, pos(r.end ?? now()))
                return (
                  <div
                    key={r.company}
                    className="career-bar absolute top-1/2 h-3 rounded-full"
                    style={{ left: `${left}%`, width: `${right - left}%`, background: r.type === 'current' ? 'rgb(var(--marigold))' : 'rgb(var(--ink))' }}
                  />
                )
              })}
            </div>
            <div className="relative h-4 text-xs text-ink-muted">
              {years.map((y) => (
                <span key={y} className="absolute -translate-x-1/2" style={{ left: `${pos(`${y}-01`)}%` }}>
                  {y}
                </span>
              ))}
            </div>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {experience.map((r) => (
                <li key={r.company} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${r.type === 'current' ? 'bg-marigold' : 'bg-ink'}`} />
                  <span className="font-medium truncate">{r.company.split(' ')[0]}</span>
                  <span className="ml-auto text-ink-muted whitespace-nowrap">
                    <Duration start={r.start} end={r.end} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Timeline */}
        <ol className="reveal relative mt-10 md:mt-14">
          {/* rail */}
          <span aria-hidden className="hidden md:block absolute left-[219px] top-3 bottom-3 w-px bg-line" />
          <span aria-hidden className="timeline-line hidden md:block absolute left-[219px] top-3 bottom-3 w-px bg-marigold" />

          {experience.map((exp, i) => {
            const current = exp.type === 'current'
            return (
              <li
                key={exp.company}
                className="reveal relative grid grid-cols-1 md:grid-cols-[200px_40px_1fr] pb-5 md:pb-10"
                style={{ '--d': `${0.1 + i * 0.12}s` } as CSSProperties}
              >
                {/* date column (desktop) */}
                <div className="hidden md:block pr-6 pt-4 text-right">
                  <p className="font-display text-lg font-semibold">{exp.period.split(' — ')[0]}</p>
                  <p className="text-sm text-ink-muted">to {exp.period.split(' — ')[1]}</p>
                  <p className="mt-2 inline-block text-xs font-medium text-ink-soft bg-surface border border-line rounded-full px-2.5 py-1">
                    <Duration start={exp.start} end={exp.end} />
                  </p>
                </div>

                {/* dot */}
                <div className="relative hidden md:flex justify-center pt-4">
                  <span
                    className={`relative z-10 w-10 h-10 rounded-full grid place-items-center ring-8 ring-paper ${
                      current ? 'bg-marigold text-night' : 'bg-ink text-paper'
                    }`}
                  >
                    <Briefcase size={17} />
                    {current && <span className="absolute inset-0 rounded-full bg-marigold/40 animate-ping" />}
                  </span>
                </div>

                {/* card */}
                <article className="md:ml-6 bg-surface border border-line rounded-[20px] md:rounded-[24px] p-5 md:p-8 hover:shadow-lift hover:border-ink/15 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl md:text-[1.7rem] font-semibold leading-tight">{exp.title}</h3>
                      <p className="mt-1.5 text-base md:text-lg font-medium text-ink-soft">{exp.company}</p>
                    </div>
                    {current && (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-marigold-deep bg-marigold-soft rounded-full px-3 py-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-marigold" /> Current role
                      </span>
                    )}
                  </div>

                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
                    <span className="md:hidden inline-flex items-center gap-1.5 font-medium text-ink-soft"><span className={`w-2 h-2 rounded-full ${current ? 'bg-marigold' : 'bg-ink'}`} />{exp.period}</span>
                    <span className="inline-flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>
                  </p>

                  <div className="mt-6 grid lg:grid-cols-[minmax(0,1fr)_220px] gap-6 lg:gap-8">
                    <ul className="space-y-3">
                      {exp.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[0.95rem] md:text-base text-ink-soft">
                          <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-marigold shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="lg:border-l lg:border-line lg:pl-6">
                      <p className="text-sm font-semibold">Key projects</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {exp.keyProjects.map((k) => (
                          <li key={k} className="text-sm text-ink bg-paper border border-line rounded-lg px-2.5 py-1">
                            {k}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-line flex flex-wrap gap-2">
                    {exp.technologies.map((t) => (
                      <span key={t} className="inline-flex items-center gap-1.5 text-sm text-ink-soft bg-paper border border-line rounded-full px-3 py-1">
                        {techIcons[t] && <img src={techIcons[t]} alt="" className="w-4 h-4" loading="lazy" />}
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            )
          })}

          {/* Education */}
          <li className="reveal relative grid grid-cols-1 md:grid-cols-[200px_40px_1fr]" style={{ '--d': '0.35s' } as CSSProperties}>
            <div className="hidden md:block pr-6 pt-4 text-right">
              <p className="font-display text-lg font-semibold">Education</p>
              <p className="text-sm text-ink-muted">2017 to 2021</p>
            </div>
            <div className="relative hidden md:flex justify-center pt-4">
              <span className="relative z-10 w-10 h-10 rounded-full grid place-items-center ring-8 ring-paper bg-surface border border-line text-ink">
                <GraduationCap size={18} />
              </span>
            </div>
            <article className="md:ml-6 bg-surface border border-line rounded-[20px] md:rounded-[24px] p-5 md:p-8 grid sm:grid-cols-2 gap-5 md:gap-6">
              <p className="sm:col-span-2 md:hidden -mb-1 text-sm font-semibold flex items-center gap-2"><GraduationCap size={16} /> Education</p>
              {education.map((e) => (
                <div key={e.degree}>
                  <p className="text-sm text-ink-muted">{e.year}</p>
                  <h3 className="mt-1 text-xl font-semibold">{e.degree}</h3>
                  <p className="text-ink-soft">{e.institution}, {e.location}</p>
                </div>
              ))}
            </article>
          </li>
        </ol>
      </div>
    </section>
  )
}
