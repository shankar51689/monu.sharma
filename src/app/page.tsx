'use client'

import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Projects from '@/components/sections/Projects'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

// Dynamic import for Three.js component (SSR disabled)
const ParticleBackground = dynamic(
  () => import('@/components/three/ParticleBackground'),
  { ssr: false }
)

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* 3D Particle Background */}
      <ParticleBackground />

      {/* Navigation */}
      <Navigation />

      {/* Sections */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}
