'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeejneyw'

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-24 bg-brand-cream/30">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="font-display text-3xl text-brand-charcoal mb-4">
          Get in Touch
        </h2>
        <p className="text-brand-mid mb-8">
          Have a question, collaboration idea, or just want to say hi?
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-brand-charcoal mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-brand-cream bg-white text-brand-charcoal placeholder-brand-mid/50 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-charcoal mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-brand-cream bg-white text-brand-charcoal placeholder-brand-mid/50 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-brand-charcoal mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 rounded-lg border border-brand-cream bg-white text-brand-charcoal placeholder-brand-mid/50 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all resize-none"
              placeholder="What's on your mind?"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full md:w-auto px-8 py-3 bg-brand-charcoal text-white font-medium rounded-lg hover:bg-brand-mid transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>

          {/* Status messages */}
          {status === 'success' && (
            <p className="text-brand-sage font-medium">
              ✓ Message sent! I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="text-red-500 font-medium">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </form>

        {/* Direct email fallback */}
        <div className="mt-8 pt-8 border-t border-brand-cream">
          <p className="text-brand-mid text-sm">
            Prefer email?{' '}
            <a
              href="mailto:hello@bypesanteur.com"
              className="text-brand-orange hover:underline"
            >
              hello@bypesanteur.com
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
