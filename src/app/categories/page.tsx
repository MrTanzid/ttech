import React from 'react'
import { Metadata } from 'next'
import { CATEGORIES } from '@/lib/tools/categories'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Layers } from 'lucide-react'
import { buildHreflangAlternates } from '@/lib/i18n/config'

export const metadata: Metadata = {
  title: '15 Tool Categories (433+ Free Online Tools) | TTech',
  description: 'Explore 15 categories of 433 free online tools: Calculators, Date & Time, Text, PDF, Images, Developer Tools, and Business. 100% private in-browser utilities.',
  alternates: {
    canonical: 'https://www.ttech.bond/categories',
    languages: buildHreflangAlternates('/categories')
  },
  openGraph: {
    title: '15 Tool Categories (431+ Free Online Tools) | TTech',
    description: 'Explore 15 categories of 431 free online tools for calculations, conversions, and document processing.',
    url: 'https://www.ttech.bond/categories',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: '15 Tool Categories (431+ Free Online Tools) | TTech',
    description: 'Explore 15 categories of 431 free online tools.'
  }
}

export default function CategoriesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': '15 Tool Categories - TTech',
    'description': 'Directory of 15 tool categories encompassing 431 free online tools.',
    'url': 'https://www.ttech.bond/categories'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Categories' }]} />

      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-foreground text-xs font-mono font-medium shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
          <Layers className="w-3.5 h-3.5 text-lime" />
          <span>15 Focused Categories</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          Tool Categories
        </h1>
        <p className="text-base text-muted-foreground max-w-3xl leading-relaxed">
          Find tools grouped by task. Choose a category below to view its calculators, converters, and formatters.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  )
}

