'use client'

import React, { useState, useEffect, useRef, useMemo, useCallback, useDeferredValue } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, CornerDownLeft, Wrench, Layers } from 'lucide-react'
import { ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'

interface GlobalSearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [navigatedViaKeyboard, setNavigatedViaKeyboard] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const resultsContainerRef = useRef<HTMLDivElement>(null)

  // Smart high-performance ranking filter using deferred query to eliminate typing lag
  const results = useMemo(() => {
    const clean = deferredQuery.trim().toLowerCase()
    
    // 1. Filter by category first if not 'all'
    const pool = selectedCategory === 'all'
      ? ALL_TOOLS
      : ALL_TOOLS.filter(t => t.primaryCategory === selectedCategory || t.categories.includes(selectedCategory))

    if (!clean) {
      return pool.slice(0, 30)
    }

    // 2. Score and rank matches
    const scored = []
    for (let i = 0; i < pool.length; i++) {
      const tool = pool[i]
      const name = tool.name.toLowerCase()
      
      let score = 0
      if (name === clean) {
        score = 100
      } else if (name.startsWith(clean)) {
        score = 80
      } else if (name.includes(clean)) {
        score = 60
      } else if (tool.keywords.some(k => k.toLowerCase().startsWith(clean))) {
        score = 40
      } else if (tool.keywords.some(k => k.toLowerCase().includes(clean))) {
        score = 30
      } else if (tool.description.toLowerCase().includes(clean)) {
        score = 10
      } else {
        const words = clean.split(/\s+/).filter(Boolean)
        if (words.length > 1) {
          const allMatch = words.every(w =>
            name.includes(w) ||
            tool.keywords.some(k => k.toLowerCase().includes(w)) ||
            tool.description.toLowerCase().includes(w)
          )
          if (allMatch) {
            score = 25
          }
        }
      }

      if (score > 0) {
        scored.push({ tool, score: score + (tool.popularity || 0) / 100 })
      }
    }

    scored.sort((a, b) => b.score - a.score)
    return scored.slice(0, 30).map(s => s.tool)
  }, [deferredQuery, selectedCategory])

  // Instant autofocus without delay
  useEffect(() => {
    if (isOpen) {
      setNavigatedViaKeyboard(false)
      setSelectedIndex(0)
      requestAnimationFrame(() => {
        inputRef.current?.focus()
      })
    } else {
      setQuery('')
      setSelectedCategory('all')
    }
  }, [isOpen])

  // Lock body scroll while search modal is open on mobile and desktop
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [isOpen])

  // Reset selected index on query/category change
  useEffect(() => {
    setSelectedIndex(0)
  }, [query, selectedCategory])

  // Navigate to selected tool
  const handleSelectTool = useCallback((slug: string) => {
    router.push(`/tools/${slug}`)
    onClose()
  }, [router, onClose])

  // High-precision keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setNavigatedViaKeyboard(true)
      setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setNavigatedViaKeyboard(true)
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : results.length - 1))
    } else if (e.key === 'Enter') {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return
      e.preventDefault()
      if (results[selectedIndex]) {
        handleSelectTool(results[selectedIndex].slug)
      }
    }
  }

  // Scroll active item into view strictly during keyboard navigation
  useEffect(() => {
    if (navigatedViaKeyboard && resultsContainerRef.current) {
      const activeEl = resultsContainerRef.current.children[selectedIndex] as HTMLElement
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [selectedIndex, navigatedViaKeyboard])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search tools modal"
      className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-20 px-2.5 sm:px-4"
      onKeyDown={handleKeyDown}
    >
      <div
        className="fixed inset-0 bg-black/85"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl bg-surface-1 border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[calc(100dvh-1.5rem)] sm:max-h-[82vh]">
            {/* Search Input Box */}
            <div className="flex items-center px-4 py-3.5 border-b border-border gap-3 bg-surface-2">
              <Search className="w-4 h-4 text-primary shrink-0" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="global-search-listbox"
                aria-activedescendant={results[selectedIndex] ? `search-opt-${results[selectedIndex].slug}` : undefined}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={`Search ${ALL_TOOLS.length} free tools by name, keyword, or action...`}
                aria-label={`Search ${ALL_TOOLS.length} free tools by name, keyword, or action`}
                className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-base sm:text-sm outline-none min-w-0 font-sans"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search input"
                  className="no-min-h p-1.5 text-muted-foreground hover:text-foreground transition-colors duration-150 flex items-center justify-center rounded-lg hover:bg-surface-3"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="no-min-h px-2.5 py-1 text-xs font-mono text-muted-foreground hover:text-foreground border border-border rounded-lg bg-surface-1 hover:bg-surface-3 transition-colors duration-150 flex items-center justify-center shrink-0"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="w-4 h-4 sm:hidden" />
              </button>
            </div>

            {/* Category Pills Bar */}
            <div className="px-4 py-2.5 border-b border-border flex items-center gap-1.5 overflow-x-auto text-xs bg-background overscroll-contain [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`no-min-h px-3 py-1 rounded-lg whitespace-nowrap transition-colors font-mono font-medium text-xs ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-primary-foreground font-semibold border border-primary'
                    : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                All Categories
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`no-min-h px-3 py-1 rounded-lg whitespace-nowrap transition-colors font-mono font-medium text-xs ${
                    selectedCategory === cat.id
                      ? 'bg-primary text-primary-foreground font-semibold border border-primary'
                      : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search Results List */}
            <div
              id="global-search-listbox"
              role="listbox"
              aria-label="Tool search results"
              ref={resultsContainerRef}
              className="flex-1 overflow-y-auto p-2.5 space-y-1 overscroll-contain [-webkit-overflow-scrolling:touch]"
              onMouseMove={() => {
                if (navigatedViaKeyboard) setNavigatedViaKeyboard(false)
              }}
            >
              {results.length > 0 ? (
                results.map((tool, idx) => {
                  const isSelected = idx === selectedIndex
                  return (
                    <button
                      key={tool.slug}
                      id={`search-opt-${tool.slug}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelectTool(tool.slug)}
                      className={`w-full text-left p-3 rounded-xl cursor-pointer flex items-center justify-between gap-3 transition-colors min-h-[48px] border ${
                        isSelected
                          ? 'bg-surface-2 text-foreground border-primary/45'
                          : 'border-transparent hover:bg-surface-2/70 text-prose-foreground'
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isSelected
                            ? 'bg-primary/15 text-primary border border-primary/35'
                            : 'bg-surface-2 border border-border text-muted-foreground'
                        }`}>
                          <Wrench className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm text-foreground">
                              {tool.name}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-1 text-muted-foreground border border-border">
                              {tool.primaryCategory.replace(/-/g, ' ')}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1.5 text-xs text-primary font-mono shrink-0 transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0'} hidden sm:flex`}>
                        <span>Open</span>
                        <CornerDownLeft className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  )
                })
              ) : (
                <div className="py-14 text-center text-muted-foreground">
                  <Layers className="w-9 h-9 mx-auto text-muted-foreground mb-3 opacity-60" />
                  <p className="text-sm font-medium text-foreground">
                    No tools found matching &quot;{query}&quot;
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Try searching for pdf, merge, split, compress, calculate, or json.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer Key Hints */}
            <div className="px-4 py-2.5 bg-surface-2 border-t border-border text-[11px] text-muted-foreground flex items-center justify-between">
              <div className="hidden sm:flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface-1 border border-border rounded font-mono text-[10px] text-foreground">
                    &uarr;
                  </kbd>
                  <kbd className="px-1.5 py-0.5 bg-surface-1 border border-border rounded font-mono text-[10px] text-foreground">
                    &darr;
                  </kbd>{' '}
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface-1 border border-border rounded font-mono text-[10px] text-foreground">
                    Enter
                  </kbd>{' '}
                  Select
                </span>
              </div>
              <span className="font-mono text-[10px] w-full sm:w-auto text-center sm:text-right text-muted-foreground tabular-nums">
                Showing {results.length} of {ALL_TOOLS.length} tools
              </span>
            </div>
      </div>
    </div>
  )
}
