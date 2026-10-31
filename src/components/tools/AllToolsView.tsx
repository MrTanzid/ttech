'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, ArrowUpDown, Wrench } from 'lucide-react'
import { ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'
import { ToolCard } from '@/components/tools/ToolCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Locale } from '@/lib/i18n/config'
import { getLocalizedUi, CATEGORY_LOCALIZED } from '@/lib/i18n/translations'

interface AllToolsViewProps {
  locale?: Locale
}

export function AllToolsView({ locale = 'en' }: AllToolsViewProps) {
  const ui = getLocalizedUi(locale)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'popularity' | 'name-asc' | 'name-desc'>('popularity')

  // Filter & Sort
  const filteredTools = useMemo(() => {
    let result = ALL_TOOLS

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(
        t => t.primaryCategory === selectedCategory || t.categories.includes(selectedCategory)
      )
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter(
        t =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.keywords.some(k => k.toLowerCase().includes(q))
      )
    }

    // Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'popularity') {
        return (b.popularity || 0) - (a.popularity || 0)
      } else if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name)
      } else {
        return b.name.localeCompare(a.name)
      }
    })
  }, [searchQuery, selectedCategory, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'All Tools' }]} />

      {/* Directory Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-foreground text-xs font-mono font-medium shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
          <Wrench className="w-3.5 h-3.5 text-lime" />
          <span>Complete Catalog of {ALL_TOOLS.length} Tools</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          Tools Directory
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          Browse our complete catalog of {ALL_TOOLS.length} free utilities. Search by keyword or filter by category to find the right tool for your task.
        </p>
      </div>

      {/* Controls: Search, Category Pills, Sort */}
      <div className="space-y-4">
        {/* Search bar & Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tool name, purpose, or keyword..."
              className="w-full bg-card border border-border rounded-lg pl-10 pr-12 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-card border border-border rounded-lg px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all appearance-none cursor-pointer shadow-xs"
            >
              <option value="popularity">Sort: Most Popular</option>
              <option value="name-asc">Sort: Name (A to Z)</option>
              <option value="name-desc">Sort: Name (Z to A)</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-3.5 top-3 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto sm:flex-wrap pb-1 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium whitespace-nowrap min-h-[32px] transition-all active:scale-[0.98] ${
              selectedCategory === 'all'
                ? 'bg-primary text-primary-foreground font-semibold shadow-[0_0_15px_rgba(167,244,50,0.25)] border border-primary'
                : 'bg-secondary text-muted-foreground hover:text-foreground border border-border/60 hover:border-zinc-700'
            }`}
          >
            All ({ALL_TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium whitespace-nowrap min-h-[32px] transition-all active:scale-[0.98] ${
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground font-semibold shadow-[0_0_15px_rgba(167,244,50,0.25)] border border-primary'
                  : 'bg-secondary text-muted-foreground hover:text-foreground border border-border/60 hover:border-zinc-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Reset */}
      <div className="flex items-center justify-between text-xs text-muted-foreground border-b border-border pb-3">
        <span>
          Showing <strong className="text-foreground font-semibold">{filteredTools.length}</strong> of {ALL_TOOLS.length} tools
        </span>
        {selectedCategory !== 'all' && (
          <button
            onClick={() => setSelectedCategory('all')}
            className="text-foreground hover:underline transition-colors font-medium"
          >
            Reset category filter
          </button>
        )}
      </div>

      <h2 className="sr-only">Available Tools List</h2>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-card border border-border rounded-xl space-y-3">
          <Wrench className="w-8 h-8 text-muted-foreground mx-auto" />
          <h3 className="font-semibold text-base text-foreground">No tools found matching your criteria</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Try adjusting your search query or removing the category filter.
          </p>
          <div className="pt-2">
            <Button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all') }}
              size="sm"
            >
              Reset All Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

