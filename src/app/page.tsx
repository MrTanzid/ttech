import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, ChevronDown, Shield, Zap, Terminal, CheckCircle2,
  Lock, HelpCircle, BookOpen, Clock, ArrowUpRight
} from 'lucide-react'
import { CATEGORIES } from '@/lib/tools/categories'
import { getPopularTools, getFeaturedTools, getTotalToolCount } from '@/lib/tools/registry'
import { getAllPosts } from '@/lib/blog/posts'
import { ToolCard } from '@/components/tools/ToolCard'
import { CategoryCard } from '@/components/tools/CategoryCard'
import RecentToolsSection from '@/components/tools/RecentToolsTracker'
import { HeroCommandLauncher } from '@/components/search/HeroCommandLauncher'
import { Button } from '@/components/ui/Button'

const TOTAL_TOOLS = getTotalToolCount()
const TOTAL_POSTS = getAllPosts().length

export const metadata: Metadata = {
  title: `TTech: ${TOTAL_TOOLS} Free Online Tools (Calculators, Converters & PDF)`,
  description: `Calculate, convert, and format with ${TOTAL_TOOLS} free online tools. Fast, private utilities for developers, finance, AI privacy, and documents running 100% locally in your browser.`,
  keywords: [
    'free online tools',
    'online calculators',
    'free pdf tools',
    'unit converter online',
    'developer tools',
    'synthid remover',
    'ai watermark remover',
    'client-side utilities',
    'ttech tools'
  ],
  alternates: {
    canonical: 'https://www.ttech.bond'
  },
  openGraph: {
    title: `TTech: ${TOTAL_TOOLS} Free Online Tools (Calculators, Converters & PDF)`,
    description: `${TOTAL_TOOLS} fast, private online tools for calculations, conversions, AI privacy, and document processing. 100% free, browser-based, and zero server data transfers.`,
    url: 'https://www.ttech.bond',
    siteName: 'TTech',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'TTech - Free Online Tools for Everyday Tasks'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `TTech: ${TOTAL_TOOLS} Free Online Tools`,
    description: 'Free, fast online tools for calculations, conversions, AI privacy, and document processing with 100% privacy.',
    images: ['/opengraph-image']
  }
}

export default function HomePage() {
  const popularTools = getPopularTools(8)
  const featuredTools = getFeaturedTools().slice(0, 6)
  const featuredPosts = getAllPosts().slice(0, 3)

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.ttech.bond/#website',
        'name': 'TTech',
        'url': 'https://www.ttech.bond',
        'description': `${TOTAL_TOOLS} free client-side online tools for calculations, conversions, AI privacy, and document processing.`,
        'inLanguage': 'en-US',
        'potentialAction': {
          '@type': 'SearchAction',
          'target': 'https://www.ttech.bond/tools?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.ttech.bond/#organization',
        'name': 'TTech',
        'url': 'https://www.ttech.bond',
        'logo': {
          '@type': 'ImageObject',
          '@id': 'https://www.ttech.bond/#logo',
          'url': 'https://www.ttech.bond/logo.png',
          'contentUrl': 'https://www.ttech.bond/logo.png',
          'caption': 'TTech Logo',
          'width': 512,
          'height': 512
        },
        'image': 'https://www.ttech.bond/logo.png',
        'sameAs': [
          'https://x.com/ttech_tools',
          'https://github.com/ttech-tools'
        ],
        'contactPoint': {
          '@type': 'ContactPoint',
          'contactType': 'Customer Support',
          'url': 'https://www.ttech.bond/contact'
        }
      },
      {
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Are these tools really free or is there a paywall?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `Every tool on TTech is 100% free with no subscriptions, daily quotas, watermarks, paywalls, or credit card requirements. All ${TOTAL_TOOLS} utilities execute in-browser indefinitely.`
            }
          },
          {
            '@type': 'Question',
            'name': 'Do my files get uploaded to a server?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. File conversions, PDF edits, image resizing, and AI watermark sanitization execute entirely in your local web browser sandbox using modern Web APIs. Your confidential files never touch our servers.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do I need to create an account?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. You can open any tool and start working immediately without providing an email address, signing up, or creating a password.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Does this work on phones and tablets?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `Yes. All ${TOTAL_TOOLS} tools adapt to iOS, Android, macOS, and Windows screens with full touch support and mobile optimization.`
            }
          },
          {
            '@type': 'Question',
            'name': 'What makes TTech different from other online tool websites?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Unlike traditional tool sites that process files on remote servers, TTech runs 100% client-side via JavaScript, HTML5 Canvas, and WebCrypto. This delivers instantaneous processing with zero upload delay and absolute zero data collection privacy.'
            }
          }
        ]
      },
      {
        '@type': 'ItemList',
        'name': `${CATEGORIES.length} Free Online Tool Categories`,
        'description': `Browse ${TOTAL_TOOLS} free client-side online tools across ${CATEGORIES.length} categories.`,
        'numberOfItems': CATEGORIES.length,
        'itemListElement': CATEGORIES.map((cat, index) => ({
          '@type': 'ListItem',
          'position': index + 1,
          'name': cat.name,
          'url': `https://www.ttech.bond/category/${cat.slug}`
        }))
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* Precision Workbench Hero Section (Fills 100% of initial viewport below header) */}
      <section className="min-h-[calc(100dvh-4rem)] flex flex-col justify-between border-b border-border bg-background py-6 sm:py-10">
        <div className="hidden sm:block h-2" aria-hidden="true" />

        <div className="max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full my-auto py-4 sm:py-6 space-y-6 sm:space-y-8">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] text-foreground leading-[1.1] max-w-4xl mx-auto text-balance">
              Calculate, convert, and format without leaving your browser
            </h1>
            <p className="text-sm sm:text-lg text-prose-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
              {TOTAL_TOOLS} deterministic utilities running locally in browser memory — zero uploads, zero quotas, zero sign-up.
            </p>
          </div>

          <HeroCommandLauncher totalTools={TOTAL_TOOLS} />

          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-sm sm:max-w-none mx-auto">
              <Button asChild size="default" className="rounded-xl px-6 font-semibold w-full sm:w-auto">
                <Link href="/tools">
                  <span>Explore All {TOTAL_TOOLS} Tools</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="default" className="rounded-xl px-5 text-xs w-full sm:w-auto">
                <a href="#categories">
                  Browse {CATEGORIES.length} Categories
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground">
              <span className="flex items-center gap-1.5 text-prose-foreground">
                <Shield className="w-3.5 h-3.5 text-primary" /> Zero Server Uploads
              </span>
              <span className="flex items-center gap-1.5 text-prose-foreground">
                <Zap className="w-3.5 h-3.5 text-primary" /> Local WebCrypto &amp; Canvas
              </span>
              <span className="flex items-center gap-1.5 text-prose-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> No Account Required
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-2 pb-1">
          <a
            href="#tools-content"
            aria-label="Scroll down to browse popular tools and categories"
            className="no-min-h inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>Browse tools</span>
            <ChevronDown className="w-3.5 h-3.5 text-primary" />
          </a>
        </div>
      </section>

      {/* Main Content Sections */}
      <div id="tools-content" className="space-y-16 lg:space-y-20 pt-12 pb-20 scroll-mt-20">

      {/* Recently Used Tools (Stored locally in user browser) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RecentToolsSection />
      </div>

      {/* Popular Tools Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Popular Tools
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Top calculators, converters, and formatters opened most this week
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <span>Browse all {TOTAL_TOOLS} tools</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Browse by Category Section */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Browse by Category
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            15 focused categories. Jump straight to the task you need done.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Tools Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Featured Tools
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Handpicked tools for finance, file conversion, and developer tasks
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <span>Open tool directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* What TTech Offers / Value Propositions */}
      <section className="bg-surface-1/50 border-y border-border py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Why process your files in your browser?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Most online tools upload your files to remote servers. TTech runs locally on your computer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-border bg-surface-1 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-primary">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-base text-foreground">Your data stays on your machine</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                PDFs, images, spreadsheets, and passwords run inside your browser sandbox. We never see, transmit, or store your inputs.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-surface-1 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-primary">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-base text-foreground">Zero upload delay</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Calculations and conversions start instantly. No upload queues, no server lag, and no file size timeouts.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-surface-1 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-primary">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-base text-foreground">Standard US calculation formulas</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Financial, tax, and measurement tools follow IRS tax brackets, standard mortgage formulas, and US customary units.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Showcase: TLink URL Shortener */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface-1 p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium bg-surface-2 text-muted-foreground border border-border">
                <span>Companion Platform</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Need to shorten, customize &amp; track links? Meet <span className="text-primary">TLink</span>.
              </h2>
              <p className="text-sm sm:text-base text-prose-foreground leading-relaxed max-w-2xl">
                TLink is our fast, privacy-first URL shortener built for creators, marketers, and developers. Create custom branded links, generate vector QR codes, and track analytics without interstitial redirect screens.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> Custom Branded Slugs</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> Vector QR Codes</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> Zero Delay Redirects</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-3">
              <a
                href="https://tlink.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-[#b8ff3e] transition-colors text-sm group"
              >
                <span>Open TLink Shortener</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="text-xs text-muted-foreground font-mono">100% Free at tlink.bond</span>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Guides & Tutorials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Practical Guides and Formulas
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Exact math, document guidelines, and developer references to verify your numbers.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-xs font-medium text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
          >
            <span>Read all {TOTAL_POSTS} guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="workbench-card p-6 rounded-xl border border-border bg-surface-1 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="px-2 py-0.5 rounded-md bg-surface-2 border border-border/70 text-muted-foreground font-mono text-[11px]">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="w-3 h-3" /> {post.readingTime}
                  </span>
                </div>
                <h3 className="font-semibold text-base text-foreground leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="text-muted-foreground font-mono text-[11px]">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-medium text-muted-foreground group-hover:text-primary inline-flex items-center gap-1 transition-colors"
                >
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-muted-foreground">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Quick Answers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Common questions before you start
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Everything you need to know about pricing, privacy, and file handling.
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Are these tools really free or is there a paywall?</h3>
            <p className="text-xs sm:text-sm text-prose-foreground leading-relaxed">
              Every tool is 100% free. There are no subscriptions, daily quotas, watermarks, or credit card requirements.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Do my files get uploaded to a server?</h3>
            <p className="text-xs sm:text-sm text-prose-foreground leading-relaxed">
              No. File conversions, PDF edits, image resizing, and data formatting execute locally in your browser sandbox using modern Web APIs. Your confidential files never touch our servers.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Do I need to create an account?</h3>
            <p className="text-xs sm:text-sm text-prose-foreground leading-relaxed">
              No. You can open any tool and start working immediately without providing an email address or creating a password.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Does this work on phones and tablets?</h3>
            <p className="text-xs sm:text-sm text-prose-foreground leading-relaxed">
              Yes. All {TOTAL_TOOLS} tools adapt to iOS, Android, macOS, and Windows screens.
            </p>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-2xl border border-border bg-surface-1 text-center space-y-5">
          <div className="space-y-3 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Open any tool and start working.
            </h2>
            <p className="text-sm text-prose-foreground leading-relaxed">
              {TOTAL_TOOLS} free tools ready in your browser. No signup, no fees, no delays.
            </p>
            <div className="pt-2">
              <Button asChild size="lg" className="rounded-xl px-8 font-semibold">
                <Link href="/tools">
                  <span>Open {TOTAL_TOOLS} Free Tools</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  )
}
