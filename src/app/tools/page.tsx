import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import { AllToolsView } from '@/components/tools/AllToolsView'
import { getTotalToolCount } from '@/lib/tools/registry'

const TOTAL_TOOLS = getTotalToolCount()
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
  title: `All ${TOTAL_TOOLS} Free Online Tools (Calculators & PDF) | TTech`,
  description: `Explore ${TOTAL_TOOLS} free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.`,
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
    title: `All ${TOTAL_TOOLS} Free Online Tools (Calculators & PDF) | TTech`,
    description: `Explore ${TOTAL_TOOLS} free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.`,
    url: 'https://www.ttech.bond/tools',
    siteName: 'TTech',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `All ${TOTAL_TOOLS} Free Online Tools - TTech`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `All ${TOTAL_TOOLS} Free Online Tools | TTech`,
    description: `Explore ${TOTAL_TOOLS} free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.`,
    images: ['/opengraph-image']
  }
}

export default function AllToolsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        'name': `All ${TOTAL_TOOLS} Free Online Tools - TTech`,
        'description': `Explore ${TOTAL_TOOLS} free online tools: calculators, document converters, PDF utilities, and developer tools with 100% in-browser privacy.`,
        'url': 'https://www.ttech.bond/tools'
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
            'name': 'Tools Directory',
            'item': 'https://www.ttech.bond/tools'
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
      <AllToolsView />

      {/* Collapsible Server-Rendered Directory Guide & Knowledge Base */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <details className="group rounded-2xl border border-border bg-surface-1 p-6 sm:p-8">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base sm:text-lg font-semibold text-foreground">
            <span className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-primary shrink-0" />
              <span>Directory Architecture, Client-Side Security &amp; FAQ Reference</span>
            </span>
            <span className="text-xs font-mono text-muted-foreground group-open:hidden">Expand guide</span>
            <span className="text-xs font-mono text-primary hidden group-open:inline">Collapse</span>
          </summary>

          <div className="pt-8 mt-6 space-y-12 border-t border-border">
            {/* Section 1: Overview & Mission */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Comprehensive Directory of {TOTAL_TOOLS} Free Client-Side Web Utilities
              </h2>
              <p className="text-sm sm:text-base text-prose-foreground max-w-4xl leading-relaxed">
                TTech is an open-access utility repository designed to replace fragmented desktop software, ad-heavy web apps, and subscription utilities. Every tool in this directory executes locally inside your browser sandbox using WebAssembly, the Web Crypto API, HTML5 Canvas, and deterministic TypeScript engines without transmitting files across the network.
              </p>
            </section>

        {/* Section 2: Core Domain Suites Breakdown */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Specialized Tool Suites Across 15 Functional Categories
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
              Our {TOTAL_TOOLS} tools are logically structured across fifteen operational disciplines to support developers, accountants, students, marketers, and businesses in everyday tasks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Financial &amp; Math Engines</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Analyze financial investments with precision. Includes mortgage payment calculators, compound interest modeling, debt avalanche and snowball payoff planners, retirement timeline projections, sales tax calculators, and hourly-to-salary equivalency calculators. Every calculation adheres to standard economic formulas with real-time dynamic re-computation.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
                <FileCode className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">PDF &amp; Document Management</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Manipulate PDF contracts, research papers, and forms with zero server risk. Merge multiple PDFs, extract or delete specific page ranges, compress file sizes, add digital watermarks, rotate orientations, and convert documents between Word, PowerPoint, Excel, and PDF formats entirely in local memory.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Developer &amp; Code Utilities</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Streamline development workflows with zero-latency data utilities. Format and validate JSON, encode or decode Base64 and URL strings, inspect JWT authentication tokens, test regular expressions, minify SQL queries, generate v4 UUIDs, and convert data structures between TypeScript, Zod, and JSON schemas.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
                <ImageIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Image &amp; Media Processing</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Optimize visual assets for the web. Compress JPEG, PNG, WebP, and AVIF images with granular quality controls, crop or resize dimensions to exact social media proportions, generate SVG color palettes, extract image color codes (HEX, RGB, HSL), and batch convert legacy graphics into modern lightweight formats.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Security &amp; Network Auditing</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Audit network infrastructure and verify digital hygiene. Perform DNS record lookups, IP address geolocation analysis, WHOIS domain expiration checks, SSL certificate validity verifications, password entropy evaluations, and cryptographic hash computations (SHA-256, SHA-512, MD5) with zero telemetry.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Unit Converters &amp; Daily Tools</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Convert metric and imperial units across length, weight, area, volume, temperature, pressure, digital storage (Bytes to Terabytes), and energy. Calculate working business days between dates, time zone offsets, word counts, character frequencies, and random number distributions.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Technical Architecture & Security Comparison */}
        <section className="p-8 sm:p-10 rounded-2xl bg-[#0a0a0a] border border-border/80 space-y-6 shadow-sm">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-lime">
              <ShieldCheck className="w-4 h-4" />
              <span>Client-Side Security Standard</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Why In-Browser Execution Eliminates Cloud Security Risks
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Traditional web utilities rely on remote backend infrastructure. When you use conventional online file converters or calculators, your sensitive documents, personal financial budgets, and proprietary code snippets must traverse the public internet to an unknown cloud server.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Zero Server Uploads &amp; Zero Storage</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                TTech operates on an isolated client architecture. All file parsing, string manipulation, and calculations occur in your browser’s local sandbox. No database records your entries, and no cloud server holds temporary copies of your files.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Instant Offline Capability</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Because tools do not depend on continuous API communication, once loaded, our calculation and transformation modules continue functioning even during network interruptions or when working in air-gapped environments.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Elimination of Network Bandwidth Limits</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Processing high-resolution images or large spreadsheets locally removes upload throttling. Conversions occur at native CPU and GPU speeds, delivering finished outputs in milliseconds rather than waiting on remote queue times.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                <span>Adherence to Strict Compliance Mandates</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Legal teams, medical practitioners, and enterprise developers can utilize TTech knowing that client data never crosses external third-party jurisdiction boundaries, complying with GDPR, HIPAA, and internal enterprise data governance standards.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Master Directory FAQs */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
              <HelpCircle className="w-4 h-4 text-lime" />
              <h2 className="text-2xl font-bold tracking-tight">Directory Frequently Asked Questions</h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
              Learn more about tool navigation, formula verifications, and browser compatibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">How do I find a specific tool quickly?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Use the live search filter at the top of this directory to match tools by title, keyword, or purpose. You can also press <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-surface-1 border border-border rounded text-muted-foreground">Ctrl+K</kbd> anywhere on TTech to invoke the global command palette.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">Are all {TOTAL_TOOLS} tools permanently free?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Yes. Every tool in our index is 100% free with unlimited calculations and downloads. We do not impose credit caps, paywalls, or feature tier restrictions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">How are calculation results verified?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                All algorithms are cross-validated during development against standardized reference benchmarks, regulatory tax guidelines, and established mathematical libraries to ensure IEEE floating-point correctness.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">Can I bookmark individual tool pages?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Yes. Every tool has its own dedicated canonical URL (e.g., <code className="text-xs font-mono text-lime">https://www.ttech.bond/tools/mortgage-calculator</code>) that you can bookmark, share with teammates, or embed in documentation.
              </p>
            </div>
          </div>
        </section>

        {/* Directory Categorical Index Navigation */}
        <section className="p-8 rounded-2xl bg-surface-2/70 border border-border flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-lg font-bold text-foreground">Prefer Browsing by Topic Area?</h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Explore our structured category hubs to view tools organized by specialized domain.
            </p>
          </div>
          <Link
            href="/categories"
            className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs sm:text-sm hover:opacity-90 transition-all flex items-center gap-2 shrink-0 shadow-xs"
          >
            <span>Explore 15 Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
          </div>
        </details>
      </div>
    </>
  )
}
