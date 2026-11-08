import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CATEGORIES, getCategoryBySlug } from '@/lib/tools/categories'
import { getToolsByCategory } from '@/lib/tools/registry'
import { ToolCard } from '@/components/tools/ToolCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { ArrowRight, HelpCircle } from 'lucide-react'

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return CATEGORIES.map(c => ({
    slug: c.slug
  }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug)
  if (!category) {
    return { title: 'Category Not Found' }
  }

  const toolCount = getToolsByCategory(category.id).length
  const shortName = category.shortTitle || category.name
  const candidateTitle = `${shortName} (${toolCount} Free Tools) | TTech`
  const titleTag = candidateTitle.length <= 60 ? candidateTitle : `${shortName} | TTech`
  const cleanDesc = category.seoDescription || category.description

  return {
    title: titleTag,
    description: cleanDesc,
    keywords: [
      category.name,
      `${category.name} online`,
      `free ${category.name.toLowerCase()}`,
      'free online tools',
      'calculators',
      'converters',
      'ttech tools'
    ],
    alternates: {
      canonical: `https://www.ttech.bond/category/${category.slug}`
    },
    openGraph: {
      title: titleTag,
      description: cleanDesc,
      url: `https://www.ttech.bond/category/${category.slug}`,
      siteName: 'TTech',
      type: 'website',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${category.name} - Free Online Tools | TTech`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: titleTag,
      description: cleanDesc,
      images: ['/opengraph-image']
    }
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug)

  if (!category) {
    notFound()
  }

  const tools = getToolsByCategory(category.id)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        'name': `${category.name} Tools - TTech`,
        'description': category.description,
        'url': `https://www.ttech.bond/category/${category.slug}`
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
            'name': 'Tools',
            'item': 'https://www.ttech.bond/tools'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': category.name,
            'item': `https://www.ttech.bond/category/${category.slug}`
          }
        ]
      },
      {
        '@type': 'ItemList',
        'name': `${category.name} Tools List`,
        'numberOfItems': tools.length,
        'itemListElement': tools.map((tool, index) => ({
          '@type': 'ListItem',
          'position': index + 1,
          'name': tool.name,
          'url': `https://www.ttech.bond/tools/${tool.slug}`
        }))
      },
      {
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': `Are these ${category.name.toLowerCase()} private and secure?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `Yes. All ${category.name.toLowerCase()} are engineered to execute calculations and processing within your local web browser, protecting your privacy and confidential data.`
            }
          },
          {
            '@type': 'Question',
            'name': `Can I use ${category.name.toLowerCase()} on mobile devices?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Every tool is responsive and optimized for mobile screens, tablets, laptops, and desktop computers.'
            }
          }
        ]
      }
    ]
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Tools', href: '/tools' },
          { label: category.name }
        ]}
      />

      {/* Category Hero */}
      <div className="relative overflow-hidden p-5 sm:p-8 md:p-10 rounded-2xl bg-card border border-border space-y-4 shadow-xs">
        <div className="absolute inset-0 bg-grid-subtle opacity-70 pointer-events-none [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_60%,transparent_100%)]" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-jade/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-secondary text-foreground border border-border flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span>{tools.length} Tools Available</span>
            </span>
            <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-secondary text-muted-foreground border border-border/60">
              100% Free &amp; Client-Side
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            {category.name}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Tool Cards Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="text-lg font-bold text-foreground">
            Tools in {category.name} ({tools.length})
          </h2>
          <span className="text-xs font-mono text-muted-foreground">Alphabetical &amp; Popular</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Category FAQs */}
      <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-lime" />
          <h2 className="text-base font-bold text-foreground">
            About {category.name} on TTech
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-xs sm:text-sm text-foreground">Are these tools private and secure?</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Yes. All {category.name.toLowerCase()} are engineered to execute calculations and processing within your local web browser, protecting your privacy and confidential data.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-xs sm:text-sm text-foreground">Can I use these tools on mobile devices?</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Every tool is responsive and optimized for mobile screens, tablets, laptops, and desktop computers.
            </p>
          </div>
        </div>
      </section>

      {/* Other Categories Link */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <span className="text-xs text-muted-foreground">Looking for something else?</span>
        <Link
          href="/categories"
          className="text-xs font-medium text-muted-foreground hover:text-[#a7f432] flex items-center gap-1 transition-colors"
        >
          <span>Browse all 15 categories</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}
