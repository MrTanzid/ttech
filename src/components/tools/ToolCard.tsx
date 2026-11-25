import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

interface ToolCardProps {
  tool: ToolItem
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="workbench-card tool-card group relative flex flex-col justify-between p-5 rounded-xl border border-border bg-surface-1"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono font-medium text-muted-foreground px-2 py-0.5 rounded-md bg-surface-2 border border-border/70 truncate">
            {tool.primaryCategory.replace(/-/g, ' ')}
          </span>
          {tool.isFeatured && (
            <span className="text-[11px] font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/25 shrink-0">
              Featured
            </span>
          )}
        </div>

        <h3 className="font-semibold text-sm sm:text-base text-foreground flex items-center justify-between gap-2">
          <span className="truncate">{tool.name}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="font-mono text-muted-foreground/90">In-browser</span>
        <span className="font-mono text-xs font-medium text-foreground group-hover:text-primary transition-colors">
          Open &rarr;
        </span>
      </div>
    </Link>
  )
}

export default ToolCard
