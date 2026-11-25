'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { Search, ArrowUpRight, Shield, Code, Calculator, FileText } from 'lucide-react'

const GlobalSearchModal = dynamic(() => import('./GlobalSearchModal'), {
  ssr: false
})

interface HeroCommandLauncherProps {
  totalTools: number
}

const DOMAIN_TABS = [
  {
    id: 'privacy',
    label: 'AI & Privacy',
    icon: Shield,
    tools: [
      { name: 'SynthID Remover', hint: 'Strip AI watermarks locally', href: '/tools/synthid-remover' },
      { name: 'Password Generator', hint: 'CSPRNG keys & Diceware', href: '/tools/password-generator' },
      { name: 'Redact PDF', hint: 'Permanent local redaction', href: '/tools/redact-pdf' },
      { name: 'SHA-256 & Hash', hint: 'WebCrypto verification', href: '/tools/hash-generator' }
    ]
  },
  {
    id: 'developer',
    label: 'Developer',
    icon: Code,
    tools: [
      { name: 'JSON to Zod Schema', hint: 'AST-parsed z.object output', href: '/tools/json-to-zod-schema-generator' },
      { name: 'AI Token Counter', hint: 'Prompt cost & context estimate', href: '/tools/ai-prompt-token-counter' },
      { name: 'QR Code Reader', hint: 'Decode images in browser', href: '/tools/qr-code-reader' },
      { name: 'Cron Expression', hint: 'Schedule & next-run parser', href: '/tools/cron-expression-generator' }
    ]
  },
  {
    id: 'finance',
    label: 'Finance & Math',
    icon: Calculator,
    tools: [
      { name: 'Percentage Calculator', hint: 'Change, ratio, difference', href: '/tools/percentage-calculator' },
      { name: 'Mortgage Calculator', hint: 'P&I amortization schedule', href: '/tools/mortgage-calculator' },
      { name: 'US Paycheck', hint: 'Federal tax & take-home', href: '/tools/paycheck-calculator' },
      { name: 'Compound Interest', hint: 'Contributions & APY', href: '/tools/compound-interest-calculator' }
    ]
  },
  {
    id: 'files',
    label: 'PDF & Image',
    icon: FileText,
    tools: [
      { name: 'Compress PDF', hint: 'Local canvas & structure pass', href: '/tools/compress-pdf' },
      { name: 'WebP to JPG', hint: 'Batch image conversion', href: '/tools/webp-to-jpg-converter' },
      { name: 'Merge PDF', hint: 'Combine files client-side', href: '/tools/merge-pdf' },
      { name: 'SVG to JPG', hint: 'Rasterize vector artwork', href: '/tools/svg-to-jpg-converter' }
    ]
  }
] as const

export function HeroCommandLauncher({ totalTools }: HeroCommandLauncherProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeTabId, setActiveTabId] = useState<(typeof DOMAIN_TABS)[number]['id']>('privacy')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const activeTab = DOMAIN_TABS.find(t => t.id === activeTabId) || DOMAIN_TABS[0]

  return (
    <>
      <div className="space-y-4 sm:space-y-6 max-w-4xl mx-auto w-full">
        {/* Direct Command Palette Trigger */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label={`Search ${totalTools} tools`}
          className="group flex items-center justify-between w-full bg-surface-1 border border-border hover:border-primary/50 rounded-xl px-4 sm:px-5 py-3.5 text-left transition-colors"
        >
          <span className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors min-w-0">
            <Search className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm truncate">
              Search {totalTools} tools (PDF, calculator, JSON, image...)
            </span>
          </span>
          <kbd className="hidden sm:inline-flex items-center gap-1 bg-surface-2 border border-border px-2.5 py-1 rounded-md text-[11px] font-mono text-muted-foreground shrink-0">
            Ctrl + K
          </kbd>
        </button>

        {/* Focused 4-Domain Workbench Launcher (2x2 on narrow phones, flex row on sm+) */}
        <div className="rounded-2xl bg-surface-1 border border-border p-3 sm:p-4 space-y-3 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border pb-3">
            <div
              role="tablist"
              aria-label="Quick tool domains"
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 w-full sm:w-auto"
            >
              {DOMAIN_TABS.map(tab => {
                const Icon = tab.icon
                const isActive = tab.id === activeTabId
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground font-semibold'
                        : 'bg-surface-2 text-muted-foreground hover:text-foreground border border-border/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                )
              })}
            </div>
            <span className="hidden md:inline text-[11px] font-mono text-muted-foreground shrink-0">
              Zero server uploads
            </span>
          </div>

          <div role="tabpanel" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {activeTab.tools.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="workbench-card group p-3.5 rounded-xl bg-background border border-border flex items-center justify-between gap-2 min-h-[56px]"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-sm font-semibold text-foreground truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {item.hint}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {searchOpen && (
        <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  )
}
