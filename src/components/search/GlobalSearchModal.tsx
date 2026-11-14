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
          {/* Hardware-accelerated backdrop with zero blur overhead */}
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed inset-0 bg-black/85 backdrop-blur-[2px] will-change-[opacity]"
            onClick={onClose}
          />

          {/* Smooth Butter Modal Box */}
          <motion.div
            key="search-modal-box"
            initial={{ opacity: 0, scale: 0.985, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#0a0a0a] border border-[#222222] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[calc(100dvh-1.25rem)] sm:max-h-[82vh] transform-gpu will-change-transform"
          >
            {/* Search Input Box */}
            <div className="flex items-center px-4 py-3.5 border-b border-[#222222] gap-3 bg-[#0d0d0d]">
              <Search className="w-4 h-4 text-[#a7f432] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={`Search ${ALL_TOOLS.length} free tools by name, keyword, or action...`}
                aria-label={`Search ${ALL_TOOLS.length} free tools by name, keyword, or action`}
                className="flex-1 bg-transparent text-white placeholder:text-[#777777] text-base sm:text-sm outline-none min-w-0 font-sans"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search input"
                  className="p-1.5 text-[#888888] hover:text-white transition-colors duration-150 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-[#1a1a1a] active:scale-95"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="px-2.5 py-1 text-xs font-mono text-[#888888] hover:text-white border border-[#222222] rounded-lg bg-[#141414] hover:bg-[#1e1e1e] transition-colors duration-150 min-h-[36px] min-w-[36px] flex items-center justify-center shrink-0 active:scale-95"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="w-4 h-4 sm:hidden" />
              </button>
            </div>

            {/* Category Pills Bar */}
            <div className="px-4 py-2.5 border-b border-[#1f1f1f] flex items-center gap-1.5 overflow-x-auto text-xs bg-[#090909] overscroll-contain [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-150 font-mono font-medium text-xs min-h-[32px] active:scale-[0.98] ${
                  selectedCategory === 'all'
                    ? 'bg-[#a7f432] text-black shadow-[0_0_15px_rgba(167,244,50,0.25)] font-semibold border border-[#a7f432]'
                    : 'bg-[#141414] text-[#888888] hover:text-white border border-[#222222] hover:bg-[#1c1c1c]'
                }`}
              >
                All Categories
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-150 font-mono font-medium text-xs min-h-[32px] active:scale-[0.98] ${
                    selectedCategory === cat.id
                      ? 'bg-[#a7f432] text-black shadow-[0_0_15px_rgba(167,244,50,0.25)] font-semibold border border-[#a7f432]'
                      : 'bg-[#141414] text-[#888888] hover:text-white border border-[#222222] hover:bg-[#1c1c1c]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search Results List */}
            <div
              ref={resultsContainerRef}
              className="flex-1 overflow-y-auto p-2.5 divide-y divide-[#181818] overscroll-contain [-webkit-overflow-scrolling:touch]"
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
                      className={`p-3 rounded-xl cursor-pointer flex items-center justify-between gap-3 transition-colors duration-150 group active:scale-[0.99] min-h-[48px] ${
                        isSelected
                          ? 'bg-[#161616] text-white border-l-2 border-[#a7f432] pl-3.5'
                          : 'hover:bg-[#141414] text-zinc-300'
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#a7f432]/10 text-[#a7f432] border border-[#a7f432]/30'
                            : 'bg-[#181818] border border-[#262626] text-zinc-400 group-hover:text-white'
                        }`}>
                          <Wrench className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`font-semibold text-sm transition-colors ${isSelected ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}>
                              {tool.name}
                            </span>
                            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-[#181818] text-[#888888] border border-[#262626]">
                              {tool.primaryCategory}
                            </span>
                          </div>
                          <p className="text-xs text-[#888888] truncate mt-0.5">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1.5 text-xs text-[#a7f432] font-mono shrink-0 transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} hidden sm:flex`}>
                        <span>Open</span>
                        <CornerDownLeft className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="py-14 text-center text-[#888888]">
                  <Layers className="w-9 h-9 mx-auto text-[#666666] mb-3 opacity-60" />
                  <p className="text-sm font-medium text-white">
                    No tools found matching &quot;{query}&quot;
                  </p>
                  <p className="text-xs text-[#777777] mt-1">
                    Try searching for pdf, merge, split, compress, calculate, or json.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer Key Hints */}
            <div className="px-4 py-2.5 bg-[#0d0d0d] border-t border-[#1f1f1f] text-[11px] text-[#888888] flex items-center justify-between">
              <div className="hidden sm:flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-[#181818] border border-[#262626] rounded font-mono text-[10px] text-zinc-300">
                    &uarr;
                  </kbd>
                  <kbd className="px-1.5 py-0.5 bg-[#181818] border border-[#262626] rounded font-mono text-[10px] text-zinc-300">
                    &darr;
                  </kbd>{' '}
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-[#181818] border border-[#262626] rounded font-mono text-[10px] text-zinc-300">
                    Enter
                  </kbd>{' '}
                  Select
                </span>
              </div>
              <span className="font-mono text-[10px] w-full sm:w-auto text-center sm:text-right text-[#777777]">
                Showing {results.length} of {ALL_TOOLS.length} tools
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
