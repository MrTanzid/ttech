import React from 'react'
import { Metadata } from 'next'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Terms of Service & Platform User Agreement | TTech',
  description: 'Review the terms and conditions governing the use of TTech online utilities, software calculators, and developer tools.',
  alternates: {
    canonical: 'https://www.ttech.bond/terms'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'Terms of Service & Platform User Agreement | TTech',
    description: 'Review the terms and conditions governing the use of TTech online utilities and tools.',
    url: 'https://www.ttech.bond/terms',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service & Platform User Agreement | TTech',
    description: 'TTech terms and user agreement.'
  }
}

export default function TermsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        'name': 'Terms of Service - TTech',
        'url': 'https://www.ttech.bond/terms',
        'description': 'Review the terms and conditions governing the use of TTech online utilities, software calculators, and developer tools.'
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
            'name': 'Terms of Service',
            'item': 'https://www.ttech.bond/terms'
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
        <Breadcrumbs items={[{ label: 'Terms of Service' }]} />

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-muted-foreground font-mono">Effective Date: October 2026</p>
        </div>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">1. Acceptance of Terms</h2>
            <p>
              By accessing or using TTech, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please discontinue use of the website immediately.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">2. Permitted Use</h2>
            <p>
              TTech provides tools for personal, educational, commercial, and professional use. You agree not to use the services for any unlawful purpose, to transmit malware, or to attempt unauthorized penetration testing against our systems.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">3. Intellectual Property</h2>
            <p>
              All original branding, interface designs, code components, and compilation of tools are the property of TTech. Content and files processed or created by you using our tools remain your exclusive property.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">4. Disclaimer of Warranties</h2>
            <p>
              The website and all utilities are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, either express or implied. TTech does not guarantee that computations will always be error-free or uninterrupted.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">5. Limitation of Liability</h2>
            <p>
              Under no circumstances shall TTech, its developers, or affiliates be liable for any direct, indirect, incidental, consequential, or punitive damages arising from the use or inability to use our tools, calculations, or conversion outputs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">6. Contact Information</h2>
            <p>
              If you have questions or inquiries regarding these Terms of Service, please reach out to our team at <a href="mailto:support@ttech.bond" className="text-primary hover:underline font-medium">support@ttech.bond</a>.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
