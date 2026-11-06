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
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-surface-2 border border-border text-foreground text-xs font-mono">
            <BookOpen className="w-3.5 h-3.5 text-lime" />
            <span>{posts.length} practical guides</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
            How-to guides, formulas, and references
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Step-by-step explanations designed to answer real questions. Verified mathematical formulas, worked financial examples, and technical guides.
          </p>
        </div>

        {/* Featured Pillar Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className="flex flex-col bg-surface-1 border border-border rounded-xl overflow-hidden hover:bg-surface-2 hover:border-white/20 transition-colors duration-150 group"
            >
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-surface-2 border border-border font-mono text-[11px] text-muted-foreground">
                        {post.category}
                      </span>
                      {index === 0 && (
                        <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground font-semibold font-mono text-[10px]">
                          Latest
                        </span>
                      )}
                    </div>
                    <span className="text-muted-foreground font-mono text-[11px] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readingTime}
                    </span>
                  </div>

                  <h2 className="text-sm sm:text-base font-medium text-foreground group-hover:text-white transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-border space-y-2">
                  {post.searchQuestionsAnswered.length > 0 && (
                    <div className="text-xs text-muted-foreground space-y-0.5">
                      <p className="text-[11px] font-mono text-muted-foreground">
                        Answers: {post.searchQuestionsAnswered[0]}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs pt-1 font-mono">
                    <span className="text-muted-foreground text-[11px]">
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="p-6 sm:p-8 rounded-xl bg-surface-1 border border-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-lg font-semibold text-foreground">
              Try the online tools for these guides
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Access 433 free calculators, converters, and utilities directly in your browser.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-lg shrink-0 font-medium">
            <Link href="/tools">
              <span>Open 433 free tools</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </Button>
        </div>
      </div>
    </>
  )
}
