'use client'

import React from 'react'
import { ToolItem } from '@/lib/tools/types'
import { ExternalLink } from 'lucide-react'
import { ToolEngineLoader } from './ToolEngineLoader'

export function EmbedEngineRenderer({ tool }: { tool: ToolItem }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between p-3 sm:p-5">
      {/* Tool Interactive Engine (dynamically loaded per engine) */}
      <div className="w-full flex-1">
        <ToolEngineLoader tool={tool} />
      </div>

      {/* Powered by TTech Attribution Flywheel */}
      <footer className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-mono text-muted-foreground">
        <span className="truncate max-w-[200px] sm:max-w-xs">{tool.name}</span>
        <a
          href={`https://www.ttech.bond/tools/${tool.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-lime hover:underline font-medium text-[11px] sm:text-xs"
        >
          <span>Powered by TTech Tools</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </footer>
    </div>
  )
}
