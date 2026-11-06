import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import { AllToolsView } from '@/components/tools/AllToolsView'
import {
  Wrench,
  ShieldCheck,
  Zap,
  Cpu,
  Layers,
  Lock,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  BookOpen,
  Calculator,
  FileCode,
  Image as ImageIcon
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'All 433 Free Online Tools (Calculators & PDF) | TTech',
  description: 'Explore 433 free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.',
  keywords: [
    'all online tools',
    'free online tools',
    'free calculators',
    'pdf tools online',
    'file converters',
    'developer tools',
    'ttech tools list'
  ],
  alternates: {
    canonical: 'https://www.ttech.bond/tools'
  },
  openGraph: {
    title: 'All 433 Free Online Tools (Calculators & PDF) | TTech',
    description: 'Explore 433 free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.',
    url: 'https://www.ttech.bond/tools',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All 433 Free Online Tools | TTech',
    description: 'Explore 433 free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.'
  }
}

export default function AllToolsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': 'All 433 Free Online Tools - TTech',
    'description': 'Explore 433 free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.',
    'url': 'https://www.ttech.bond/tools'
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AllToolsView />

      {/* Comprehensive Server-Rendered Directory Guide & Knowledge Base */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14 border-t border-border">
        {/* Section 1: Overview & Mission */}
        <section className="space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-surface-2 border border-border text-foreground text-xs font-mono">
            <BookOpen className="w-3.5 h-3.5 text-lime" />
            <span>Master directory reference</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
            Directory of 433 free client-side web utilities
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
            TTech is an open-access utility repository designed to replace fragmented desktop software and ad-heavy web apps. Every tool in this directory executes locally inside your web browser via modern Web APIs, ensuring computations run fast with zero network data transfers.
          </p>
        </section>

        {/* Section 2: Core Domain Suites Breakdown */}
        <section className="space-y-6">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Specialized tool suites across 15 functional categories
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Structured across fifteen operational disciplines for developers, finance, students, and everyday productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
                <Calculator className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-medium text-foreground">Financial &amp; math engines</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Analyze financial investments with precision. Includes mortgage payment calculators, compound interest modeling, debt payoff planners, retirement timeline projections, and sales tax calculators with real-time dynamic re-computation.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
                <FileCode className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-medium text-foreground">PDF &amp; document management</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Manipulate PDF contracts, forms, and reports with zero server risk. Merge multiple PDFs, extract or delete page ranges, compress file sizes, and convert documents locally in browser memory.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-medium text-foreground">Developer &amp; code utilities</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Streamline development workflows with zero-latency data utilities. Format and validate JSON, encode or decode Base64 and URL strings, inspect JWT tokens, test regex, and generate v4 UUIDs.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
                <ImageIcon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-medium text-foreground">Image &amp; media processing</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Optimize visual assets for the web. Compress JPEG, PNG, and WebP images with quality controls, crop or resize dimensions, extract HEX/RGB color palettes, and batch convert graphics in local memory.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
                <Lock className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-medium text-foreground">Security &amp; network auditing</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Audit network infrastructure and verify digital hygiene. Perform DNS record lookups, IP address analysis, WHOIS domain expiration checks, SSL certificate validations, and cryptographic hash computations.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-medium text-foreground">Unit converters &amp; daily tools</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Convert metric and imperial units across length, weight, area, volume, and temperature. Calculate business days between dates, time zone offsets, word counts, and character frequencies.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Technical Architecture & Security Comparison */}
        <section className="p-6 sm:p-8 rounded-xl bg-surface-1 border border-border space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-lime">
              <ShieldCheck className="w-4 h-4" />
              <span>Client-side security standard</span>
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Why in-browser execution eliminates cloud security risks
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Traditional web utilities rely on remote backend infrastructure. With TTech, files and data process locally in your browser sandbox without ever touching a remote server.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-foreground font-medium text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Zero server uploads and zero data retention</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All file parsing and transformations occur in your browser local memory sandbox. No database records your entries, and no cloud server holds temporary copies.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-foreground font-medium text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Instant local computation</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Calculations and transformations execute at native CPU and GPU speeds without waiting in remote job queues or dealing with file upload timeouts.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Master Directory FAQs */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Directory frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Helpful details on finding tools, verifying calculations, and offline performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-1.5">
              <h3 className="text-sm font-medium text-foreground">How do I find a specific tool quickly?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Use the live search filter at the top of this directory, or press <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-surface-2 border border-border rounded text-muted-foreground">Ctrl K</kbd> anywhere on the site to open the global search modal.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-1.5">
              <h3 className="text-sm font-medium text-foreground">Are all 433 tools permanently free?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes. Every tool in this index is 100% free with unlimited calculations and downloads. There are no credit caps, paywalls, or feature tiers.
              </p>
            </div>
          </div>
        </section>

        {/* Directory Categorical Index Navigation */}
        <section className="p-6 sm:p-8 rounded-xl bg-surface-1 border border-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-base sm:text-lg font-semibold text-foreground">Browse by operational category</h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Explore our structured category hubs to view tools organized by specialized domain.
            </p>
          </div>
          <Link
            href="/categories"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs sm:text-sm hover:opacity-90 transition-colors flex items-center gap-2 shrink-0"
          >
            <span>Explore 15 categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </>
  )
}
