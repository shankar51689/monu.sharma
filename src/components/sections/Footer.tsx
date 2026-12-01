import { personalInfo } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="bg-night text-night-text border-t border-night-line">
      <div className="max-w-page mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <div className="flex gap-6">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-snow transition-colors">GitHub</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-snow transition-colors">LinkedIn</a>
          <a href={personalInfo.resumeUrl} download className="hover:text-snow transition-colors">Resume</a>
          <a href="#hero" className="hover:text-snow transition-colors">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
