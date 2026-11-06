'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Wrench,
  Search,
  Menu,
  X,
  Layers,
  BookOpen,
  Info
} from 'lucide-react'
import Logo from '@/components/brand/Logo'
import GlobalSearchModal from '../search/GlobalSearchModal'

export default function Header() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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
    { name: 'Home', href: '/', icon: Home },
    { name: 'Tools', href: '/tools', icon: Wrench },
    { name: 'Categories', href: '/categories', icon: Layers },
    { name: 'Blog', href: '/blog', icon: BookOpen },
    { name: 'About', href: '/about', icon: Info }
  ]

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" aria-label="TTech Home" className="flex items-center group">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation & Actions */}
          <div className="hidden md:flex items-center gap-3">
            <nav className="flex items-center gap-1">
              {navLinks.map(link => {
                const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 flex items-center gap-2 ${
                      active
                        ? 'text-foreground bg-surface-2 border border-white/[0.08]'
                        : 'text-muted-foreground hover:text-foreground hover:bg-surface-2/60 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-lime' : 'text-muted-foreground'}`} />
                    <span>{link.name}</span>
                  </Link>
                )
              })}

              {/* TLink Ecosystem Pill */}
              <a
                href="https://tlink.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium text-foreground bg-surface-2 hover:bg-surface-3 border border-border hover:border-white/20 flex items-center gap-1.5 transition-colors group"
                title="TLink - Fast, Free URL Shortener & Link Management"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                <span>TLink</span>
                <span className="text-[10px] text-muted-foreground group-hover:text-foreground">↗</span>
              </a>
            </nav>

            {/* Quick Search Keycap Button */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools (Ctrl+K)"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-muted-foreground bg-surface-1 hover:bg-surface-2 border border-border hover:border-white/20 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 rounded border border-white/10 bg-surface-2 text-[10px] text-zinc-400">
                Ctrl K
              </kbd>
            </button>
          </div>

          {/* Mobile Actions: Quick Search & Hamburger Menu */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Open search dialog"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground bg-surface-2 border border-border hover:border-white/20 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle mobile menu"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground bg-surface-2 border border-border hover:border-white/20 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Tap-to-dismiss Backdrop */}
              <motion.div
                key="mobile-nav-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 top-16 z-30 bg-black/80 md:hidden"
              />

              {/* Drawer */}
              <motion.div
                key="mobile-nav-drawer"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-40 md:hidden border-b border-border bg-surface-1 px-4 py-4 space-y-2.5"
              >
                {/* Quick search button inside drawer */}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setSearchOpen(true)
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-border bg-surface-2 hover:bg-surface-3 text-muted-foreground text-xs font-medium transition-colors"
                >
                  <span className="flex items-center gap-2 text-foreground">
                    <Search className="w-3.5 h-3.5 text-lime" />
                    <span>Search 433 tools</span>
                  </span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface-1 border border-border text-muted-foreground">
                    Ctrl K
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
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          active
                            ? 'text-foreground bg-surface-2 border-l-2 border-lime pl-3'
                            : 'text-muted-foreground hover:text-foreground hover:bg-surface-2'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-lime' : 'text-muted-foreground'}`} />
                        <span>{link.name}</span>
                      </Link>
                    )
                  })}

                  {/* TLink Mobile Drawer Entry */}
                  <a
                    href="https://tlink.bond"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-foreground bg-surface-2 border border-border hover:border-white/20 transition-colors mt-2"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                      <span>TLink URL Shortener</span>
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">tlink.bond ↗</span>
                  </a>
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
