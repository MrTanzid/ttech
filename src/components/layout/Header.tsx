'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Wrench,
  Search,
  Menu,
  X,
  Layers,
  Sparkles,
  Command,
  FileText,
  BookOpen
} from 'lucide-react'
import Logo from '@/components/brand/Logo'
import GlobalSearchModal from '../search/GlobalSearchModal'
import LanguageSwitcher from './LanguageSwitcher'
import { Locale, NON_DEFAULT_LOCALES } from '@/lib/i18n/config'
import { getLocalizedUi } from '@/lib/i18n/translations'

export default function Header() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Extract active locale from URL pathname
  const segments = (pathname || '/').split('/')
  const firstSegment = segments[1] || ''
  const currentLocale: Locale = (NON_DEFAULT_LOCALES as string[]).includes(firstSegment)
    ? (firstSegment as Locale)
    : 'en'
  const ui = getLocalizedUi(currentLocale)

  const homeHref = currentLocale === 'en' ? '/' : `/${currentLocale}`
  const toolsHref = currentLocale === 'en' ? '/tools' : `/${currentLocale}/tools`
  const categoriesHref = currentLocale === 'en' ? '/categories' : `/${currentLocale}/categories`

  // Listen for Cmd+K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Lock body scroll when mobile drawer is open to prevent background jitter
  useEffect(() => {
    if (mobileMenuOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [mobileMenuOpen])

  const navLinks = [
    { name: ui.allTools, href: toolsHref, icon: Wrench },
    { name: ui.categories, href: categoriesHref, icon: Layers },
    { name: ui.guidesBlog, href: '/blog', icon: BookOpen },
    { name: ui.about, href: '/about', icon: Sparkles }
  ]

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href={homeHref} aria-label="TTech Home" className="flex items-center group">
            <Logo size="md" />
          </Link>

          {/* Search Trigger Button with smooth tactile micro-interactions */}
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search all tools"
            className="group flex-1 max-w-md hidden md:flex items-center justify-between px-4 py-2 text-sm rounded-xl border border-border/80 bg-surface-2/60 hover:bg-surface-2 hover:border-[#a7f432]/40 hover:shadow-[0_0_20px_rgba(167,244,50,0.06)] text-muted-foreground hover:text-foreground transition-all duration-300 ease-out active:scale-[0.985] cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-muted-foreground group-hover:text-[#a7f432] group-hover:scale-110 transition-all duration-300 ease-out" />
              <span className="text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
                {ui.searchPlaceholder}
              </span>
            </div>
            <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground group-hover:text-foreground group-hover:border-[#a7f432]/30 bg-surface-1 rounded border border-border transition-all duration-300">
              <Command className="w-3 h-3" /> K
            </kbd>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map(link => {
              const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    active
                      ? 'text-[#a7f432] bg-[#a7f432]/10 border border-[#a7f432]/30 font-semibold shadow-[0_0_14px_rgba(167,244,50,0.12)]'
                      : 'text-zinc-400 hover:text-white hover:bg-surface-2 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 transition-colors ${active ? 'text-[#a7f432]' : 'text-zinc-400'}`} />
                  <span>{link.name}</span>
                </Link>
              )
            })}

            {/* TLink Ecosystem Pill */}
            <a
              href="https://tlink.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-2.5 py-1 rounded-lg text-xs font-mono font-medium text-foreground bg-surface-2 hover:bg-surface-3 border border-border/80 hover:border-lime/60 flex items-center gap-1.5 transition-all group shadow-2xs"
              title="TLink - Fast, Free URL Shortener & Link Management"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span>TLink Shortener</span>
              <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">↗</span>
            </a>
          </nav>

          {/* Right Actions: Language Switcher, Theme Toggle & Search on Mobile */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-zinc-400 hover:text-[#a7f432] bg-surface-2/60 border border-border/60 hover:border-[#a7f432]/40 hover:bg-surface-2 transition-all active:scale-95"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle mobile menu"
              className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-zinc-400 hover:text-[#a7f432] bg-surface-2/60 border border-border/60 hover:border-[#a7f432]/40 hover:bg-surface-2 transition-all active:scale-95"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Smooth Butter Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Tap-to-dismiss Backdrop */}
              <motion.div
                key="mobile-nav-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 top-16 z-30 bg-black/75 md:hidden"
              />

              {/* Hardware-Accelerated 60/120fps Drawer */}
              <motion.div
                key="mobile-nav-drawer"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-40 md:hidden border-b border-border bg-[#0a0a0a] px-4 py-4 space-y-2.5 shadow-2xl transform-gpu will-change-transform"
              >
                {/* Quick search button inside drawer */}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setSearchOpen(true)
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl border border-border bg-surface-2/80 hover:bg-surface-2 hover:border-[#a7f432]/40 text-muted-foreground text-xs font-medium mb-1 active:scale-[0.985] transition-all duration-200"
                >
                  <span className="flex items-center gap-2 text-foreground">
                    <Search className="w-3.5 h-3.5 text-[#a7f432]" />
                    <span className="truncate max-w-[200px]">{ui.searchPlaceholder}</span>
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-1 border border-border text-muted-foreground">
                    Find
                  </span>
                </button>

                <div className="space-y-1">
                  {navLinks.map(link => {
                    const Icon = link.icon
                    const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3.5 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 active:scale-[0.985] ${
                          active
                            ? 'text-[#a7f432] bg-[#a7f432]/10 font-semibold border-l-2 border-[#a7f432] pl-4 shadow-[0_0_15px_rgba(167,244,50,0.08)]'
                            : 'text-zinc-400 hover:text-white hover:bg-surface-2'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 transition-colors ${active ? 'text-[#a7f432]' : 'text-zinc-400'}`} />
                        <span>{link.name}</span>
                      </Link>
                    )
                  })}

                  {/* TLink Mobile Drawer Entry */}
                  <a
                    href="https://tlink.bond"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium text-foreground bg-surface-2 border border-border/80 hover:border-lime/60 transition-all duration-200 mt-2 active:scale-[0.985]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                      <span>TLink URL Shortener</span>
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">tlink.bond ↗</span>
                  </a>

                  {/* Mobile Language Switcher */}
                  <LanguageSwitcher variant="mobile" />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  )
}

