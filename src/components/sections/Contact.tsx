'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo } from '@/data/portfolio'
import { Send, Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, connect to a form service like EmailJS, Formspree, etc.
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" ref={ref} className="py-24 px-[5%] relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="section-label mb-3">// Contact</div>
          <h2 className="section-title text-4xl md:text-5xl">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto">
            Have a project in mind? Let's build something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              {[
                { icon: <Mail size={20} />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: <Phone size={20} />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                { icon: <MapPin size={20} />, label: 'Location', value: personalInfo.location, href: '#' },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 p-4 glass-elevated rounded-xl group hover:border-primary/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-xs text-neutral-500 uppercase tracking-wider">{item.label}</span>
                    <p className="text-neutral-200 font-medium mt-0.5">{item.value}</p>
                  </div>
                  <ArrowUpRight size={16} className="ml-auto text-neutral-600 group-hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <h4 className="text-sm font-display font-semibold text-neutral-300">Connect with me</h4>
              <div className="flex gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 glass rounded-xl text-sm text-neutral-400 hover:text-white hover:border-primary/20 transition-all group"
                >
                  <Github size={18} className="group-hover:text-primary" />
                  GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 glass rounded-xl text-sm text-neutral-400 hover:text-white hover:border-primary/20 transition-all group"
                >
                  <Linkedin size={18} className="group-hover:text-primary" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right - Terminal-Style Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500" />
                <div className="terminal-dot bg-yellow-500" />
                <div className="terminal-dot bg-green-500" />
                <span className="ml-3 text-[0.7rem] text-neutral-500 font-mono">contact_form.sh</span>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-tertiary">$ name</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                    placeholder="your_name"
                    required
                    className="w-full bg-neutral-900/50 border border-white/5 rounded-lg px-4 py-3 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-colors font-mono"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-tertiary">$ email</label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                    placeholder="your@email.com"
                    required
                    className="w-full bg-neutral-900/50 border border-white/5 rounded-lg px-4 py-3 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-colors font-mono"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-tertiary">$ message</label>
                  <textarea
                    value={formState.message}
                    onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about your project..."
                    required
                    rows={4}
                    className="w-full bg-neutral-900/50 border border-white/5 rounded-lg px-4 py-3 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-colors font-mono resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-mono text-sm font-medium transition-all duration-300 ${
                    submitted
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5'
                  }`}
                >
                  {submitted ? (
                    <>✓ Message Sent!</>
                  ) : (
                    <>
                      <span className="text-neutral-400">$</span>
                      ./submit
                      <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
