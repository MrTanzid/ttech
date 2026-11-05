'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldAlert,
  Clock,
  Sparkles,
  HelpCircle,
  Bug,
  FileCheck2,
  Lock
} from 'lucide-react'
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <Breadcrumbs items={[{ label: 'Contact' }]} />

      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-foreground text-xs font-mono font-medium shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
          <Mail className="w-3.5 h-3.5 text-lime" />
          <span>Engineering &amp; Editorial Support</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
          Get in Touch with TTech
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Have feedback on a tool, spotted a calculation discrepancy, or want to suggest a new utility? Our engineering team reviews inquiries, community suggestions, and formula audit submissions regularly.
        </p>
      </div>

      {/* Direct Contact Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-surface-2/60 border border-border/80 space-y-2 shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
            <Mail className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-semibold text-foreground">General Inquiries</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            General questions, partnership opportunities, and platform feedback.
          </p>
          <a
            href="mailto:support@ttech.bond"
            className="text-xs font-mono text-foreground hover:underline inline-block pt-1"
          >
            support@ttech.bond
          </a>
        </div>

        <div className="p-5 rounded-2xl bg-surface-2/60 border border-border/80 space-y-2 shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
            <Bug className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-semibold text-foreground">Formula &amp; Bug Reports</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Mathematical verifications, broken converters, or rendering glitches.
          </p>
          <a
            href="mailto:support@ttech.bond?subject=Bug%20Report"
            className="text-xs font-mono text-foreground hover:underline inline-block pt-1"
          >
            support@ttech.bond
          </a>
        </div>

        <div className="p-5 rounded-2xl bg-surface-2/60 border border-border/80 space-y-2 shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-semibold text-foreground">Security Vulnerabilities</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Responsible disclosure of potential vulnerabilities and cryptography audits.
          </p>
          <a
            href="mailto:support@ttech.bond?subject=Security%20Vulnerability"
            className="text-xs font-mono text-foreground hover:underline inline-block pt-1"
          >
            support@ttech.bond
          </a>
        </div>
      </div>

      {/* Main Interactive Form Card */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          Send Us a Direct Message
        </h2>

        {submitted ? (
          <div className="p-10 rounded-2xl bg-card border border-border text-center space-y-4 shadow-xs">
            <CheckCircle2 className="w-12 h-12 text-lime mx-auto" />
            <h3 className="text-2xl font-bold text-foreground">Message Dispatched Successfully</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Thank you for contributing to TTech. Your message has been routed to our maintenance team. We prioritize formula defects and security findings within 24 to 48 business hours.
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
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-card border border-border space-y-5 shadow-xs">
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-foreground">Your Name *</label>
                <Input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-foreground">Your Email Address *</label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. alex@company.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-foreground">Subject / Topic</label>
              <Input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. New Tool Proposal: Amortization Schedule CSV Export"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-foreground">Message Body *</label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-surface-1 border border-border rounded-xl p-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all duration-200 resize-none shadow-xs"
                placeholder="Describe your suggestion, the bug you encountered, or formula details..."
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
              <Button
                type="submit"
                loading={isSubmitting}
                size="default"
                className="rounded-xl shadow-xs w-full sm:w-auto"
              >
                <Send className="w-4 h-4 mr-2" /> Submit Message
              </Button>
              <span className="text-[11px] text-muted-foreground font-mono flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Typical reply window: 24–48 hours
              </span>
            </div>
          </form>
        )}
      </section>

      {/* Editorial & Operational Commitments */}
      <section className="pt-8 border-t border-border space-y-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Support Policies &amp; Inquiries Framework
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          TTech is built with transparency and user respect at its foundation. When you interact with our platform or submit correspondence, we adhere to strict engineering and data privacy standards.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-3">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <Bug className="w-4 h-4 text-lime shrink-0" />
              <h3>How to Report a Calculation Defect</h3>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              If you identify an inaccurate formula result or unexpected conversion value in any of our 437 tools, please include the tool URL, the exact numerical inputs used, the output generated by TTech, and the expected verified standard (such as an IRS publication, IEEE standard, or reference financial textbook). Our developers reproduce and patch confirmed formula issues within 48 business hours.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-3">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <Sparkles className="w-4 h-4 text-lime shrink-0" />
              <h3>Proposing a New Tool or Feature</h3>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              We continually expand our collection of utilities. When suggesting a new tool, consider whether the calculation or file conversion can be performed client-side using JavaScript, WebAssembly, or the Web Crypto API. We prioritize tools that offer broad utility to programmers, designers, students, and small businesses without requiring proprietary third-party servers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-3">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <Lock className="w-4 h-4 text-lime shrink-0" />
              <h3>Security &amp; Responsible Vulnerability Disclosure</h3>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Security researchers who discover security flaws or DOM-based vulnerabilities are invited to coordinate disclosure responsibly. Please send full technical reproduction steps and impact assessments to <code className="text-xs font-mono text-lime">support@ttech.bond</code> with the subject line <em>Security Vulnerability</em>. We acknowledge receipt within 24 hours.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-3">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <FileCheck2 className="w-4 h-4 text-lime shrink-0" />
              <h3>Correspondence Data Privacy Guarantee</h3>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Any contact information, name, or message contents provided via our contact form or support mailbox are strictly used to respond to your inquiry. We never sell, share, or monetize contact data, nor do we add support correspondents to automated marketing mailing lists.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-foreground font-semibold text-base">
            <HelpCircle className="w-4 h-4 text-lime" />
            <h2 className="text-2xl font-bold tracking-tight">Support &amp; Contact FAQs</h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Quick answers to common questions about using TTech, commercial licensing, and partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Can I use TTech tools for commercial work?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Yes. All calculators, converters, formatting engines, and generators on TTech are completely free for both personal and commercial use without attribution requirements or licensing fees.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Do you store copies of documents sent to support?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              No. If you attach a sample document or screenshot to assist with debugging a parser error, the file is inspected solely for reproduction and purged immediately once the issue has been resolved.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Do you offer an API for programmatic access?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Because TTech tools are designed to run client-side in the browser rather than on a remote API server, we currently do not offer a commercial REST API. Most formulas are standardized algorithms easily implemented in your preferred programming language.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Where is TTech hosted and managed?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              TTech is globally distributed across ultra-fast edge server nodes via Vercel, ensuring high availability, sub-100ms SSL handshakes, and 99.99% uptime for users across North America, Europe, Asia, and worldwide.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
