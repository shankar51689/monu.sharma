const tech = [
  { name: 'Kotlin', icon: 'kotlin/kotlin-original' },
  { name: 'Android', icon: 'android/android-original' },
  { name: 'Jetpack Compose', icon: 'jetpackcompose/jetpackcompose-original' },
  { name: 'Flutter', icon: 'flutter/flutter-original' },
  { name: 'Dart', icon: 'dart/dart-original' },
  { name: 'React Native', icon: 'react/react-original' },
  { name: 'Java', icon: 'java/java-original' },
  { name: 'TypeScript', icon: 'typescript/typescript-original' },
  { name: 'Python', icon: 'python/python-original' },
  { name: 'Firebase', icon: 'firebase/firebase-original' },
  { name: 'SQLite / Room', icon: 'sqlite/sqlite-original' },
  { name: 'Git', icon: 'git/git-original' },
  { name: 'Figma', icon: 'figma/figma-original' },
  { name: 'Android Studio', icon: 'androidstudio/androidstudio-original' },
]

const base = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/'

export default function SkillsMarquee() {
  const row = [...tech, ...tech]
  return (
    <section aria-label="Technologies I work with" className="py-8 border-y border-line bg-surface">
      <div className="marquee overflow-hidden">
        <ul className="marquee-track gap-4 pr-4">
          {row.map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= tech.length}
              className="flex items-center gap-2.5 bg-paper border border-line rounded-full pl-2 pr-4 py-2 whitespace-nowrap"
            >
              <span className="w-8 h-8 rounded-full bg-surface grid place-items-center">
                <img src={`${base}${t.icon}.svg`} alt="" className="w-5 h-5" loading="lazy" />
              </span>
              <span className="font-medium text-ink-soft">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
