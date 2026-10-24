import React from 'react'
import { Metadata } from 'next'
import { CATEGORIES } from '@/lib/tools/categories'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Layers } from 'lucide-react'

export const metadata: Metadata = {
  title: 'All Tool Categories - TTech',
  description: 'Explore all 15 categories of free online tools on TTech: Calculators, Date & Time, Text, PDF, Images, Developer Tools, SEO, Business, and more.',
  alternates: {
    canonical: 'https://ttech.bond/categories'
  }
}

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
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

