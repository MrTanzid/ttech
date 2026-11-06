import React from 'react'
import Link from 'next/link'
import {
  Search, ArrowRight, Shield, Zap, Terminal, CheckCircle2,
  Lock, Laptop, HelpCircle, BookOpen, Clock, ArrowUpRight,
  FileCheck2, Cpu, HardDrive
} from 'lucide-react'
import { CATEGORIES } from '@/lib/tools/categories'
import { getPopularTools, getFeaturedTools } from '@/lib/tools/registry'
import { getAllPosts } from '@/lib/blog/posts'
import { ToolCard } from '@/components/tools/ToolCard'
import { CategoryCard } from '@/components/tools/CategoryCard'
import RecentToolsSection from '@/components/tools/RecentToolsTracker'
import { Button } from '@/components/ui/Button'

export default function HomePage() {
  const popularTools = getPopularTools(8)
  const featuredTools = getFeaturedTools().slice(0, 6)
  const featuredPosts = getAllPosts().slice(0, 3)

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* Hero Section: Unslop Asymmetric Split */}
      <section className="pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Direct Copy, Search Input, and Primary Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-xs font-mono text-muted-foreground bg-surface-2 border border-border">
                <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                <span>433 client-side tools</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.12]">
                  Calculate, convert, and format in your browser.
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
                  Fast utilities for developers, finance, and file editing. Everything runs locally on your computer with zero server uploads and no account required.
                </p>
              </div>

              {/* Quick Search Trigger Input */}
              <div className="max-w-lg pt-1">
                <Link
                  href="/tools"
                  className="group flex items-center justify-between w-full bg-surface-1 border border-border hover:border-white/20 rounded-lg px-3.5 py-2.5 transition-colors text-left"
                >
                  <div className="flex items-center gap-2.5 text-muted-foreground group-hover:text-foreground transition-colors min-w-0">
                    <Search className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0" />
                    <span className="text-sm truncate">Search 433 tools by name or task</span>
                  </div>
                  <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-surface-2 font-mono text-[10px] text-muted-foreground shrink-0">
                    Ctrl K
                  </kbd>
                </Link>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild size="lg">
                  <Link href="/tools">
                    <span>Explore 433 tools</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href="#categories">
                    View 15 categories
                  </a>
                </Button>
              </div>

              {/* Quiet Feature Proofs */}
              <div className="pt-4 border-t border-border/80 flex flex-wrap items-center gap-6 text-xs text-muted-foreground font-mono">
                <span className="flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-lime" /> Zero server uploads
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime" /> 100% free forever
                </span>
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-lime" /> Instant execution
                </span>
              </div>
            </div>

            {/* Right Column (The Moment): Real Client-Side Workbench Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-surface-1 overflow-hidden shadow-xl [box-shadow:inset_0_1px_0_rgba(255,255,255,0.06)]">
                {/* Workbench Top Bar */}
                <div className="px-4 py-3 border-b border-border bg-surface-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-lime shrink-0" />
                    <span className="text-xs font-mono font-medium text-foreground">Client-side engine</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-muted-foreground">
                    <span>Uploaded: 0.0 MB</span>
                    <span>Latency: 12ms</span>
                  </div>
                </div>

                {/* Workbench Body Preview: PDF to JPEG Rasterizer */}
                <div className="p-5 space-y-4 text-xs font-mono">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>Source file</span>
                      <span className="text-foreground">report-2026.pdf (4.2 MB)</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-2 border border-border flex items-center justify-between">
                      <div className="flex items-center gap-2 truncate">
                        <FileCheck2 className="w-4 h-4 text-lime shrink-0" />
                        <span className="truncate text-foreground">3 pages rendered at 150 DPI</span>
                      </div>
                      <span className="text-lime text-[11px] shrink-0 font-medium">Ready</span>
                    </div>
                  </div>

                  {/* Output mini preview cards */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="p-2 rounded bg-surface-2 border border-border space-y-1 text-center">
                      <div className="h-12 rounded bg-surface-3 border border-border/60 flex items-center justify-center text-[10px] text-muted-foreground">
                        Page 1
                      </div>
                      <p className="text-[10px] text-muted-foreground">245 KB</p>
                    </div>
                    <div className="p-2 rounded bg-surface-2 border border-border space-y-1 text-center">
                      <div className="h-12 rounded bg-surface-3 border border-border/60 flex items-center justify-center text-[10px] text-muted-foreground">
                        Page 2
                      </div>
                      <p className="text-[10px] text-muted-foreground">238 KB</p>
                    </div>
                    <div className="p-2 rounded bg-surface-2 border border-border space-y-1 text-center">
                      <div className="h-12 rounded bg-surface-3 border border-border/60 flex items-center justify-center text-[10px] text-muted-foreground">
                        Page 3
                      </div>
                      <p className="text-[10px] text-muted-foreground">251 KB</p>
                    </div>
                  </div>

                  {/* Execution Metrics */}
                  <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Sandbox memory: 28.4 MB</span>
                    <span className="text-foreground font-medium">Total savings: 68.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Used Tools (Stored locally in user browser) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RecentToolsSection />
      </div>

      {/* Popular Tools Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Popular tools
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Top calculators, converters, and formatters opened most this week
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <span>All 433 tools</span>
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
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 scroll-mt-20">
        <div className="border-b border-border pb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
            Browse by category
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            15 focused categories covering development, finance, documents, and everyday math
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Tools Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Featured utilities
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Verified tools for commercial loans, moving estimates, and cryptographic hashing
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <span>Open directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Technical Architecture / Why In-Browser */}
      <section className="border-y border-border bg-surface-1 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Why client-side processing matters
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Traditional web utilities upload your files to remote servers. TTech executes everything locally.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl border border-border bg-surface-2 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center text-foreground">
                <Lock className="w-4 h-4" />
              </div>
              <h3 className="font-medium text-sm text-foreground">Data stays on your machine</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                PDFs, photos, spreadsheets, and passwords run inside your browser memory sandbox. Nothing is transmitted or stored on remote servers.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-surface-2 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center text-foreground">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="font-medium text-sm text-foreground">Zero upload delay</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Calculations and conversions start instantly. No upload queues, no server throttling, and no network transfer bottlenecks.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-surface-2 space-y-2.5">
              <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center text-foreground">
                <Terminal className="w-4 h-4" />
              </div>
              <h3 className="font-medium text-sm text-foreground">Verified formulas</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Financial, tax, and measurement tools follow IRS tax brackets, standard banking amortization equations, and US customary units.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Showcase: TLink URL Shortener */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-surface-1 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md text-xs font-mono text-muted-foreground bg-surface-2 border border-border">
                <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                <span>Ecosystem partner</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                Shorten, customize, and track links with TLink
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
                TLink is our fast, privacy-first URL shortener for creators, developers, and businesses. Create custom branded links, generate vector QR codes, and view real-time click analytics with zero delay.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-lime" /> Custom branded slugs</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-lime" /> Built-in QR codes</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-lime" /> Real-time click analytics</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-2">
              <Button asChild size="lg">
                <a
                  href="https://tlink.bond"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Launch TLink</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </a>
              </Button>
              <span className="text-[11px] text-muted-foreground font-mono">Free at tlink.bond &bull; No sign-up required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Guides & Tutorials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Practical guides and formulas
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Step-by-step mathematical breakdowns, document standards, and technical tutorials
            </p>
          </div>
          <Link
            href="/blog"
            className="text-xs font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <span>All {featuredPosts.length}+ guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="p-5 rounded-xl border border-border bg-surface-1 flex flex-col justify-between hover:bg-surface-2 hover:border-white/20 transition-colors duration-150 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="px-2 py-0.5 rounded bg-surface-2 border border-border text-muted-foreground font-mono text-[11px]">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="w-3 h-3" /> {post.readingTime}
                  </span>
                </div>
                <h3 className="font-medium text-sm sm:text-base text-foreground group-hover:text-white transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-border flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground text-[11px]">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1 transition-colors"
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
        <div className="text-center space-y-1">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
            Frequently asked questions
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Clear details on pricing, privacy, and browser execution
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-4 sm:p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-medium text-sm text-foreground">Are these tools free or is there a paywall?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Every tool is 100% free forever. There are no subscriptions, daily quotas, watermarks, or credit card requirements.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-medium text-sm text-foreground">Do my files get uploaded to a server?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              No. File conversions, PDF processing, image resizing, and data formatting run locally in your browser memory sandbox. Your confidential files never touch our servers.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-medium text-sm text-foreground">Do I need to create an account?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              No. You can open any tool and start working immediately without providing an email address or creating a password.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-border bg-surface-1 space-y-1.5">
            <h3 className="font-medium text-sm text-foreground">Which devices and operating systems are supported?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              All 433 tools work across modern browsers including Chrome, Safari, Firefox, Edge, and mobile browsers on iOS and Android.
            </p>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-xl border border-border bg-surface-1 text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Open any tool and start working
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
            433 free tools ready in your browser. No signups, no fees, and no server delays.
          </p>
          <div className="pt-2">
            <Button asChild size="lg">
              <Link href="/tools">
                <span>Browse all 433 tools</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
