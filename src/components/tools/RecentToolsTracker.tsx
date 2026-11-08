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
  } catch (err) {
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
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-lime" />
          <h2 className="text-sm font-semibold tracking-tight text-foreground uppercase tracking-wider font-mono">
            Recently Used Tools
          </h2>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem('ttech_recent_tools')
            setRecentTools([])
          }}
          className="text-xs text-muted-foreground hover:text-white transition-colors"
        >
          Clear history
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {recentTools.map(tool => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="flex items-center justify-between p-3 rounded-xl border border-border/80 bg-[#0a0a0a] hover:bg-[#0f1f16]/30 hover:border-[#a7f432]/40 hover:shadow-[0_4px_20px_rgba(167,244,50,0.06)] hover:-translate-y-0.5 transition-all duration-200 group active:scale-[0.985]"
          >
            <div className="min-w-0 pr-2">
              <p className="text-xs font-medium text-foreground group-hover:text-white transition-colors truncate">
                {tool.name}
              </p>
              <p className="text-[10px] text-muted-foreground truncate uppercase font-mono mt-0.5">
                {tool.primaryCategory}
              </p>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-0.5 group-hover:text-[#a7f432] transition-all duration-200 shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  )
}
