import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/tools/categories'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import {
  Layers,
  ShieldCheck,
  Zap,
  Cpu,
  Lock,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  BookOpen
} from 'lucide-react'

export const metadata: Metadata = {
  title: '15 Tool Categories (433+ Free Online Tools) | TTech',
  description: 'Browse 15 categories of 433 free online tools: calculators, date & time, PDF, image, and developer utilities running 100% private in your browser.',
  alternates: {
    canonical: 'https://www.ttech.bond/categories'
  },
  openGraph: {
    title: '15 Tool Categories (433+ Free Online Tools) | TTech',
    description: 'Explore 15 categories of 433 free online tools for calculations, conversions, and document processing.',
    url: 'https://www.ttech.bond/categories',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: '15 Tool Categories (433+ Free Online Tools) | TTech',
    description: 'Explore 15 categories of 433 free online tools.'
  }
}

export default function CategoriesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': '15 Tool Categories - TTech',
    'description': 'Directory of 15 tool categories encompassing 433 free online tools.',
    'url': 'https://www.ttech.bond/categories'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Categories' }]} />

      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-surface-2 border border-border text-foreground text-xs font-mono">
          <Layers className="w-3.5 h-3.5 text-lime" />
          <span>15 specialized suites</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
          Browse tools by category
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Explore our structured directory of over 433 client-side web utilities. Each category provides purpose-built engines designed for zero server latency and complete browser privacy.
        </p>
      </div>

      {/* Categories Grid */}
      <h2 className="sr-only">15 Categorized tool suites</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>

      {/* Section 1: In-depth Category Ecosystem Overview */}
      <section className="pt-8 border-t border-border space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
            Comprehensive utility directory architecture
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
            Rather than installing disparate desktop software or paying for SaaS subscriptions, TTech aggregates 433 specialized tools across fifteen distinct domains.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
            <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
              <Zap className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Financial &amp; math engines</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Compound interest calculators, loan amortization trackers, salary paychecks, retirement estimators, and scientific math tools running locally without transmitting numbers over the network.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
            <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Document &amp; PDF processing</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Merge, extract, compress, encrypt, watermark, and convert documents locally in your browser memory using WebAssembly and HTML5 Canvas.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-2.5">
            <div className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Developer &amp; security tools</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Base64 decoders, JWT parsers, regex testers, hash generators (SHA-256, MD5), SQL formatters, and network subnet calculators with zero telemetry.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Why Client-Side Execution Sets TTech Apart */}
      <section className="p-6 sm:p-8 rounded-xl bg-surface-1 border border-border space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-lime">
            <ShieldCheck className="w-4 h-4" />
            <span>Zero-knowledge architecture</span>
          </div>
          <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
            Why client-side execution matters for everyday productivity
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Traditional online utilities upload your text, files, images, and numbers to remote servers. TTech replaces the remote server dependency with high-performance browser execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-foreground font-medium text-sm">
              <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
              <span>Absolute data confidentiality</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              When you format a document, calculate taxes, or hash a password, data stays in your browser isolated sandbox. We never store, log, or inspect your inputs.
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-foreground font-medium text-sm">
              <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
              <span>Sub-millisecond processing speed</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Eliminating round-trip network latency means your calculations update on every keystroke and render instantaneously.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Frequently Asked Questions */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">Category FAQs</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Frequently asked questions regarding our categorized tool directory and formula verifications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-1.5">
            <h3 className="text-sm font-medium text-foreground">How are tools organized into categories?</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Tools are grouped by operational purpose rather than technology, making it effortless to discover complementary tools for complex tasks.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-surface-1 border border-border space-y-1.5">
            <h3 className="text-sm font-medium text-foreground">Can I use these category tools while offline?</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Yes. Once a category page and tool engine load in your web browser, all client-side computational logic remains cached in your browser memory.
            </p>
          </div>
        </div>
      </section>

      {/* Directory Call to Action */}
      <section className="p-6 sm:p-8 rounded-xl bg-surface-1 border border-border flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-base sm:text-lg font-semibold text-foreground">Looking for an alphabetical or filterable list?</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Explore our master tools directory with live search, keyword filters, and popularity sorting.
          </p>
        </div>
        <Link
          href="/tools"
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity flex items-center gap-2 shrink-0"
        >
          <span>View all 433 tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  )
}
