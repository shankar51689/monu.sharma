import { personalInfo } from '@/data/portfolio'
import { opt } from '@/lib/img'
import CountUp from '@/components/CountUp'

const facts = [
  { to: 5, suffix: ' yrs', label: 'building production mobile apps' },
  { to: 15, suffix: '+', label: 'apps shipped from scratch' },
  { to: 5, suffix: '', label: 'Government of India projects' },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-8 grid md:grid-cols-[minmax(0,340px)_1fr] gap-12 lg:gap-20 items-start">
        <div className="reveal relative w-[220px] sm:w-auto sm:max-w-[340px] group">
          <div
            className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[24px] bg-marigold-soft group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-500"
            aria-hidden
          />
          <img
            src={opt(personalInfo.profileImage)}
            alt={personalInfo.name}
            loading="lazy"
            className="relative w-full aspect-[4/5] object-cover object-top rounded-[20px] bg-surface"
          />
        </div>

        <div className="reveal" style={{ '--d': '0.1s' } as React.CSSProperties}>
          <span className="title-rule" />
          <h2 className="text-4xl md:text-5xl font-bold">About me</h2>
          <div className="mt-6 space-y-4 text-base sm:text-lg text-ink-soft max-w-[62ch]">
            <p>
              I started my career at Skilrock Technologies writing Android apps for lottery retailers. Those apps ran on
              Sunmi and Telpo POS terminals, printed tickets, scanned barcodes and had to keep working on patchy networks.
              That taught me to care about reliability before polish.
            </p>
            <p>
              Today I&apos;m an SDE II at Netoyed, where I work on public apps like EPFO, NCS and NBT, help the DigiLocker
              team, and build UX4G, a Flutter and Compose design system for MeitY with fully dynamic theming.
            </p>
            <p>
              I&apos;m happiest owning a feature end to end: talking to designers, shaping the API with backend, writing the
              Kotlin or Dart, and getting it through review and onto the Play Store.
            </p>
          </div>

          <dl className="mt-8 md:mt-10 grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
            {facts.map((f) => (
              <div key={f.label} className="bg-surface border border-line rounded-2xl p-3 sm:p-4 md:p-5">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-2xl md:text-4xl font-bold">
                  <CountUp to={f.to} suffix={f.suffix} />
                </dd>
                <dd className="mt-1 text-xs md:text-sm text-ink-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
