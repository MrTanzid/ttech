'use client'

import React, { useState, useRef, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { SUPPORTED_LOCALES, LOCALES_META, Locale, DEFAULT_LOCALE } from '@/lib/i18n/config'

interface LanguageSwitcherProps {
  variant?: 'header' | 'mobile'
}

export default function LanguageSwitcher({ variant = 'header' }: LanguageSwitcherProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Detect current active locale from pathname
  const segments = pathname.split('/').filter(Boolean)
  const firstSegment = segments[0] as Locale
  const currentLocale: Locale = (SUPPORTED_LOCALES.includes(firstSegment) && firstSegment !== DEFAULT_LOCALE)
    ? firstSegment
    : DEFAULT_LOCALE

  const currentMeta = LOCALES_META[currentLocale]

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelectLocale = (targetLocale: Locale) => {
    setIsOpen(false)
    if (targetLocale === currentLocale) return

    // Strip current locale prefix if present
    let cleanPath = pathname.replace(/^\/(es|ja|fr|de|pt|ko|it)(\/|$)/, '$2')
    if (!cleanPath.startsWith('/')) {
      cleanPath = `/${cleanPath}`
    }

    let targetUrl = cleanPath
    if (targetLocale !== DEFAULT_LOCALE) {
      targetUrl = `/${targetLocale}${cleanPath === '/' ? '' : cleanPath}`
    }

    router.push(targetUrl)
  }

  if (variant === 'mobile') {
    return (
      <div className="space-y-2 pt-2 border-t border-border/60">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground font-mono">
          <Globe className="w-3.5 h-3.5 text-lime" />
          <span>Language / Idioma:</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {SUPPORTED_LOCALES.map(loc => {
            const meta = LOCALES_META[loc]
            const isSelected = loc === currentLocale
            return (
              <button
                key={loc}
                type="button"
                onClick={() => handleSelectLocale(loc)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-[#a7f432]/10 text-[#a7f432] border border-[#a7f432]/30 font-semibold'
                    : 'bg-surface-2/60 text-zinc-300 hover:text-white border border-border/60 hover:bg-surface-2'
                }`}
              >
                <span>{meta.flag}</span>
                <span className="truncate">{meta.nativeName}</span>
                {isSelected && <Check className="w-3 h-3 text-[#a7f432] ml-auto shrink-0" />}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Select website language"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-border/80 bg-surface-2/70 hover:bg-surface-2 hover:border-[#a7f432]/40 text-xs font-medium text-foreground transition-all duration-200 active:scale-95"
      >
        <Globe className="w-3.5 h-3.5 text-[#a7f432]" />
        <span className="hidden sm:inline-block font-mono text-[11px]">{currentMeta.flag}</span>
        <span className="hidden sm:inline-block font-medium">{currentMeta.nativeName}</span>
        <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#0a0a0a] border border-[#222222] shadow-[0_12px_40px_rgba(0,0,0,0.8)] py-1.5 z-50 divide-y divide-[#1a1a1a] animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-zinc-500 font-mono">
            Select Language
          </div>
          <div className="py-1">
            {SUPPORTED_LOCALES.map(loc => {
              const meta = LOCALES_META[loc]
              const isSelected = loc === currentLocale
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => handleSelectLocale(loc)}
                  className={`w-full flex items-center justify-between px-3.5 py-2 text-xs transition-colors text-left ${
                    isSelected
                      ? 'bg-[#0f1f16] text-[#a7f432] font-semibold'
                      : 'text-zinc-300 hover:text-white hover:bg-[#141414]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{meta.flag}</span>
                    <span>{meta.nativeName}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">({meta.code.toUpperCase()})</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#a7f432] shrink-0" />}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

