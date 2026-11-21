import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import {
  Search, ArrowRight, Shield, Zap, Terminal, CheckCircle2,
  Lock, Laptop, HelpCircle, BookOpen, Clock, ArrowUpRight,
  ChevronDown, Sparkles, Calculator, FileText, Image as ImageIcon, Key
} from 'lucide-react'
import { CATEGORIES } from '@/lib/tools/categories'
import { getPopularTools, getFeaturedTools } from '@/lib/tools/registry'
import { getAllPosts } from '@/lib/blog/posts'
import { ToolCard } from '@/components/tools/ToolCard'
import { CategoryCard } from '@/components/tools/CategoryCard'
import RecentToolsSection from '@/components/tools/RecentToolsTracker'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/MotionWrapper'

export const metadata: Metadata = {
  title: 'TTech: 434 Free Online Tools (Calculators, Converters & PDF)',
  description: 'Calculate, convert, and format with 434 free online tools. Fast, private utilities for developers, finance, AI privacy, and documents running 100% locally in your browser.',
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
    title: 'TTech: 434 Free Online Tools (Calculators, Converters & PDF)',
    description: '434 fast, private online tools for calculations, conversions, AI privacy, and document processing. 100% free, browser-based, and zero server data transfers.',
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
    title: 'TTech: 434 Free Online Tools',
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
        'description': '434 free client-side online tools for calculations, conversions, AI privacy, and document processing.',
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
              'text': 'Every tool on TTech is 100% free with no subscriptions, daily quotas, watermarks, paywalls, or credit card requirements. All 434 utilities execute in-browser indefinitely.'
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
              'text': 'Yes. All 434 tools adapt to iOS, Android, macOS, and Windows screens with full touch support and mobile optimization.'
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
        'name': '15 Free Online Tool Categories',
        'description': 'Browse 434 free client-side online tools across 15 categories.',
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
      {/* Full-Screen Hero Section (Exactly fills 100% of screen beneath header) */}
      <section className="relative overflow-hidden min-h-[calc(100dvh-4rem)] flex flex-col justify-between items-center border-b border-border py-6 sm:py-8">
        {/* Faint luxury architectural line pattern */}
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-90 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_65%,transparent_100%)]" />
        {/* Atmospheric luxury spotlight glow (soft jade ambient light from top) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] ambient-glow pointer-events-none opacity-80 blur-3xl" />

        {/* Empty top spacer for optical vertical centering balance */}
        <div className="hidden sm:block h-2" />

        <div className="max-w-5xl lg:max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full my-auto py-6 sm:py-10 space-y-7 sm:space-y-10">
          {/* Eyebrow badge + Headline Group (Island 1) */}
          <FadeIn>
            <div className="space-y-3.5 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-surface-2/80 text-foreground border border-border/80 backdrop-blur-md shadow-2xs whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0 animate-pulse" />
                <span>434 Free Online Tools</span>
                <span className="text-zinc-600 hidden sm:inline">•</span>
                <span className="text-zinc-400 hidden sm:inline">100% In-Browser</span>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h1 className="text-[1.85rem] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-foreground leading-[1.12] max-w-4xl lg:max-w-5xl mx-auto text-balance">
                  Calculate, convert, and format
                </h1>
                <p className="text-base sm:text-xl lg:text-2xl font-medium text-zinc-400 tracking-tight leading-snug max-w-2xl lg:max-w-3xl mx-auto text-balance">
                  without leaving your browser.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Quick Search Trigger (Island 2) */}
          <FadeIn delay={0.1}>
            <div className="max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto">
              <Link
                href="/tools"
                className="group flex items-center justify-between w-full bg-surface-1/90 border border-border hover:border-zinc-500 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 shadow-2xs hover:shadow-subtle transition-all text-left backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors min-w-0">
                  <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-muted-foreground group-hover:text-foreground shrink-0 transition-colors" />
                  <span className="text-xs sm:text-sm truncate">Search 434 calculators, converters, PDF tools...</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 bg-surface-2 border border-border px-2.5 py-1 rounded-md text-[11px] font-mono text-muted-foreground shrink-0">
                  <span>Ctrl + K</span>
                </div>
              </Link>
            </div>
          </FadeIn>

          {/* Visual Interactive Quick-Launch Tool Dock (Island 3: Wide on Desktop, Consistent on Mobile) */}
          <FadeIn delay={0.18}>
            <div className="max-w-2xl sm:max-w-3xl lg:max-w-4xl xl:max-w-6xl mx-auto">
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground mb-3 px-1">
                <span className="flex items-center gap-1.5 text-zinc-400 font-medium uppercase tracking-wider text-[10px] sm:text-[11px]">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-lime" /> Quick Launch
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-500 hidden sm:inline">Instant client-side execution</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-4.5">
                <Link
                  href="/tools/synthid-remover"
                  className="group p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface-1/90 border border-emerald-500/30 hover:border-lime/60 hover:bg-[#0f1f16]/40 transition-all text-left flex flex-col justify-between shadow-2xs active:scale-[0.97]"
                >
                  <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-lime group-hover:scale-105 transition-transform">
                      <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#a7f432]" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#a7f432] bg-[#a7f432]/10 border border-[#a7f432]/20 px-1.5 py-0.5 rounded font-medium">
                      AI Privacy
                    </span>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-white transition-colors truncate">
                      SynthID Remover
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate mt-0.5">
                      Clean watermark
                    </div>
                  </div>
                </Link>

                <Link
                  href="/tools/webp-to-jpg-converter"
                  className="group p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface-1/90 border border-border/80 hover:border-lime/40 hover:bg-[#0f1f16]/30 transition-all text-left flex flex-col justify-between shadow-2xs active:scale-[0.97]"
                >
                  <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-surface-2 border border-border/60 flex items-center justify-center text-lime group-hover:scale-105 transition-transform">
                      <ImageIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-lime bg-lime/10 px-1.5 py-0.5 rounded font-medium">
                      0s
                    </span>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-white transition-colors truncate">
                      WebP to JPG
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate mt-0.5">
                      Batch convert
                    </div>
                  </div>
                </Link>

                <Link
                  href="/tools/percentage-calculator"
                  className="group p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface-1/90 border border-border/80 hover:border-lime/40 hover:bg-[#0f1f16]/30 transition-all text-left flex flex-col justify-between shadow-2xs active:scale-[0.97]"
                >
                  <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-surface-2 border border-border/60 flex items-center justify-center text-lime group-hover:scale-105 transition-transform">
                      <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-zinc-400 bg-surface-2 px-1.5 py-0.5 rounded font-medium">
                      Math
                    </span>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-white transition-colors truncate">
                      Percentage
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate mt-0.5">
                      Change &amp; ratio
                    </div>
                  </div>
                </Link>

                <Link
                  href="/tools/compress-pdf"
                  className="group p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface-1/90 border border-border/80 hover:border-lime/40 hover:bg-[#0f1f16]/30 transition-all text-left flex flex-col justify-between shadow-2xs active:scale-[0.97]"
                >
                  <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-surface-2 border border-border/60 flex items-center justify-center text-lime group-hover:scale-105 transition-transform">
                      <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
                      Local
                    </span>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-white transition-colors truncate">
                      Compress PDF
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate mt-0.5">
                      Reduce size
                    </div>
                  </div>
                </Link>

                <Link
                  href="/tools/password-generator"
                  className="group p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface-1/90 border border-border/80 hover:border-lime/40 hover:bg-[#0f1f16]/30 transition-all text-left flex flex-col justify-between shadow-2xs active:scale-[0.97]"
                >
                  <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-surface-2 border border-border/60 flex items-center justify-center text-lime group-hover:scale-105 transition-transform">
                      <Key className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded font-medium">
                      Crypto
                    </span>
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-white transition-colors truncate">
                      Password Gen
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate mt-0.5">
                      Secure entropy
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* Action Row & Architectural Trust Badge (Island 4) */}
          <FadeIn delay={0.26}>
            <div className="space-y-4 pt-1">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-sm sm:max-w-none mx-auto">
                <Button asChild size="default" className="rounded-full px-6 font-semibold glow-lime w-full sm:w-auto">
                  <Link href="/tools">
                    <span>Explore All 434 Tools</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="default" className="rounded-full px-5 text-xs w-full sm:w-auto hover:border-zinc-500 bg-surface-1/60">
                  <a href="#categories">
                    Browse 15 Categories
                  </a>
                </Button>
              </div>

              <div className="pt-2 flex items-center justify-center">
                <div className="inline-flex items-center gap-3 sm:gap-6 px-4 py-1.5 rounded-full bg-surface-2/60 border border-border/80 text-[11px] font-mono text-muted-foreground backdrop-blur-sm">
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <Shield className="w-3 h-3 text-lime" /> Zero Server Uploads
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <Zap className="w-3 h-3 text-lime" /> 100% In-Browser
                  </span>
                  <span className="hidden sm:inline text-zinc-600">•</span>
                  <span className="hidden sm:flex items-center gap-1.5 text-zinc-300">
                    <CheckCircle2 className="w-3 h-3 text-lime" /> No Account Required
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Subtle scroll down indicator */}
        <FadeIn delay={0.48} className="relative z-10 pt-2 pb-1">
          <a
            href="#tools-content"
            aria-label="Scroll down to explore all tools and categories"
            className="inline-flex flex-col items-center gap-1 text-[11px] font-mono text-muted-foreground/70 hover:text-foreground transition-colors group cursor-pointer"
          >
            <span className="tracking-widest uppercase text-[9px] text-muted-foreground group-hover:text-foreground">Explore tools</span>
            <ChevronDown className="w-3.5 h-3.5 text-lime animate-bounce" />
          </a>
        </FadeIn>
      </section>

      {/* Main Content Sections (Revealed upon scroll) */}
      <div id="tools-content" className="space-y-16 lg:space-y-24 pt-12 pb-20 scroll-mt-20">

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
            <span>Browse all 434 tools</span>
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
            <div className="p-6 rounded-2xl border border-border/80 bg-[#0a0a0a] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border/80 flex items-center justify-center text-lime">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-base text-foreground">Your data stays on your machine</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                PDFs, images, spreadsheets, and passwords run inside your browser sandbox. We never see, transmit, or store your inputs.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border/80 bg-[#0a0a0a] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border/80 flex items-center justify-center text-lime">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-base text-foreground">Zero upload delay</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Calculations and conversions start instantly. No upload queues, no server lag, and no file size timeouts.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border/80 bg-[#0a0a0a] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border/80 flex items-center justify-center text-lime">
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
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-[#0a0a0a] p-8 sm:p-12 shadow-elevated">
          {/* Subtle ambient lighting accent from corner */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-jade/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border">
                <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                <span>Featured Ecosystem Platform</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Need to shorten, customize &amp; track links? Meet <span className="text-lime">TLink</span>.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                TLink is our fast, privacy-first URL shortener built for creators, marketers, and developers. Create custom branded links, generate vector QR codes, and track real-time analytics with zero wait-screen redirects.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-lime" /> Custom Branded Slugs</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-lime" /> Built-in QR Codes</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-lime" /> Real-time Analytics</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-lime" /> Zero Delay Redirects</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-3">
              <a
                href="https://tlink.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-[#b8ff3e] hover:shadow-[0_0_20px_rgba(167,244,50,0.3)] shadow-xs transition-all duration-200 text-sm group active:scale-[0.985]"
              >
                <span>Launch TLink Shortener</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <span className="text-xs text-muted-foreground font-mono">100% Free at tlink.bond &bull; No sign-up required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Guides & Tutorials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-muted-foreground">
              <BookOpen className="w-3.5 h-3.5 text-lime" />
              <span>Step-by-Step Guides</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Practical Guides and Formulas
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Exact math, document guidelines, and developer references to verify your numbers.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-xs font-medium text-muted-foreground hover:text-[#a7f432] flex items-center gap-1 transition-colors"
          >
            <span>Read all 36 guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="p-6 rounded-2xl border border-border/80 bg-[#0a0a0a] flex flex-col justify-between hover:bg-[#0f1f16]/30 hover:border-[#a7f432]/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(167,244,50,0.06)] transition-all duration-300 ease-out active:scale-[0.985] group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="px-2 py-0.5 rounded-md bg-secondary border border-border/60 text-muted-foreground font-mono text-[11px] group-hover:border-[#a7f432]/30 group-hover:text-foreground transition-colors">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="w-3 h-3" /> {post.readingTime}
                  </span>
                </div>
                <h3 className="font-semibold text-base text-foreground group-hover:text-white transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border/50 flex items-center justify-between text-xs">
                <span className="text-muted-foreground font-mono text-[11px]">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-medium text-muted-foreground group-hover:text-[#a7f432] inline-flex items-center gap-1 transition-colors duration-200"
                >
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300 ease-out" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions (Objections Handled Before CTA) */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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
          <div className="p-5 rounded-2xl border border-border/80 bg-[#0a0a0a] space-y-2 shadow-xs">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Are these tools really free or is there a paywall?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Every tool is 100% free. There are no subscriptions, daily quotas, watermarks, or credit card requirements.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-border/80 bg-[#0a0a0a] space-y-2 shadow-xs">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Do my files get uploaded to a server?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              No. File conversions, PDF edits, image resizing, and data formatting execute locally in your browser sandbox using modern Web APIs. Your confidential files never touch our servers.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-border/80 bg-[#0a0a0a] space-y-2 shadow-xs">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Do I need to create an account?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              No. You can open any tool and start working immediately without providing an email address or creating a password.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-border/80 bg-[#0a0a0a] space-y-2 shadow-xs">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">Does this work on phones and tablets?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Yes. All 434 tools adapt to iOS, Android, macOS, and Windows screens.
            </p>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden p-8 sm:p-12 rounded-3xl border border-border/80 bg-[#0a0a0a] text-center space-y-6 shadow-sm">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-jade/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Open any tool and start working.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              434 free tools ready in your browser. No signup, no fees, no delays.
            </p>
            <div className="pt-2">
              <Button asChild size="lg" className="rounded-full px-8 font-semibold glow-lime shadow-sm">
                <Link href="/tools">
                  <span>Open 434 Free Tools</span>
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
