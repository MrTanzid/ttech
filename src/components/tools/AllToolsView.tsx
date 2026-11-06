'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, ArrowUpDown, Wrench } from 'lucide-react'
import { ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'
import { ToolCard } from '@/components/tools/ToolCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Button } from '@/components/ui/Button'

export function AllToolsView() {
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
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-surface-2 border border-border text-foreground text-xs font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
          <span>{ALL_TOOLS.length} utilities available</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
          All free online tools
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Complete directory of {ALL_TOOLS.length} client-side web tools. Zero server uploads, no signups, and 100% free.
        </p>
      </div>

      {/* Controls: Search, Category Pills, Sort */}
      <div className="space-y-3">
        {/* Search bar & Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tool name, purpose, or keyword..."
              className="w-full bg-surface-1 border border-border rounded-lg pl-10 pr-12 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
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
              className="w-full bg-surface-1 border border-border rounded-lg px-3.5 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
            >
              <option value="popularity">Most popular</option>
              <option value="name-asc">Alphabetical (A to Z)</option>
              <option value="name-desc">Alphabetical (Z to A)</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-3.5 top-3 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto sm:flex-wrap pb-1 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
              selectedCategory === 'all'
                ? 'bg-primary text-primary-foreground font-semibold'
                : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border'
            }`}
          >
            All categories ({ALL_TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Reset */}
      <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
        <span>
          Showing <strong className="text-foreground font-medium">{filteredTools.length}</strong> of {ALL_TOOLS.length}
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

      <h2 className="sr-only">Available tools list</h2>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-surface-1 border border-border rounded-xl space-y-3">
          <Wrench className="w-8 h-8 text-muted-foreground mx-auto" />
          <h3 className="font-medium text-base text-foreground">No matching tools found</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Try searching for a different keyword or browse all categories.
          </p>
          <div className="pt-2">
            <Button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all') }}
              size="sm"
            >
              Reset filters
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
