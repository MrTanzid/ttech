'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { History, ArrowRight } from 'lucide-react'
import { getRecentTools } from '@/lib/tools/registry'
import { ToolItem } from '@/lib/tools/types'

export function recordRecentTool(slug: string) {
  if (typeof window === 'undefined') return
  try {
    const raw = localStorage.getItem('ttech_recent_tools')
    let list: string[] = raw ? JSON.parse(raw) : []
    list = [slug, ...list.filter(s => s !== slug)].slice(0, 8)
    localStorage.setItem('ttech_recent_tools', JSON.stringify(list))
  } catch {
    // Ignore localStorage errors
  }
}

export default function RecentToolsSection() {
  const [recentTools, setRecentTools] = useState<ToolItem[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem('ttech_recent_tools')
      if (raw) {
        const slugs: string[] = JSON.parse(raw)
        const tools = getRecentTools(slugs)
        setRecentTools(tools)
      }
    } catch {
      // Ignore
    }
  }, [])

  if (recentTools.length === 0) return null

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-primary" />
          <h2 className="text-xs sm:text-sm font-semibold text-foreground uppercase tracking-wider font-mono">
            Recently Used Tools
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            localStorage.removeItem('ttech_recent_tools')
            setRecentTools([])
          }}
          className="no-min-h text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded"
        >
          Clear history
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {recentTools.map(tool => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="workbench-card flex items-center justify-between p-3.5 rounded-xl border border-border bg-surface-1 group"
          >
            <div className="min-w-0 pr-2">
              <p className="text-sm sm:text-xs font-medium text-foreground group-hover:text-primary transition-colors truncate">
                {tool.name}
              </p>
              <p className="text-[11px] text-muted-foreground truncate font-mono mt-0.5">
                {tool.primaryCategory.replace(/-/g, ' ')}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  )
}
