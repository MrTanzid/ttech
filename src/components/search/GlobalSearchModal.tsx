'use client'

import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, CornerDownLeft, Wrench, Layers } from 'lucide-react'
import { searchTools, ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'

interface GlobalSearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const resultsContainerRef = useRef<HTMLDivElement>(null)

  // Filter tools
  const results = useMemo(() => {
    return searchTools(query, selectedCategory).slice(0, 30)
  }, [query, selectedCategory])

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 50)
      setSelectedIndex(0)
    } else {
      setQuery('')
      setSelectedCategory('all')
    }
  }, [isOpen])

  // Reset selected index on query or category change
  useEffect(() => {
    setSelectedIndex(0)
  }, [query, selectedCategory])

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : results.length - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (results[selectedIndex]) {
        router.push(`/tools/${results[selectedIndex].slug}`)
        onClose()
      }
    }
  }

  // Scroll active item into view
  useEffect(() => {
    if (resultsContainerRef.current) {
      const activeEl = resultsContainerRef.current.children[selectedIndex] as HTMLElement
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [selectedIndex])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search tools modal"
      className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-20 px-2 sm:px-4 bg-background/80 backdrop-blur-sm"
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="w-full max-w-2xl bg-card border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[80vh] animate-in fade-in zoom-in-95 duration-150"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Box */}
        <div className="flex items-center px-3 sm:px-4 py-3 border-b border-border gap-2 sm:gap-3">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search 426 free tools by name, keyword, or action..."
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none min-w-0"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search input"
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors min-h-[32px] min-w-[32px] flex items-center justify-center rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close search"
            className="px-2.5 py-1 text-xs font-mono text-muted-foreground hover:text-foreground border border-border rounded bg-secondary transition-colors min-h-[32px] flex items-center justify-center shrink-0"
          >
            <span className="hidden sm:inline">ESC</span>
            <X className="w-3.5 h-3.5 sm:hidden" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="px-3 sm:px-4 py-2 border-b border-border/60 flex items-center gap-1.5 overflow-x-auto text-xs [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors font-mono font-medium text-xs min-h-[32px] ${
              selectedCategory === 'all'
                ? 'bg-foreground text-background shadow-xs'
                : 'bg-secondary text-muted-foreground hover:text-foreground border border-border/60'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors font-mono font-medium text-xs min-h-[32px] ${
                selectedCategory === cat.id
                  ? 'bg-foreground text-background shadow-xs'
                  : 'bg-secondary text-muted-foreground hover:text-foreground border border-border/60'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search Results */}
        <div
          ref={resultsContainerRef}
          className="flex-1 overflow-y-auto p-2 divide-y divide-border/40"
        >
          {results.length > 0 ? (
            results.map((tool, idx) => {
              const isSelected = idx === selectedIndex
              return (
                <div
                  key={tool.slug}
                  onClick={() => {
                    router.push(`/tools/${tool.slug}`)
                    onClose()
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`p-3 rounded-lg cursor-pointer flex items-center justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-secondary text-foreground'
                      : 'hover:bg-secondary/60 text-foreground'
                  }`}
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-7 h-7 rounded-md bg-surface-2 border border-border flex items-center justify-center shrink-0 mt-0.5 text-muted-foreground">
                      <Wrench className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-foreground">
                          {tool.name}
                        </span>
                        <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 rounded bg-surface-2 text-muted-foreground border border-border">
                          {tool.primaryCategory}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <CornerDownLeft className="w-3.5 h-3.5 text-muted-foreground shrink-0 hidden sm:block" />
                  )}
                </div>
              )
            })
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              <Layers className="w-8 h-8 mx-auto text-muted-foreground mb-3 opacity-60" />
              <p className="text-sm font-medium text-foreground">
                No tools found matching &quot;{query}&quot;
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Try searching for percentage, pdf, image, password, json, or unit conversions.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer Key Hints */}
        <div className="px-4 py-2.5 bg-secondary/40 border-t border-border text-[11px] text-muted-foreground flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-secondary border border-border rounded font-mono text-[10px]">
                &uarr;
              </kbd>
              <kbd className="px-1.5 py-0.5 bg-secondary border border-border rounded font-mono text-[10px]">
                &darr;
              </kbd>{' '}
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-secondary border border-border rounded font-mono text-[10px]">
                Enter
              </kbd>{' '}
              Select
            </span>
          </div>
          <span className="font-mono text-[10px] w-full sm:w-auto text-center sm:text-right">Showing {results.length} of {ALL_TOOLS.length} tools</span>
        </div>
      </div>
    </div>
  )
}
