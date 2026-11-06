import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'About TTech - Free Online Tools for Everyday Tasks',
  description: 'Learn about TTech, a fast online toolkit helping you complete everyday calculations, file conversions, and developer tasks safely in your browser.',
  alternates: {
    canonical: 'https://www.ttech.bond/about'
  }
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'About' }]} />

      <div className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
          About TTech
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          433 free tools for calculations, conversions, and file editing. Built to run inside your browser without accounts, ads, or server uploads.
        </p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-semibold text-foreground">Why we built TTech</h2>
          <p>
            Most online tools force you through ad popups, subscription paywalls, or mandatory account creation just to calculate a loan or format a JSON file. Even worse, many services upload your confidential documents, photos, and passwords to third-party servers.
          </p>
          <p>
            TTech runs calculations, encryption routines, and file operations directly inside your browser using modern Web APIs. Your confidential data never leaves your machine.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-semibold text-foreground">Core standards we follow</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-xl border border-border bg-surface-1 space-y-1.5">
              <div className="flex items-center gap-2 font-medium text-foreground text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>100% free forever</span>
              </div>
              <p className="text-xs text-muted-foreground">
                No subscription tiers, daily quotas, watermarks, or credit card requirements.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border bg-surface-1 space-y-1.5">
              <div className="flex items-center gap-2 font-medium text-foreground text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Client-side privacy</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Your PDFs, images, code, and financial data process locally in your browser sandbox.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border bg-surface-1 space-y-1.5">
              <div className="flex items-center gap-2 font-medium text-foreground text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Verified calculation standards</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Standard IRS tax formulas, banking equations, and US customary measurement units.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border bg-surface-1 space-y-1.5">
              <div className="flex items-center gap-2 font-medium text-foreground text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Zero account friction</span>
              </div>
              <p className="text-xs text-muted-foreground">
                No signups, passwords, or emails required. Open any tool and get to work.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-base sm:text-lg font-semibold text-foreground">Calculation accuracy</h2>
          <p>
            We verify our algorithms against published industry standards, including RFC specifications for developer utilities, official financial formulas for amortization and interest, and standard mathematical constants.
          </p>
        </section>
      </div>

      <div className="p-6 rounded-xl bg-surface-1 border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-medium text-base text-foreground">Need a tool that is not here yet?</h3>
          <p className="text-xs text-muted-foreground mt-0.5">We build new utilities regularly based on user requests.</p>
        </div>
        <Button asChild size="sm">
          <Link href="/contact">
            <span>Send tool request</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
