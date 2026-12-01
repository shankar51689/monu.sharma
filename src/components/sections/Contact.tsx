'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import type HCaptchaType from '@hcaptcha/react-hcaptcha'
import { personalInfo } from '@/data/portfolio'
import { Send, Mail, Github, Linkedin, Phone, Check, MapPin, ArrowUpRight } from 'lucide-react'

// The captcha script is heavy, so it loads only when the contact form is near the screen
const HCaptcha = dynamic(() => import('@hcaptcha/react-hcaptcha'), { ssr: false }) as unknown as typeof HCaptchaType

const inputCls =
  'w-full bg-night border border-night-line rounded-xl px-4 py-3 text-snow placeholder:text-night-text/40 focus:border-marigold focus:outline-none focus:ring-2 focus:ring-marigold/25 transition-colors'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [showCaptcha, setShowCaptcha] = useState(false)
  const [captchaKey, setCaptchaKey] = useState(0)
  const captchaRef = useRef<HCaptchaType>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Load the captcha as the form approaches the screen, so it is ready before anyone types
  useEffect(() => {
    const el = formRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setShowCaptcha(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowCaptcha(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!captchaToken) {
      setError('Complete the captcha check to send your message.')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'd869e3ff-ef21-4b38-b251-6b5c71c472f8',
          name: formState.name,
          email: formState.email,
          message: formState.message,
          'h-captcha-response': captchaToken,
        }),
      })
      const data = await response.json()
      if (!data.success) throw new Error(data.message || 'The message could not be sent.')

      setSubmitted(true)
      setFormState({ name: '', email: '', message: '' })
      setCaptchaToken('')
      captchaRef.current?.resetCaptcha()
      setCaptchaKey((k) => k + 1)
      setTimeout(() => setSubmitted(false), 6000)
    } catch (err: any) {
      setError(`${err.message || 'The message could not be sent.'} Try again, or email me directly.`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const waLink = `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}`

  return (
    <section id="contact" className="bg-night text-snow py-20 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-8 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-12 lg:gap-20">
        <div className="reveal">
          <span className="title-rule" />
          <h2 className="text-4xl md:text-6xl font-bold text-snow leading-tight">Have an app to build?</h2>
          <p className="mt-5 text-lg text-night-text max-w-[34rem]">
            I&apos;m open to full-time mobile roles and select freelance projects. Tell me what you&apos;re working on and I&apos;ll get back to you.
          </p>

          <ul className="mt-10 grid sm:grid-cols-2 gap-3">
            {[
              { icon: <Mail size={20} />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: <Phone size={20} />, label: 'Phone / WhatsApp', value: personalInfo.phone, href: waLink, external: true },
              { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'monu-sharma', href: personalInfo.linkedin, external: true },
              { icon: <Github size={20} />, label: 'GitHub', value: 'shankar51689', href: personalInfo.github, external: true },
              { icon: <MapPin size={20} />, label: 'Location', value: personalInfo.location },
            ].map((c, i) => {
              const inner = (
                <>
                  <span className="w-11 h-11 rounded-xl bg-marigold/15 text-marigold grid place-items-center shrink-0 group-hover:bg-marigold group-hover:text-night transition-colors">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-night-text/80">{c.label}</span>
                    <span className="block text-snow font-medium truncate">{c.value}</span>
                  </span>
                  {c.href && <ArrowUpRight size={17} className="ml-auto shrink-0 text-night-text/50 group-hover:text-marigold transition-colors" />}
                </>
              )
              const cls = `reveal group flex items-center gap-3.5 bg-night-raised border border-night-line rounded-2xl p-3.5 ${
                c.href ? 'hover:border-marigold/50 hover:-translate-y-0.5 transition-all' : ''
              } ${i === 0 ? 'sm:col-span-2' : ''}`
              return (
                <li key={c.label} className={i === 0 ? 'sm:col-span-2' : ''}>
                  {c.href ? (
                    <a href={c.href} target={c.external ? '_blank' : undefined} rel={c.external ? 'noreferrer' : undefined} className={cls} style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls} style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}>{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          onFocus={() => setShowCaptcha(true)}
          className="reveal min-w-0 bg-night-raised border border-night-line rounded-[20px] md:rounded-[24px] p-5 md:p-9 space-y-5 self-start"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-sm font-medium text-night-text mb-2">Your name</span>
              <input
                type="text"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                required
                autoComplete="name"
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className="block text-sm font-medium text-night-text mb-2">Email</span>
              <input
                type="email"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                required
                autoComplete="email"
                className={inputCls}
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-sm font-medium text-night-text mb-2">Project details</span>
            <textarea
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              placeholder="What are you building, and when do you need it?"
              required
              rows={5}
              className={`${inputCls} resize-none`}
            />
          </label>

          <div className="min-h-[78px] max-[380px]:h-[66px] max-[380px]:scale-[0.84] origin-top-left">
            {showCaptcha ? (
              <HCaptcha
                key={captchaKey}
                sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                onVerify={(token) => {
                  setCaptchaToken(token)
                  setError('')
                }}
                ref={captchaRef}
                theme="dark"
              />
            ) : (
              <div className="w-[303px] h-[78px] rounded-md bg-night border border-night-line animate-pulse" aria-hidden />

            )}
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-300 bg-red-500/10 border border-red-400/25 rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitted || isSubmitting}
            className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold transition-colors ${
              submitted
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                : 'bg-marigold text-night hover:bg-[#F6B43D] disabled:opacity-60'
            }`}
          >
            {submitted ? (
              <>
                <Check size={18} /> Message sent
              </>
            ) : isSubmitting ? (
              'Sending…'
            ) : (
              <>
                <Send size={16} /> Send message
              </>
            )}
          </button>
          <p className="text-xs text-night-text/70 flex items-center gap-2">
            <Mail size={13} /> Prefer email? Write to {personalInfo.email}
          </p>
        </form>
      </div>
    </section>
  )
}
