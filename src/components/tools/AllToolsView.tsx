'use client'

import React, { useState, useMemo } from 'react'
import { Search, ArrowUpDown, Wrench } from 'lucide-react'
import { ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'
import { ToolCard } from '@/components/tools/ToolCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Button } from '@/components/ui/Button'

const INITIAL_PAGE_SIZE = 24
const QUICK_CATS = ['all', 'calculators', 'developer-tools', 'pdf-documents', 'image-tools']

export function AllToolsView() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'popularity' | 'name-asc' | 'name-desc'>('popularity')
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE)

  const filteredTools = useMemo(() => {
    let result = ALL_TOOLS

    if (selectedCategory !== 'all') {
      result = result.filter(
        t => t.primaryCategory === selectedCategory || t.categories.includes(selectedCategory)
      )
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter(
        t =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.keywords.some(k => k.toLowerCase().includes(q))
      )
    }

    return [...result].sort((a, b) => {
      if (sortBy === 'popularity') {
        return (b.popularity || 0) - (a.popularity || 0)
      }
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name)
      }
      return b.name.localeCompare(a.name)
    })
  }, [searchQuery, selectedCategory, sortBy])

  const isFiltered = searchQuery.trim().length > 0 || selectedCategory !== 'all'
  const displayedTools = isFiltered ? filteredTools : filteredTools.slice(0, visibleCount)
  const hasMore = !isFiltered && visibleCount < filteredTools.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumbs items={[{ label: 'All Tools' }]} />

      <div className="space-y-2.5">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
          All {ALL_TOOLS.length} Free Online Tools
        </h1>
        <p className="text-sm sm:text-base text-prose-foreground max-w-2xl leading-relaxed">
          Browser-executed calculators, file converters, PDF utilities, and developer tools with zero server uploads.
        </p>
      </div>

      {/* Controls: Search, Category Selector, Sort */}
      <div className="space-y-3 bg-surface-1 border border-border rounded-xl p-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-muted-foreground pointer-events-none" />
            <label htmlFor="directory-search" className="sr-only">
              Filter tools by name or keyword
            </label>
            <input
              id="directory-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tool name, format, or formula..."
              className="w-full bg-surface-2 border border-border rounded-lg pl-10 pr-14 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="no-min-h absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-mono text-muted-foreground hover:text-foreground rounded"
              >
                Clear
              </button>
            )}
          </div>

          <div className="sm:col-span-3 relative">
            <label htmlFor="directory-category" className="sr-only">
              Filter by category
            </label>
            <select
              id="directory-category"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value)
                setVisibleCount(INITIAL_PAGE_SIZE)
              }}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none cursor-pointer"
            >
              <option value="all">All Categories ({ALL_TOOLS.length})</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3 relative">
            <label htmlFor="directory-sort" className="sr-only">
              Sort tools
            </label>
            <select
              id="directory-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popularity' | 'name-asc' | 'name-desc')}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 pr-8 py-2 text-sm text-foreground focus:outline-none appearance-none cursor-pointer"
            >
              <option value="popularity">Most Popular</option>
              <option value="name-asc">Alphabetical (A &rarr; Z)</option>
              <option value="name-desc">Alphabetical (Z &rarr; A)</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-3 top-3 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Focused Quick-Jump Domain Chips (<= 5 options to respect working memory) */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {QUICK_CATS.map((id) => {
            const cat = CATEGORIES.find(c => c.id === id)
            const label = id === 'all' ? 'All Tools' : (cat?.name || id)
            const active = selectedCategory === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSelectedCategory(id)
                  setVisibleCount(INITIAL_PAGE_SIZE)
                }}
                className={`no-min-h px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground font-semibold'
                    : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border/70'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-muted-foreground border-b border-border pb-3">
        <span className="font-mono tabular-nums">
          Showing <strong className="text-foreground font-semibold">{displayedTools.length}</strong> of {filteredTools.length}
        </span>
        {(selectedCategory !== 'all' || searchQuery.trim()) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setSearchQuery('')
              setVisibleCount(INITIAL_PAGE_SIZE)
            }}
            className="no-min-h text-foreground hover:text-primary transition-colors font-medium"
          >
            Reset filters
          </button>
        )}
      </div>

      <h2 className="sr-only">Available Tools List</h2>

      {displayedTools.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          {hasMore && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setVisibleCount(prev => Math.min(prev + 48, filteredTools.length))}
              >
                Load more tools ({filteredTools.length - visibleCount} remaining)
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setVisibleCount(filteredTools.length)}
              >
                Show all {filteredTools.length}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="p-12 text-center bg-surface-1 border border-border rounded-xl space-y-3">
          <Wrench className="w-8 h-8 text-muted-foreground mx-auto" />
          <h3 className="font-semibold text-base text-foreground">No matching tools found</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Try searching for a different keyword or select another category.
          </p>
          <div className="pt-2">
            <Button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
              }}
              size="sm"
            >
              Clear Search &amp; Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
