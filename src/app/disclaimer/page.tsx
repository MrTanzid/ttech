import React from 'react'
import { Metadata } from 'next'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Legal Disclaimer & Calculation Accuracy Policy | TTech',
  description: 'Important financial, medical, and legal calculation disclaimers for TTech online tools and calculators.',
  alternates: {
    canonical: 'https://www.ttech.bond/disclaimer'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'Legal Disclaimer & Calculation Accuracy Policy | TTech',
    description: 'Important calculation disclaimers for TTech users regarding financial, health, and construction estimates.',
    url: 'https://www.ttech.bond/disclaimer',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Legal Disclaimer & Calculation Accuracy Policy | TTech',
    description: 'TTech calculation and accuracy disclaimers.'
  }
}

export default function DisclaimerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        'name': 'Disclaimer - TTech',
        'url': 'https://www.ttech.bond/disclaimer',
        'description': 'Important financial, medical, and legal calculation disclaimers for TTech online tools and calculators.'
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
            'name': 'Disclaimer',
            'item': 'https://www.ttech.bond/disclaimer'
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
        <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Disclaimer
          </h1>
          <p className="text-xs text-muted-foreground font-mono">Last updated: October 2026</p>
        </div>

        <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex items-start gap-3.5 text-sm text-foreground">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <strong className="block font-semibold mb-0.5 text-foreground">General Informational Purposes Only:</strong>
            <span className="text-xs sm:text-sm text-muted-foreground">
              The calculators and tools provided on TTech are designed for informational and estimation purposes only. They do not constitute certified professional financial, tax, legal, architectural, or medical advice.
            </span>
          </div>
        </div>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">1. Financial &amp; Tax Calculators</h2>
            <p>
              Calculators including Mortgage Calculator, Loan Calculator, Sales Tax, Payroll, and Investment ROI rely on mathematical formulas and simplified assumptions. Actual interest rates, closing costs, municipal tax codes, and loan terms will vary based on your lender, state jurisdiction, and personal credit profile. Always consult a licensed Certified Public Accountant (CPA) or mortgage broker before making major financial commitments.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">2. Health &amp; Fitness Calculators</h2>
            <p>
              Calculators such as BMI, BMR, TDEE, Body Fat, and Calorie requirements are based on broad epidemiological formulas (e.g. Harris-Benedict, Mifflin-St Jeor). They do not substitute for personalized medical diagnosis, dietary evaluation, or clinical advice from a physician.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">3. Construction &amp; Home Improvement Estimates</h2>
            <p>
              Calculators for Concrete, Paint, Flooring, Mulch, and Soil provide theoretical estimates. Actual on-site material requirements may differ due to surface irregularities, compaction, waste margins, and structural requirements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">4. Inquiries &amp; Support</h2>
            <p>
              If you have questions regarding the calculation assumptions or formulas used in any tool, contact our engineering team at <a href="mailto:support@ttech.bond" className="text-primary hover:underline font-medium">support@ttech.bond</a>.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
