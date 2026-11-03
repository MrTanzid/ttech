import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/blog/posts'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { BookOpen, Clock, ArrowRight, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Practical Guides & Tool Tutorials | TTech Blog',
  description: 'In-depth mathematical formulas, technical tutorials, and practical guides on calculators, PDF processing, domain lookups, and developer utilities.',
  keywords: [
    'online tools blog',
    'percentage calculation guide',
    'pdf compression guide',
    'whois domain lookup tutorial',
    'json validation best practices',
    'password entropy guide',
    'compound interest formulas'
  ],
  alternates: {
    canonical: 'https://www.ttech.bond/blog'
  },
  openGraph: {
    title: 'Practical Guides & Technical Tutorials | TTech Blog',
    description: 'Master calculations, file compression, domain management, and data formatting with step-by-step mathematical breakdowns and real-world examples.',
    url: 'https://www.ttech.bond/blog',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Practical Guides & Tool Tutorials | TTech Blog',
    description: 'In-depth formulas, worked examples, and developer guides for everyday digital utilities.'
  }
}

export default function BlogIndexPage() {
  const posts = getAllPosts()

  // Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        'name': 'TTech Practical Guides & Technical Tutorials',
        'url': 'https://www.ttech.bond/blog',
        'description': 'In-depth mathematical formulas, technical tutorials, and practical guides on calculators, PDF processing, domain lookups, and developer utilities.'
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
            'name': 'Blog & Guides',
            'item': 'https://www.ttech.bond/blog'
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: 'Guides & Blog' }
          ]}
        />

        {/* Hero Section */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-foreground text-xs font-mono font-medium shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            <BookOpen className="w-3.5 h-3.5 text-lime" />
            <span>{posts.length} Step-by-Step Practical Guides</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            How-To Guides, Formulas &amp; References
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Step-by-step explanations designed to answer real questions. Verified mathematical formulas, worked financial examples, and technical guides for our 433 free online tools.
          </p>
        </div>

        {/* Featured Pillar Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className="flex flex-col bg-[#0a0a0a] border border-border/80 rounded-2xl overflow-hidden hover:bg-[#0f1f16]/30 hover:border-[#a7f432]/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(167,244,50,0.06)] transition-all duration-300 ease-out active:scale-[0.985] group"
            >
              {post.heroImage && (
                <div className="w-full h-44 overflow-hidden bg-secondary border-b border-border/60">
                  <img
                    src={post.heroImage.url}
                    alt={post.heroImage.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-secondary border border-border/60 font-mono text-[11px] text-muted-foreground group-hover:border-[#a7f432]/30 group-hover:text-foreground transition-colors">
                        {post.category}
                      </span>
                      {index === 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-[#a7f432] text-black font-bold font-mono text-[10px] uppercase tracking-wider">
                          Latest Guide
                        </span>
                      )}
                    </div>
                    <span className="text-muted-foreground font-mono text-[11px] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readingTime}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-foreground group-hover:text-white transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/50 space-y-3">
                  {/* Key questions answered */}
                  {post.searchQuestionsAnswered.length > 0 && (
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div className="flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        <HelpCircle className="w-3 h-3 text-lime" /> Answers:
                      </div>
                      <p className="text-[11px] truncate text-foreground/80">
                        {post.searchQuestionsAnswered[0]}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-muted-foreground font-mono text-[11px]">
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-medium text-muted-foreground group-hover:text-[#a7f432] inline-flex items-center gap-1 transition-colors duration-200"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300 ease-out" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0a0a0a] border border-border/80 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#a7f432]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-1.5 text-center sm:text-left">
            <h3 className="text-xl font-bold text-foreground">
              Try the online tools for these guides
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Access 433 free calculators, converters, image editors, and PDF utilities directly in your browser.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-xl shrink-0 font-semibold glow-lime relative z-10">
            <Link href="/tools">
              <span>Open 433 Free Tools</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </Button>
        </div>
      </div>
    </>
  )
}
