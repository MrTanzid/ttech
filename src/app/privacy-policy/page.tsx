import React from 'react'
import { Metadata } from 'next'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { ShieldCheck, Lock, EyeOff } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy & In-Browser Data Protection | TTech',
  description: 'Learn how TTech protects your data with 100% client-side tool execution, zero tracking, and no server-side storage of confidential files.',
  alternates: {
    canonical: 'https://www.ttech.bond/privacy-policy'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'Privacy Policy & In-Browser Data Protection | TTech',
    description: 'Learn how TTech protects your data with client-side tool execution and zero server-side storage.',
    url: 'https://www.ttech.bond/privacy-policy',
    siteName: 'TTech',
    type: 'website'
  }
}

export default function PrivacyPolicyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        'name': 'Privacy Policy - TTech',
        'url': 'https://www.ttech.bond/privacy-policy',
        'description': 'Learn how TTech protects your data with 100% client-side tool execution, zero tracking, and no server-side storage of confidential files.'
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://www.ttech.bond'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Privacy Policy',
            'item': 'https://www.ttech.bond/privacy-policy'
          }
        ]
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-muted-foreground font-mono">Last updated: October 2026</p>
      </div>

      <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex items-start gap-3.5 text-sm text-foreground">
        <ShieldCheck className="w-5 h-5 text-lime shrink-0 mt-0.5" />
        <div>
          <strong className="block font-semibold mb-0.5 text-foreground">Our Core Privacy Guarantee:</strong>
          <span className="text-muted-foreground text-xs sm:text-sm">
            TTech processes your data in your browser. We do not upload your text, files, passwords, credit card numbers, or calculation inputs to remote databases.
          </span>
        </div>
      </div>

      <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">1. Information We Do Not Collect</h2>
          <p>
            When you use our online tools (including the Password Strength Checker, JSON Formatter, PDF Merger, Image Resizer, PII Redaction Tool, or Mortgage Calculator), your entries and files are processed strictly within your local browser environment. We do not save, collect, or transmit your data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">2. Local Browser Storage</h2>
          <p>
            We use browser <code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-foreground">localStorage</code> solely to remember your user interface preferences:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Your preferred color scheme (Dark Mode vs Light Mode).</li>
            <li>Your list of recently visited tools for convenient shortcut access on the homepage.</li>
          </ul>
          <p>
            This data never leaves your device and can be cleared at any time via your browser settings or the &ldquo;Clear history&rdquo; button.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">3. Google AdSense &amp; Third-Party Advertising Disclosures</h2>
          <p>
            To keep our 437+ online tools completely free, we may partner with third-party advertising networks, including Google AdSense. In compliance with Google Publisher Policies, we disclose the following:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Third-Party Vendor Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites on the Internet.
            </li>
            <li>
              <strong>Google Advertising Cookies:</strong> Google&apos;s use of advertising cookies (such as DoubleClick / DART cookies) enables it and its partners to serve ads to our users based on their visit to our sites and/or other sites on the Internet.
            </li>
            <li>
              <strong>Opt-Out of Personalized Advertising:</strong> Users may opt out of personalized advertising at any time by visiting Google&apos;s <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Ads Settings</a>. You may also opt out of third-party advertising cookies by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">www.aboutads.info</a> or the Network Advertising Initiative (NAI) consumer opt-out page.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">4. CCPA &amp; GDPR Privacy Rights</h2>
          <p>
            In compliance with the California Consumer Privacy Act (CCPA/CPRA) and European General Data Protection Regulation (GDPR):
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Right to Know &amp; Access:</strong> You may request confirmation of what data is processed. As our tools execute client-side, your files and inputs are never stored on our servers.</li>
            <li><strong>Do Not Sell My Personal Information:</strong> We do not sell, rent, or monetize your personal files, calculations, or identity.</li>
            <li><strong>Right to Erasure:</strong> You can purge all interface history and cached preferences at any time by clearing your browser cache.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">5. External Diagnostic Queries (DNS &amp; HTTP Checks)</h2>
          <p>
            Certain diagnostic network tools (such as DNS Lookup and HTTP Header Inspector) require querying external servers to resolve hostnames. These requests are routed through secure, rate-limited APIs with strict Server-Side Request Forgery (SSRF) filters. No personal identification information is logged.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">6. Contact Inquiries</h2>
          <p>
            If you submit our contact form or have questions regarding this privacy policy or our data practices, reach us directly at <a href="mailto:support@ttech.bond" className="text-primary hover:underline font-medium">support@ttech.bond</a>. We never share or sell contact information.
          </p>
        </section>
      </div>
    </div>
  </>
)
}

