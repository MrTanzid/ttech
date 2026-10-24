'use client'

import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, CornerDownLeft, Wrench, Layers, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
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
      const timer = setTimeout(() => {
        inputRef.current?.focus()
      }, 50)
      setSelectedIndex(0)
      return () => clearTimeout(timer)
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

  // Scroll active item into view smoothly
  useEffect(() => {
    if (resultsContainerRef.current) {
      const activeEl = resultsContainerRef.current.children[selectedIndex] as HTMLElement
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      }
    }
  }, [selectedIndex])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="global-search-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          role="dialog"
          aria-modal="true"
          aria-label="Search tools modal"
          className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-20 px-2 sm:px-4 bg-black/80 backdrop-blur-md"
          onClick={e => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            key="global-search-container"
            initial={{ opacity: 0, scale: 0.96, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ type: 'spring', damping: 26, stiffness: 360 }}
            className="w-full max-w-2xl bg-[#0a0a0a] border border-[#222222] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[82vh]"
            onKeyDown={handleKeyDown}
          >
            {/* Search Input Box */}
            <div className="flex items-center px-4 py-3.5 border-b border-[#222222] gap-3 bg-[#0d0d0d]">
              <Search className="w-4 h-4 text-[#a7f432] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search 426 free tools by name, keyword, or action..."
                className="flex-1 bg-transparent text-white placeholder:text-[#777777] text-sm outline-none min-w-0 font-sans"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Clear search input"
                  className="p-1.5 text-[#888888] hover:text-white transition-colors duration-200 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg hover:bg-[#1a1a1a]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={onClose}
                aria-label="Close search"
                className="px-2.5 py-1 text-xs font-mono text-[#888888] hover:text-white border border-[#222222] rounded-lg bg-[#141414] hover:bg-[#1e1e1e] transition-colors duration-200 min-h-[32px] flex items-center justify-center shrink-0"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="w-3.5 h-3.5 sm:hidden" />
              </button>
            </div>

            {/* Category Pills Bar */}
            <div className="px-4 py-2.5 border-b border-[#1f1f1f] flex items-center gap-1.5 overflow-x-auto text-xs bg-[#090909] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 font-mono font-medium text-xs min-h-[30px] active:scale-[0.98] ${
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
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 font-mono font-medium text-xs min-h-[30px] active:scale-[0.98] ${
                    selectedCategory === cat.id
                      ? 'bg-[#a7f432] text-black shadow-[0_0_15px_rgba(167,244,50,0.25)] font-semibold border border-[#a7f432]'
                      : 'bg-[#141414] text-[#888888] hover:text-white border border-[#222222] hover:bg-[#1c1c1c]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search Results */}
            <div
              ref={resultsContainerRef}
              className="flex-1 overflow-y-auto p-2.5 divide-y divide-[#181818]"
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
                      className={`p-3 rounded-xl cursor-pointer flex items-center justify-between gap-3 transition-all duration-150 ease-out ${
                        isSelected
                          ? 'bg-[#161616] text-white border-l-2 border-[#a7f432] pl-3.5 translate-x-0.5'
                          : 'hover:bg-[#121212] text-zinc-300'
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#a7f432]/10 text-[#a7f432] border border-[#a7f432]/30'
                            : 'bg-[#181818] border border-[#262626] text-zinc-400'
                        }`}>
                          <Wrench className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm text-white">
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
                      {isSelected && (
                        <div className="flex items-center gap-1.5 text-xs text-[#a7f432] font-mono shrink-0 hidden sm:flex">
                          <span>Open</span>
                          <CornerDownLeft className="w-3.5 h-3.5" />
                        </div>
                      )}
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
        </motion.div>
      )}
    </AnimatePresence>
  )
}
