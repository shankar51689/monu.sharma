'use client'

import { useRef, useState, useEffect } from 'react'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import { motion, useInView } from 'framer-motion'
import { personalInfo } from '@/data/portfolio'
import { Send, Mail, MapPin, Github, Linkedin, RefreshCw } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const captchaRef = useRef<HCaptcha>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    if (!captchaToken) {
      setError('Please complete the captcha verification.')
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'd869e3ff-ef21-4b38-b251-6b5c71c472f8',
          name: formState.name,
          email: formState.email,
          message: formState.message,
          'h-captcha-response': captchaToken,
        }),
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.message || 'Failed to send message')
      }

      setSubmitted(true)
      setFormState({ name: '', email: '', message: '' })
      setCaptchaToken('')
      captchaRef.current?.resetCaptcha()
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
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
          <div className="section-label mb-3"> Contact</div>
          <h2 className="section-title text-4xl md:text-5xl">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto">
            Have a project in mind? Let's build something amazing together.
          </p>
        </motion.div>

        {/* Contact Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 md:gap-8 mb-14"
        >
          {[
            { icon: <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>, label: 'WhatsApp', href: `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}`, hoverBg: 'group-hover:bg-[#25D366]/15 group-hover:border-[#25D366]/40 group-hover:text-[#25D366] group-hover:shadow-[0_0_25px_rgba(37,211,102,0.2)]' },
            { icon: <Mail size={22} />, label: 'Email', href: `mailto:${personalInfo.email}`, hoverBg: 'group-hover:bg-primary/15 group-hover:border-primary/40 group-hover:text-primary group-hover:shadow-[0_0_25px_rgba(0,102,255,0.2)]' },
            { icon: <Github size={22} />, label: 'GitHub', href: personalInfo.github, hoverBg: 'group-hover:bg-white/10 group-hover:border-white/30 group-hover:text-white group-hover:shadow-[0_0_25px_rgba(255,255,255,0.1)]' },
            { icon: <Linkedin size={22} />, label: 'LinkedIn', href: personalInfo.linkedin, hoverBg: 'group-hover:bg-[#0A66C2]/15 group-hover:border-[#0A66C2]/40 group-hover:text-[#0A66C2] group-hover:shadow-[0_0_25px_rgba(10,102,194,0.2)]' },
            { icon: <MapPin size={22} />, label: 'Location', href: '#', hoverBg: 'group-hover:bg-tertiary/15 group-hover:border-tertiary/40 group-hover:text-tertiary group-hover:shadow-[0_0_25px_rgba(0,240,255,0.2)]' },
            { icon: <RefreshCw size={22} />, label: 'Resume', href: personalInfo.resumeUrl, hoverBg: 'group-hover:bg-secondary/15 group-hover:border-secondary/40 group-hover:text-secondary group-hover:shadow-[0_0_25px_rgba(139,92,246,0.2)]' },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 200 }}
              className="group flex flex-col items-center gap-2.5"
            >
              <div className={`w-14 h-14 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-neutral-400 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-105 ${item.hoverBg}`}>
                {item.icon}
              </div>
              <span className="text-[0.7rem] font-mono text-neutral-500 group-hover:text-neutral-300 transition-colors">{item.label}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Full-Width Terminal Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="terminal">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500" />
              <div className="terminal-dot bg-yellow-500" />
              <div className="terminal-dot bg-green-500" />
              <span className="ml-3 text-[0.7rem] text-neutral-500 font-mono">send_message.sh</span>
            </div>
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">

              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-neutral-500">$ name:</label>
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
                <label className="text-xs font-mono text-neutral-500">$ email:</label>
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
                <label className="text-xs font-mono text-neutral-500">$ message:</label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  required
                  rows={4}
                  className="w-full bg-neutral-900/50 border border-white/5 rounded-lg px-4 py-3 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-colors font-mono resize-none"
                />
              </div>

              {/* Captcha */}
              <div className="space-y-3">
                <label className="text-xs font-mono text-neutral-500">$ verify_human:</label>
                <div className="bg-neutral-900/50 border border-white/5 rounded-lg p-3 flex justify-center overflow-hidden">
                  <HCaptcha
                    sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                    onVerify={(token) => { setCaptchaToken(token); setError(''); }}
                    ref={captchaRef}
                    theme="dark"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="text-red-400 text-sm font-mono bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                  $ Error: {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitted || isSubmitting}
                className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-mono text-sm font-medium transition-all duration-300 ${submitted
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : isSubmitting
                    ? 'bg-primary/50 text-white cursor-not-allowed'
                    : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5'
                  }`}
              >
                {submitted ? (
                  <>✓ Message Sent!</>
                ) : isSubmitting ? (
                  <>
                    <span className="animate-spin">⟳</span>
                    Sending...
                  </>
                ) : (
                  <>
                    {/* <span className="text-neutral-400">$</span> */}
                    Submit
                    <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
