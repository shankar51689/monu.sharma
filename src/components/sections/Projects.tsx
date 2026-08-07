'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { projects, Project } from '@/data/portfolio'
import { X, ExternalLink, ChevronLeft, ChevronRight, Landmark, Dices, Building2, BookOpen } from 'lucide-react'

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div
      layoutId={`project-card-${project.id}`}
      onClick={onClick}
      className="group relative h-full flex flex-col glass rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-black/20"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r z-10 ${project.category === 'government' ? 'from-green-500/60 to-transparent' :
          project.category === 'lottery' ? 'from-purple-500/60 to-transparent' :
            'from-blue-500/60 to-transparent'
        }`} />
      {/* Card Header with Logo */}
      <div className="relative h-40 bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <motion.img
          layoutId={`project-logo-${project.id}`}
          src={project.logo}
          alt={project.title}
          className="w-16 h-16 object-contain rounded-xl"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none'
          }}
        />
        {/* Category badge */}
        <div className="absolute top-3 right-3">
          <span className={`px-2.5 py-1 rounded-full text-[0.6rem] font-mono uppercase tracking-wider ${project.category === 'government' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
              project.category === 'lottery' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                'bg-blue-500/10 text-blue-400 border border-blue-500/20'
            }`}>
            {project.category === 'enterprise' ? 'Freelancing Work' : project.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow">
        <motion.h3
          layoutId={`project-title-${project.id}`}
          className="font-display font-bold text-lg text-white group-hover:text-gradient transition-all"
        >
          {project.title}
        </motion.h3>
        <motion.p
          layoutId={`project-desc-${project.id}`}
          className="text-sm text-neutral-400 mt-2 line-clamp-2 leading-relaxed"
        >
          {project.shortDescription}
        </motion.p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-4">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[0.65rem] font-mono bg-primary/10 text-primary/70"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2 py-0.5 rounded text-[0.65rem] font-mono text-neutral-500">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* External links on card */}
        {(project.docsUrl || project.packageUrl || project.playStoreUrl) && (
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/5">
            {project.docsUrl && (
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-[0.7rem] font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <BookOpen size={11} />
                Docs
              </a>
            )}
            {project.packageUrl && (
              <a
                href={project.packageUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-[0.7rem] font-mono text-secondary hover:text-secondary/80 transition-colors"
              >
                <ExternalLink size={11} />
                pub.dev
              </a>
            )}
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-[0.7rem] font-mono text-primary hover:text-primary/80 transition-colors"
              >
                <ExternalLink size={11} />
                Play Store
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

function ProjectExpanded({ project, onClose }: { project: Project; onClose: () => void }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-neutral-950/90 backdrop-blur-xl"
      />

      {/* Modal Content */}
      <motion.div
        layoutId={`project-card-${project.id}`}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-elevated rounded-3xl z-10"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {/* Hero Section */}
        <div className="relative h-64 md:h-80 bg-gradient-to-br from-neutral-800/30 to-neutral-900/30 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />

          {/* Image Carousel */}
          {project.images.length > 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.img
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={project.images[currentImageIndex]}
                alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                className="max-h-full max-w-[80%] object-contain rounded-lg shadow-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />

              {/* Carousel Controls */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length)}
                    className="absolute left-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev + 1) % project.images.length)}
                    className="absolute right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          )}

          {/* Logo overlay */}
          <motion.img
            layoutId={`project-logo-${project.id}`}
            src={project.logo}
            alt={project.title}
            className="absolute top-4 left-4 w-12 h-12 object-contain rounded-lg"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none'
            }}
          />

          {/* Image dots */}
          {project.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === currentImageIndex ? 'bg-primary w-6' : 'bg-white/30'
                    }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Title & Description */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <motion.h2
                layoutId={`project-title-${project.id}`}
                className="font-display font-bold text-2xl md:text-3xl text-white"
              >
                {project.title}
              </motion.h2>
              <span className={`px-3 py-1 rounded-full text-xs font-mono uppercase ${project.category === 'government' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                  project.category === 'lottery' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                    'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                }`}>
                {project.category === 'enterprise' ? 'Freelancing Work' : project.category}
              </span>
            </div>
            <motion.p
              layoutId={`project-desc-${project.id}`}
              className="text-neutral-400 leading-relaxed"
            >
              {project.fullDescription}
            </motion.p>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-display font-semibold text-sm text-tertiary mb-3">Key Features</h4>
            <div className="grid sm:grid-cols-2 gap-2">
              {project.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="flex items-center gap-2 text-sm text-neutral-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-tertiary" />
                  {feature}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="font-display font-semibold text-sm text-tertiary mb-3">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-sm font-mono glass text-neutral-300 border border-primary/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links Container */}
          <div className="flex flex-wrap gap-3">
            {/* Documentation Site Link */}
            {project.docsUrl && (
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
              >
                <BookOpen size={14} />
                Documentation Site
              </a>
            )}

            {/* Play Store Link */}
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium hover:shadow-lg hover:shadow-primary/25 transition-all"
              >
                <ExternalLink size={14} />
                View on Play Store
              </a>
            )}

            {/* Package Link (pub.dev) */}
            {project.packageUrl && (
              <a
                href={project.packageUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-secondary to-primary text-white text-sm font-medium hover:shadow-lg hover:shadow-secondary/25 transition-all"
              >
                <ExternalLink size={14} />
                View on pub.dev
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<string>('all')

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" ref={ref} className="py-24 px-[5%] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tertiary/20 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-label mb-3"> Projects</div>
          <h2 className="section-title text-4xl md:text-5xl">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="text-neutral-400 mt-4 max-w-lg">
            Real-world projects across Government, Lottery & Freelancing domains showcasing mobile development expertise
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {[
            { key: 'all', label: 'All Projects', icon: null },
            { key: 'government', label: 'Government', icon: <Landmark size={14} /> },
            { key: 'lottery', label: 'Lottery', icon: <Dices size={14} /> },
            { key: 'enterprise', label: 'Freelancing Work', icon: <Building2 size={14} /> },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${filter === tab.key
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'glass text-neutral-400 hover:text-neutral-200'
                }`}
            >
              {tab.icon && <span className="inline-flex">{tab.icon}</span>}
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Expanded Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectExpanded
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
