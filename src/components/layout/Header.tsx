'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  Wrench,
  Menu,
  X,
  Layers,
  Info,
  BookOpen
} from 'lucide-react'
import Logo from '@/components/brand/Logo'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Lock body scroll and listen for Escape key when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleEsc)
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
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 pt-safe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" aria-label="TTech Home" className="flex items-center">
          <Logo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map(link => {
            const active = pathname === link.href || (link.href !== '/' && !!pathname?.startsWith(link.href))
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  active
                    ? 'text-primary bg-primary/10 border border-primary/30 font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-surface-2 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-primary' : 'text-muted-foreground'}`} />
                <span>{link.name}</span>
              </Link>
            )
          })}
        </nav>

        {/* Mobile Menu Trigger (44px+ touch target, zero navbar search clutter) */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="w-11 h-11 rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary bg-surface-1 border border-border hover:border-primary/40 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 top-16 z-30 bg-black/75 md:hidden"
          />

          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="fixed left-0 right-0 top-16 z-40 md:hidden border-b border-border bg-surface-1 px-4 py-3 pb-safe max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain shadow-2xl"
          >
            <div className="space-y-1">
              {navLinks.map(link => {
                const Icon = link.icon
                const active = pathname === link.href || (link.href !== '/' && !!pathname?.startsWith(link.href))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 min-h-[48px] rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'text-primary bg-primary/10 font-semibold border border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-surface-2'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span>{link.name}</span>
                  </Link>
                )
              })}
            </div>
          </nav>
        </>
      )}
    </header>
  )
}
