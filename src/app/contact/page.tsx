'use client'

import React, { useState } from 'react'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMessage('Please fill in all required fields.')
      return
    }

    if (!email.includes('@') || !email.includes('.')) {
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)
    // Simulate brief network submission
    await new Promise(res => setTimeout(res, 600))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Contact' }]} />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Need a new tool or found a bug? Send us a message below or email us directly at{' '}
          <a href="mailto:support@ttech.bond" className="text-foreground font-mono font-medium hover:underline">
            support@ttech.bond
          </a>.
        </p>
      </div>

      <div className="p-4 rounded-xl bg-card border border-border flex items-center gap-3 shadow-xs">
        <div className="w-9 h-9 rounded-lg bg-secondary text-foreground flex items-center justify-center shrink-0 border border-border">
          <Mail className="w-4 h-4" />
        </div>
        <div className="text-xs">
          <span className="font-medium text-foreground block">Direct Support Email</span>
          <a href="mailto:support@ttech.bond" className="text-muted-foreground hover:text-foreground font-mono transition-colors">
            support@ttech.bond
          </a>
        </div>
      </div>

      {submitted ? (
        <div className="p-8 rounded-xl bg-card border border-border text-center space-y-3 shadow-xs">
          <CheckCircle2 className="w-10 h-10 text-lime mx-auto" />
          <h2 className="text-xl font-bold text-foreground">Message Sent</h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
            Thanks for reaching out. We review tool requests and bug reports daily.
          </p>
          <div className="pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => { setSubmitted(false); setMessage('') }}
            >
              Send Another Message
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-xl bg-card border border-border space-y-4 shadow-xs">
          {errorMessage && (
            <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5 text-foreground">Your Name *</label>
              <Input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5 text-foreground">Your Email Address *</label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-foreground">Subject</label>
            <Input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Feedback, Tool Request, or Inquiries"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5 text-foreground">Message *</label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-surface-1 border border-border rounded-lg p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all duration-200 resize-none shadow-xs"
              placeholder="How can we help or what feature would you like to see added?"
            />
          </div>

          <Button
            type="submit"
            loading={isSubmitting}
            size="default"
            className="rounded-lg shadow-xs"
          >
            <Send className="w-4 h-4 mr-2" /> Send Message
          </Button>
        </form>
      )}
    </div>
  )
}
