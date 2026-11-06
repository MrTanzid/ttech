'use client'

import React, { useState, useEffect, useRef, useMemo, useCallback, useDeferredValue } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, CornerDownLeft, Wrench, Layers } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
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

  // Smart ranking filter using deferred query
  const results = useMemo(() => {
    const clean = deferredQuery.trim().toLowerCase()
    
    const pool = selectedCategory === 'all'
      ? ALL_TOOLS
      : ALL_TOOLS.filter(t => t.primaryCategory === selectedCategory || t.categories.includes(selectedCategory))

    if (!clean) {
      return pool.slice(0, 30)
    }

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

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [isOpen])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query, selectedCategory])

  const handleSelectTool = useCallback((slug: string) => {
    router.push(`/tools/${slug}`)
    onClose()
  }, [router, onClose])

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
      e.preventDefault()
      if (results[selectedIndex]) {
        handleSelectTool(results[selectedIndex].slug)
      }
    }
  }

  useEffect(() => {
    if (navigatedViaKeyboard && resultsContainerRef.current) {
      const activeEl = resultsContainerRef.current.children[selectedIndex] as HTMLElement
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [selectedIndex, navigatedViaKeyboard])

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search tools modal"
          className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-20 px-2 sm:px-4"
          onKeyDown={handleKeyDown}
        >
          {/* Backdrop */}
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-[2px]"
            onClick={onClose}
          />

          {/* Modal Box */}
          <motion.div
            key="search-modal-box"
            initial={{ opacity: 0, scale: 0.985, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-surface-1 border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[calc(100dvh-1.25rem)] sm:max-h-[82vh]"
          >
            {/* Search Input Box */}
            <div className="flex items-center px-4 py-3.5 border-b border-border gap-3 bg-surface-1">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search tools by name, category, or task..."
                className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search input"
                  className="p-1 text-muted-foreground hover:text-foreground transition-colors rounded hover:bg-surface-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline px-1.5 py-0.5 rounded border border-white/10 bg-surface-2 font-mono text-[10px] text-muted-foreground">
                ESC
              </kbd>
            </div>

            {/* Category Pills Bar */}
            <div className="px-4 py-2 border-b border-border flex items-center gap-1.5 overflow-x-auto text-xs bg-surface-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors font-mono text-xs ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-primary-foreground font-semibold'
                    : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors font-mono text-xs ${
                    selectedCategory === cat.id
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search Results List */}
            <div
              ref={resultsContainerRef}
              className="flex-1 overflow-y-auto p-2 divide-y divide-border/40"
              onMouseMove={() => {
                if (navigatedViaKeyboard) setNavigatedViaKeyboard(false)
              }}
            >
              {results.length > 0 ? (
                results.map((tool, idx) => {
                  const isSelected = idx === selectedIndex
                  return (
                    <div
                      key={tool.slug}
                      onClick={() => handleSelectTool(tool.slug)}
                      className={`p-3 rounded-lg cursor-pointer flex items-center justify-between gap-3 transition-colors duration-100 group min-h-[46px] ${
                        isSelected
                          ? 'bg-surface-2 text-foreground'
                          : 'hover:bg-surface-2/60 text-muted-foreground'
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                          isSelected
                            ? 'bg-surface-3 border-white/20 text-foreground'
                            : 'bg-surface-2 border-border text-muted-foreground'
                        }`}>
                          <Wrench className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-sm font-medium ${isSelected ? 'text-foreground' : 'text-foreground/90'}`}>
                              {tool.name}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-surface-2 text-muted-foreground border border-border">
                              {tool.primaryCategory.replace('-', ' ')}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1 text-xs text-lime font-mono shrink-0 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} hidden sm:flex`}>
                        <span>Open</span>
                        <CornerDownLeft className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  <Layers className="w-8 h-8 mx-auto text-muted-foreground/60 mb-2" />
                  <p className="text-sm font-medium text-foreground">
                    No tools found matching &quot;{query}&quot;
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Try searching for pdf, convert, calculate, or json.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer Key Hints */}
            <div className="px-4 py-2 bg-surface-2 border-t border-border text-[11px] text-muted-foreground flex items-center justify-between">
              <div className="hidden sm:flex items-center gap-3">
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
                    ↵
                  </kbd>{' '}
                  Open
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                Showing {results.length} of {ALL_TOOLS.length} tools
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
