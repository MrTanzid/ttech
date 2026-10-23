'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Wrench,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Layers,
  Sparkles,
  Command,
  FileText,
  BookOpen
} from 'lucide-react'
import { useTheme } from './ThemeContext'
import Logo from '@/components/brand/Logo'
import GlobalSearchModal from '../search/GlobalSearchModal'

export default function Header() {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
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

  const navLinks = [
    { name: 'All Tools', href: '/tools', icon: Wrench },
    { name: 'Categories', href: '/categories', icon: Layers },
    { name: 'Guides & Blog', href: '/blog', icon: BookOpen },
    { name: 'About', href: '/about', icon: Sparkles }
  ]

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" aria-label="TTech Home" className="flex items-center group">
            <Logo size="md" />
          </Link>

          {/* Search Trigger Button */}
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search all tools"
            className="flex-1 max-w-md hidden md:flex items-center justify-between px-3.5 py-1.5 text-sm rounded-lg border border-border bg-surface-2/60 text-muted-foreground hover:border-zinc-400 dark:hover:border-zinc-700 hover:text-foreground hover:bg-surface-2 transition-all shadow-subtle"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-muted-foreground" />
              <span>Search 410 online tools...</span>
            </div>
            <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-mono text-muted-foreground bg-surface-1 rounded border border-border">
              <Command className="w-3 h-3" /> K
            </kbd>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => {
              const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    active
                      ? 'text-foreground bg-surface-2 font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-surface-2'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              )
            })}

            {/* TLink Ecosystem Pill */}
            <a
              href="https://tlink.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-2.5 py-1 rounded-lg text-xs font-mono font-medium text-foreground bg-surface-2 hover:bg-surface-3 border border-border/80 hover:border-lime/60 dark:hover:border-lime/60 flex items-center gap-1.5 transition-all group shadow-2xs"
              title="TLink - Fast, Free URL Shortener & Link Management"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span>TLink Shortener</span>
              <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">↗</span>
            </a>
          </nav>

          {/* Right Actions: Theme Toggle & Search on Mobile */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground bg-surface-2/60 border border-border/60 hover:bg-surface-2 transition-colors active:scale-95"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground bg-surface-2/60 border border-border/60 hover:bg-surface-2 transition-colors active:scale-95"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-700" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle mobile menu"
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground bg-surface-2/60 border border-border/60 hover:bg-surface-2 transition-colors active:scale-95"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border bg-card px-4 py-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-150 shadow-lg">
            {/* Quick search button inside drawer */}
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                setSearchOpen(true)
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-border bg-secondary/80 text-muted-foreground text-xs font-medium mb-1 active:scale-[0.99] transition-transform"
            >
              <span className="flex items-center gap-2 text-foreground">
                <Search className="w-3.5 h-3.5 text-muted-foreground" />
                <span>Search 410 tools...</span>
              </span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-card border border-border text-muted-foreground">
                Find
              </span>
            </button>

            <div className="space-y-1">
              {navLinks.map(link => {
                const Icon = link.icon
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'text-foreground bg-secondary font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-foreground/80 shrink-0" />
                    <span>{link.name}</span>
                  </Link>
                )
              })}

              {/* TLink Mobile Drawer Entry */}
              <a
                href="https://tlink.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium text-foreground bg-surface-2 border border-border/80 hover:border-lime/60 transition-colors mt-2"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                  <span>TLink URL Shortener</span>
                </span>
                <span className="text-xs text-muted-foreground font-mono">tlink.bond ↗</span>
              </a>
            </div>

            <div className="pt-3 border-t border-border flex justify-between items-center text-xs text-muted-foreground px-1">
              <span>Theme: <strong className="text-foreground font-medium">{theme === 'dark' ? 'Dark' : 'Light'}</strong></span>
              <button
                onClick={toggleTheme}
                className="text-foreground font-semibold px-3 py-1.5 rounded-lg bg-secondary border border-border/80 hover:bg-secondary/80 transition-colors"
              >
                Switch to {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  )
}

