'use client'

import React, { useEffect, useState } from 'react'
import { List, ChevronDown, ChevronUp } from 'lucide-react'

interface TOCItem {
  id: string
  title: string
}

interface InteractiveTableOfContentsProps {
  items: TOCItem[]
  isMobile?: boolean
  className?: string
}

export function InteractiveTableOfContents({
  items,
  isMobile = false,
  className = ''
}: InteractiveTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // IntersectionObserver to observe heading/section entries
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0
      }
    )

    items.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => {
      observer.disconnect()
    }
  }, [items])

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
      window.history.replaceState(null, '', `#${id}`)
      setActiveId(id)
      if (isMobile) {
        setIsOpen(false)
      }
    }
  }

  // Active section index
  const activeIndex = items.findIndex((item) => item.id === activeId)
  const currentStep = activeIndex !== -1 ? activeIndex + 1 : 1

  // Mobile Collapsible Variant
  if (isMobile) {
    const activeItem = items.find((item) => item.id === activeId) || items[0]
    return (
      <div className={`p-4 rounded-2xl bg-[#0a0a0a] border border-border/80 shadow-xs ${className}`}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="w-full flex items-center justify-between text-left gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a7f432] rounded-lg"
        >
          <div className="flex items-center gap-2">
            <List className="w-4 h-4 text-lime" />
            <div className="text-xs font-semibold text-foreground">
              <span>Table of Contents</span>
              <span className="ml-2 font-mono text-[11px] text-muted-foreground font-normal">
                ({currentStep}/{items.length})
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
            <span className="hidden sm:inline-block truncate max-w-[140px] text-[11px]">
              {activeItem?.title.replace(/^\d+\.\s*/, '')}
            </span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {isOpen && (
          <nav className="mt-3 pt-3 border-t border-border/60 space-y-1 text-xs animate-in fade-in duration-200">
            {items.map((item, idx) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleScrollTo(e, item.id)}
                  className={`block py-1.5 px-2 rounded-lg transition-all duration-200 text-xs flex items-center justify-between ${
                    isActive
                      ? 'text-[#a7f432] bg-[#0f1f16]/60 font-semibold border-l-2 border-[#a7f432]'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/40'
                  }`}
                >
                  <span className="truncate">{item.title}</span>
                  <span className="text-[10px] font-mono text-muted-foreground shrink-0 ml-2">
                    {idx + 1}
                  </span>
                </a>
              )
            })}
          </nav>
        )}
      </div>
    )
  }

  // Desktop Sticky Sidebar Variant
  return (
    <div className={`p-5 bg-[#0a0a0a] border border-border/80 rounded-2xl space-y-3 sticky top-24 shadow-sm ${className}`}>
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
          <span>Table of Contents</span>
        </div>
        <span className="text-[11px] font-mono text-muted-foreground">
          {currentStep}/{items.length}
        </span>
      </div>

      <nav className="space-y-0.5 text-xs">
        {items.map((item, idx) => {
          const isActive = activeId === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleScrollTo(e, item.id)}
              className={`group flex items-center justify-between py-1.5 px-2.5 rounded-lg transition-all duration-200 text-xs ${
                isActive
                  ? 'text-[#a7f432] bg-[#0f1f16]/60 font-medium border-l-2 border-[#a7f432] shadow-[0_0_12px_rgba(167,244,50,0.08)]'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
              }`}
            >
              <span className="truncate leading-snug">{item.title}</span>
              <span className={`text-[10px] font-mono shrink-0 ml-2 transition-colors ${
                isActive ? 'text-[#a7f432]' : 'text-muted-foreground/50 group-hover:text-muted-foreground'
              }`}>
                {idx + 1}
              </span>
            </a>
          )
        })}
      </nav>
    </div>
  )
}

