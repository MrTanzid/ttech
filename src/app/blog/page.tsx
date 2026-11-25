import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/blog/posts'
import { getTotalToolCount } from '@/lib/tools/registry'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { BookOpen, Clock, ArrowRight, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const TOTAL_TOOLS = getTotalToolCount()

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
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Practical Guides & Tool Tutorials | TTech Blog'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Practical Guides & Tool Tutorials | TTech Blog',
    description: 'In-depth formulas, worked examples, and developer guides for everyday digital utilities.',
    images: ['/opengraph-image']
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
        <div className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
            How-To Guides, Formulas &amp; References ({posts.length})
          </h1>
          <p className="text-sm sm:text-base text-prose-foreground leading-relaxed">
            Step-by-step explanations designed to answer real questions. Verified mathematical formulas, worked financial examples, and technical guides for our {TOTAL_TOOLS} free online tools.
          </p>
        </div>

        {/* Featured Pillar Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className="workbench-card flex flex-col bg-surface-1 border border-border rounded-xl overflow-hidden group"
            >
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
        <div className="p-8 sm:p-10 rounded-xl bg-surface-1 border border-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-xl font-bold text-foreground">
              Try the online tools for these guides
            </h3>
            <p className="text-xs sm:text-sm text-prose-foreground max-w-xl">
              Access {TOTAL_TOOLS} free calculators, converters, image editors, and PDF utilities directly in your browser.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-xl shrink-0 font-semibold">
            <Link href="/tools">
              <span>Open {TOTAL_TOOLS} Free Tools</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </Button>
        </div>
      </div>
    </>
  )
}
