import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/tools/categories'
import { getTotalToolCount } from '@/lib/tools/registry'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'

const TOTAL_TOOLS = getTotalToolCount()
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
  title: `${CATEGORIES.length} Tool Categories (${TOTAL_TOOLS}+ Free Online Tools) | TTech`,
  description: `Browse ${CATEGORIES.length} categories of ${TOTAL_TOOLS} free online tools: calculators, date & time, PDF, image, and developer utilities running 100% private in your browser.`,
  alternates: {
    canonical: 'https://www.ttech.bond/categories'
  },
  openGraph: {
    title: `${CATEGORIES.length} Tool Categories (${TOTAL_TOOLS}+ Free Online Tools) | TTech`,
    description: `Explore ${CATEGORIES.length} categories of ${TOTAL_TOOLS} free online tools for calculations, conversions, and document processing.`,
    url: 'https://www.ttech.bond/categories',
    siteName: 'TTech',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${CATEGORIES.length} Tool Categories - TTech`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CATEGORIES.length} Tool Categories (${TOTAL_TOOLS}+ Free Online Tools) | TTech`,
    description: `Explore ${CATEGORIES.length} categories of ${TOTAL_TOOLS} free online tools.`,
    images: ['/opengraph-image']
  }
}

export default function CategoriesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        'name': `${CATEGORIES.length} Tool Categories - TTech`,
        'description': `Directory of ${CATEGORIES.length} tool categories encompassing ${TOTAL_TOOLS} free online tools.`,
        'url': 'https://www.ttech.bond/categories'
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
            'name': 'Categories',
            'item': 'https://www.ttech.bond/categories'
          }
        ]
      }
    ]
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
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
          Browse Tools by Category ({CATEGORIES.length} Suites)
        </h1>
        <p className="text-base text-prose-foreground max-w-3xl leading-relaxed">
          Explore our structured directory of {TOTAL_TOOLS} client-side web utilities. Each category provides purpose-built engines designed for zero server latency, complete cryptographic privacy, and instant computational output.
        </p>
      </div>

      {/* Categories Grid */}
      <h2 className="sr-only">15 Categorized Tool Suites</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>

      {/* Section 1: In-depth Category Ecosystem Overview */}
      <section className="pt-8 border-t border-border space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Comprehensive Utility Directory Architecture
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-4xl leading-relaxed">
            Every digital task requires dedicated precision. Rather than cluttering your workspace with disparate desktop applications or subscribing to fragmented SaaS products, TTech aggregates hundreds of specialized tools across fifteen distinct domains. Whether you are balancing an amortization schedule, converting proprietary file formats, or debugging JSON schemas, our categorical organization ensures immediate workflow efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-foreground">Financial &amp; Mathematical Engines</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our calculation suite features compound interest calculators, loan amortization trackers, salary paychecks, retirement estimators, and scientific math tools. Built on floating-point precision formulas verified against banking standards, all computations run locally in memory without transmitting your financial numbers over the network.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-foreground">Document &amp; PDF Processing</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Managing confidential PDF contracts, financial statements, and slide decks demands strict privacy. Our PDF engines handle merging, page extraction, password encryption, watermarking, and format transformations entirely inside your client browser using WebAssembly and pure JavaScript pipelines.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/60 border border-border/80 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-surface-1 border border-border flex items-center justify-center text-lime">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-foreground">Developer &amp; Security Tools</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Engineered for software developers, sysadmins, and cybersecurity researchers. Access instant Base64 decoders, JWT parsers, regex testers, hash generators (SHA-256, MD5), SQL formatters, and network subnet calculators without risking exposure of secrets or API tokens.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Why Client-Side Execution Sets TTech Apart */}
      <section className="p-8 sm:p-10 rounded-2xl bg-[#0a0a0a] border border-border/80 space-y-6 shadow-sm">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-lime">
            <ShieldCheck className="w-4 h-4" />
            <span>Zero-Knowledge Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Why Client-Side Execution Matters for Everyday Productivity
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Traditional online utilities require uploading your text, files, images, and numbers to remote servers. This introduces bandwidth bottlenecks, server latency, and substantial privacy risks. TTech replaces the remote server dependency with high-performance browser execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
              <span>Absolute Data Confidentiality</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              When you format a document, calculate taxes, or hash a password on TTech, the data stays in your browser’s isolated sandbox. We never store, log, or inspect your inputs, ensuring compliance with strict data protection guidelines including GDPR and HIPAA confidentiality workflows.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
              <span>Sub-Millisecond Processing Speed</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Eliminating round-trip network hops means your results render instantaneously. Sliders recalculate in real-time, text formatters update on every keystroke, and image filters preview immediately using your device’s native hardware acceleration.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
              <span>No Software Downloads or Extensions</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Forget downloading heavyweight desktop software or installing untrusted browser plugins that request broad permissions. Every tool on TTech operates natively in modern standards-compliant web browsers across macOS, Windows, Linux, iOS, and Android.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
              <span>Zero Subscription Paywalls</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              All {TOTAL_TOOLS} tools across every category are 100% free with unlimited usage. There are no credit limits, no watermarks forced onto your documents, and no forced account registrations required to export your completed work.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Frequently Asked Questions */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-foreground font-semibold text-base">
            <HelpCircle className="w-4 h-4 text-lime" />
            <h2 className="text-2xl font-bold tracking-tight">Category FAQs</h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Frequently asked questions regarding our categorized tool directory, browser compatibility, and formula verifications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">How are tools organized into categories?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Tools are grouped by operational purpose rather than technology. For example, all financial, interest, and mortgage tools reside under Calculators, while document manipulations are indexed under PDF &amp; Documents. This makes it effortless to discover complementary tools for complex tasks.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">How frequently are formulas and converters updated?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our engineering team regularly audits mathematical formulas against reference implementations, updates tax bracket parameters annually, and expands file codec support to match emerging standards like WebP, AVIF, and modernized PDF specifications.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Can I use these category tools while offline?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Yes. Once a category page and tool engine load in your web browser, all client-side computational logic, JavaScript bundles, and web worker pipelines remain cached in your browser memory, enabling uninterrupted offline execution.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-2/40 border border-border/80 space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Can I request a new category or tool?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Absolutely. We welcome suggestions from our community of developers, students, and professionals. If you need a utility that is not currently covered in our fifteen categories, submit a request via our contact page and our engineering team will evaluate it for inclusion.
            </p>
          </div>
        </div>
      </section>

      {/* Directory Call to Action */}
      <section className="p-8 rounded-2xl bg-surface-2/70 border border-border flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-lg font-bold text-foreground">Looking for an Alphabetical or Filterable List?</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Explore our master tools directory with live search, keyword filters, and popularity sorting.
          </p>
        </div>
        <Link
          href="/tools"
          className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs sm:text-sm hover:opacity-90 transition-all flex items-center gap-2 shrink-0 shadow-xs"
        >
          <span>View All {TOTAL_TOOLS} Tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  )
}
