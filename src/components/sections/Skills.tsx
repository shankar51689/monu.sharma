import {
  Code2,
  Smartphone,
  Layers,
  Boxes,
  ScanLine,
  Wrench,
  Sparkles,
  FlaskConical,
  Rocket,
  ShieldCheck,
  Plug,
  Telescope,
  Cpu,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'

const icon = (p: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${p}.svg`

type Item = { name: string; img?: string }
type Group = { title: string; icon: ReactNode; tint: string; items: Item[]; note?: string }

/** AI-assisted development: shown as the featured panel */
const ai: Item[] = [
  { name: 'MCP (Model Context Protocol)' },
  { name: 'Claude & Claude Code' },
  { name: 'ChatGPT & OpenAI API' },
  { name: 'Google Gemini' },
  { name: 'GitHub Copilot', img: icon('github/github-original') },
  { name: 'Prompt engineering' },
  { name: 'AI-assisted code migration' },
  { name: 'Figma to code with AI' },
]

const groups: Group[] = [
  {
    title: 'Languages',
    icon: <Code2 size={20} />,
    tint: 'bg-[#E5EEFB] text-[#1D4ED8] dark:bg-[#1D4ED8]/20 dark:text-[#93B4FF]',
    items: [
      { name: 'Kotlin', img: icon('kotlin/kotlin-original') },
      { name: 'Java', img: icon('java/java-original') },
      { name: 'Dart', img: icon('dart/dart-original') },
      { name: 'TypeScript', img: icon('typescript/typescript-original') },
      { name: 'JavaScript', img: icon('javascript/javascript-original') },
      { name: 'Python', img: icon('python/python-original') },
      { name: 'SQL', img: icon('mysql/mysql-original') },
    ],
  },
  {
    title: 'Mobile frameworks',
    icon: <Smartphone size={20} />,
    tint: 'bg-[#E3F5EC] text-[#047857] dark:bg-[#047857]/25 dark:text-[#6EE7B7]',
    items: [
      { name: 'Android SDK', img: icon('android/android-original') },
      { name: 'Jetpack Compose', img: icon('jetpackcompose/jetpackcompose-original') },
      { name: 'XML Views' },
      { name: 'Flutter', img: icon('flutter/flutter-original') },
      { name: 'React Native', img: icon('react/react-original') },
      { name: 'Widgetbook' },
    ],
  },
  {
    title: 'Architecture',
    icon: <Layers size={20} />,
    tint: 'bg-marigold-soft text-marigold-deep',
    items: [
      { name: 'MVVM' },
      { name: 'MVI' },
      { name: 'Clean Architecture' },
      { name: 'Repository pattern' },
      { name: 'Dependency injection' },
      { name: 'Modularization' },
      { name: 'Design systems & tokens' },
    ],
  },
  {
    title: 'Android Jetpack',
    icon: <Boxes size={20} />,
    tint: 'bg-[#EFE9FB] text-[#6D28D9] dark:bg-[#6D28D9]/20 dark:text-[#C4B5FD]',
    items: [
      { name: 'Coroutines & Flow' },
      { name: 'Dagger-Hilt' },
      { name: 'Retrofit & OkHttp' },
      { name: 'Room DB' },
      { name: 'DataStore' },
      { name: 'WorkManager' },
      { name: 'Navigation' },
      { name: 'ViewModel & LiveData' },
    ],
  },
  {
    title: 'Cross-platform ecosystem',
    icon: <Cpu size={20} />,
    tint: 'bg-[#E6F4F6] text-[#0E7490] dark:bg-[#0E7490]/25 dark:text-[#67E8F9]',
    items: [
      { name: 'Provider & Bloc' },
      { name: 'Dio' },
      { name: 'Platform channels' },
      { name: 'Redux Toolkit', img: icon('redux/redux-original') },
      { name: 'React Navigation' },
      { name: 'Native modules' },
    ],
  },
  {
    title: 'Integrations',
    icon: <Plug size={20} />,
    tint: 'bg-[#E5EEFB] text-[#1D4ED8] dark:bg-[#1D4ED8]/20 dark:text-[#93B4FF]',
    items: [
      { name: 'REST APIs' },
      { name: 'WebSockets' },
      { name: 'Firebase & FCM', img: icon('firebase/firebase-original') },
      { name: 'DigiLocker & Aadhaar auth' },
      { name: 'Payment gateways (Paytm)' },
      { name: 'Deep links' },
      { name: 'Google ML Kit' },
    ],
  },
  {
    title: 'Security & performance',
    icon: <ShieldCheck size={20} />,
    tint: 'bg-[#E3F5EC] text-[#047857] dark:bg-[#047857]/25 dark:text-[#6EE7B7]',
    items: [
      { name: 'AES & RSA encryption' },
      { name: 'Android Keystore' },
      { name: 'SSL pinning' },
      { name: 'ProGuard & R8' },
      { name: 'Android Profiler' },
      { name: 'LeakCanary' },
      { name: 'Accessibility (WCAG AA)' },
    ],
  },
  {
    title: 'Testing & quality',
    icon: <FlaskConical size={20} />,
    tint: 'bg-[#FDE8E8] text-[#B91C1C] dark:bg-[#B91C1C]/20 dark:text-[#FCA5A5]',
    items: [
      { name: 'JUnit', img: icon('junit/junit-original') },
      { name: 'MockK & Mockito' },
      { name: 'Espresso' },
      { name: 'Compose UI tests' },
      { name: 'Flutter widget tests' },
      { name: 'Jest', img: icon('jest/jest-plain') },
      { name: 'Firebase Crashlytics' },
    ],
  },
  {
    title: 'CI/CD & publishing',
    icon: <Rocket size={20} />,
    tint: 'bg-marigold-soft text-marigold-deep',
    items: [
      { name: 'Git & GitHub', img: icon('git/git-original') },
      { name: 'GitHub Actions', img: icon('githubactions/githubactions-original') },
      { name: 'Gradle', img: icon('gradle/gradle-original') },
      { name: 'Fastlane' },
      { name: 'Google Play Console' },
      { name: 'Maven Central, npm, pub.dev' },
    ],
  },
  {
    title: 'POS & hardware',
    icon: <ScanLine size={20} />,
    tint: 'bg-[#FDE8E8] text-[#B91C1C] dark:bg-[#B91C1C]/20 dark:text-[#FCA5A5]',
    items: [{ name: 'Sunmi SDK' }, { name: 'Telpo SDK' }, { name: 'Receipt printing' }, { name: 'Barcode & QR scanning' }, { name: 'NFC' }],
  },
  {
    title: 'Tools',
    icon: <Wrench size={20} />,
    tint: 'bg-[#E6F4F6] text-[#0E7490] dark:bg-[#0E7490]/25 dark:text-[#67E8F9]',
    items: [
      { name: 'Android Studio', img: icon('androidstudio/androidstudio-original') },
      { name: 'VS Code', img: icon('vscode/vscode-original') },
      { name: 'Figma', img: icon('figma/figma-original') },
      { name: 'Postman', img: icon('postman/postman-original') },
      { name: 'Jira', img: icon('jira/jira-original') },
    ],
  },
  {
    title: 'Currently exploring',
    icon: <Telescope size={20} />,
    tint: 'bg-[#EFE9FB] text-[#6D28D9] dark:bg-[#6D28D9]/20 dark:text-[#C4B5FD]',
    note: 'Learning and prototyping',
    items: [
      { name: 'Kotlin Multiplatform' },
      { name: 'Compose Multiplatform' },
      { name: 'On-device AI (Gemini Nano)' },
      { name: 'AI agents in mobile apps' },
    ],
  },
]

function Chip({ item, dark }: { item: Item; dark?: boolean }) {
  return (
    <li
      className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 text-[0.85rem] sm:text-[0.95rem] border hover:-translate-y-0.5 transition-all ${
        dark
          ? 'bg-white/[0.06] border-night-line text-snow hover:border-marigold/50'
          : 'bg-surface border-line text-ink hover:border-ink/25'
      }`}
    >
      {item.img && (
        <span className={dark ? 'w-5 h-5 rounded-full bg-white grid place-items-center' : ''}>
          <img src={item.img} alt="" className={dark ? 'w-3.5 h-3.5' : 'w-4 h-4'} loading="lazy" />
        </span>
      )}
      {item.name}
    </li>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-surface border-y border-line">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="reveal max-w-2xl">
          <span className="title-rule" />
          <h2 className="text-4xl md:text-5xl font-bold">Skills</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Native Android first, with Flutter and React Native when a product needs to reach both platforms, and AI tools
            built into how I design, write, test and migrate code.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Featured: AI-assisted development */}
          <div className="reveal relative overflow-hidden sm:col-span-2 bg-night text-snow rounded-[20px] p-5 sm:p-6 md:p-8">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(closest-side, rgba(240,160,25,0.22), transparent)' }}
            />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl grid place-items-center bg-marigold text-night">
                  <Sparkles size={20} />
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-snow">AI-assisted development</h3>
              </div>
              <span className="text-xs font-medium text-marigold bg-marigold/10 border border-marigold/25 rounded-full px-3 py-1">
                In high demand
              </span>
            </div>
            <p className="relative mt-4 text-[0.95rem] sm:text-base text-night-text max-w-[58ch]">
              I use AI agents and MCP servers in daily work: connecting assistants to design files, docs and codebases,
              generating and reviewing code, and writing AI-ready migration prompts like the ones shipped with UX4G.
            </p>
            <ul className="relative mt-5 flex flex-wrap gap-1.5 sm:gap-2">
              {ai.map((item) => (
                <Chip key={item.name} item={item} dark />
              ))}
            </ul>
          </div>

          {groups.map((g, i) => (
            <div
              key={g.title}
              className={`reveal group bg-paper border border-line rounded-[20px] p-5 md:p-7 hover:border-ink/15 hover:shadow-lift transition-all duration-300 ${
                i === groups.length - 1 ? 'lg:col-span-2' : ''
              }`}
              style={{ '--d': `${((i + 2) % 3) * 0.08}s` } as CSSProperties}
            >
              <div className="flex items-center gap-3">
                <span className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl grid place-items-center ${g.tint} group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300`}>
                  {g.icon}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">{g.title}</h3>
                  {g.note && <p className="text-xs text-ink-muted">{g.note}</p>}
                </div>
              </div>
              <ul className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                {g.items.map((item) => (
                  <Chip key={item.name} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
