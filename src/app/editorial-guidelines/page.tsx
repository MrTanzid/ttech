import React from 'react'
import { Metadata } from 'next'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { BookOpenCheck, CheckCircle2, Scale, RefreshCw, HelpCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Editorial Standards & Calculation Methodology - TTech',
  description: 'Learn how TTech verifies mathematical formulas, adheres to NIST standards, verifies unit conversion ratios, and maintains computational accuracy.',
  alternates: {
    canonical: 'https://www.ttech.bond/editorial-guidelines'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'Editorial & Calculation Guidelines | TTech',
    description: 'Detailed methodology on how TTech ensures accurate mathematical, financial, and engineering computations across 400+ online tools.',
    url: 'https://www.ttech.bond/editorial-guidelines',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Editorial & Calculation Guidelines | TTech',
    description: 'Our methodology for calculation accuracy, NIST standards, and formula verification.'
  }
}

export default function EditorialGuidelinesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        'name': 'Editorial Standards & Calculation Methodology - TTech',
        'url': 'https://www.ttech.bond/editorial-guidelines',
        'description': 'Learn how TTech verifies mathematical formulas, adheres to NIST standards, verifies unit conversion ratios, and maintains computational accuracy.'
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
            'name': 'Editorial Guidelines',
            'item': 'https://www.ttech.bond/editorial-guidelines'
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <Breadcrumbs items={[{ label: 'Editorial Guidelines' }]} />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-secondary text-foreground text-xs font-mono font-medium border border-border">
            <BookOpenCheck className="w-3.5 h-3.5 text-lime" />
            <span>Mathematical Rigor &amp; Editorial Integrity</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Editorial &amp; Calculation Methodology
          </h1>
          <p className="text-xs text-muted-foreground font-mono">Standards Revision: 2026.2</p>
        </div>

        <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex items-start gap-3.5 text-sm text-foreground">
          <CheckCircle2 className="w-5 h-5 text-lime shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block font-semibold text-foreground">Commitment to Computational Accuracy</strong>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Every calculator, converter, and generator on TTech is authored, machine-tested, and audited against authoritative standards, including the National Institute of Standards and Technology (NIST), IETF RFCs, and recognized financial mathematics literature.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">1. Unit Conversion Reference Standards</h2>
            <p>
              Unit conversion ratios implemented on TTech adhere strictly to definitions published by NIST (NIST Special Publication 811) and the International System of Units (SI).
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>Length measurements use exact international foot definitions (1 ft = 0.3048 m exactly).</li>
              <li>Mass conversions reflect standard avoirdupois definitions (1 lb = 0.45359237 kg exactly).</li>
              <li>Temperature scales implement exact algebraic definitions (&deg;F = &deg;C &times; 9/5 + 32).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">2. Financial Formula Implementations</h2>
            <p>
              Loan amortization, compound interest, and investment projections utilize standard actuarial equations:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>Monthly mortgage and loan payments implement standard annuity formulas (<code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">M = P[r(1+r)^n] / [(1+r)^n - 1]</code>).</li>
              <li>Compound interest equations support standard compounding cycles (daily, monthly, quarterly, annual, continuous).</li>
              <li>Disclosures clearly differentiate between nominal APR and effective APY.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">3. Floating-Point Precision &amp; Rounding Precautions</h2>
            <p>
              Standard computer arithmetic (IEEE 754 floating-point) can produce microscopic rounding artifacts (e.g., <code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">0.1 + 0.2 = 0.30000000000000004</code>). TTech tools apply precision scaling, integer arithmetic offsets, and bounded rounding algorithms to prevent display discrepancies in currency and scientific computations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">4. Human Editorial Oversight &amp; Machine Audits</h2>
            <p>
              All guides, documentation, and explanatory content are authored by technical writers and quantitative developers without automated filler or hallucinated facts. We maintain continuous automated test suites to verify that calculations match expected reference vectors.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">5. Error Reporting &amp; Correction Policy</h2>
            <p>
              If you identify a calculation inaccuracy, typographical error, or discrepancy in any of our tools, we encourage immediate notification. Submit reports directly to <a href="mailto:support@ttech.bond?subject=Formula%20Correction" className="text-primary hover:underline font-medium">support@ttech.bond</a>. Our engineering team reviews and patches verified mathematical defects within 48 business hours.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}

