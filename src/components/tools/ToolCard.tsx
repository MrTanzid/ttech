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
      className="group relative flex flex-col justify-between p-5 rounded-xl border border-border bg-surface-1 hover:bg-surface-2 hover:border-white/20 transition-colors duration-150 active:scale-[0.985]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded bg-surface-2 border border-border">
            {tool.primaryCategory.replace('-', ' ')}
          </span>
          {tool.isFeatured && (
            <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded bg-surface-2 border border-border">
              Featured
            </span>
          )}
        </div>

        <h3 className="font-medium text-sm sm:text-base text-foreground flex items-center justify-between">
          <span className="group-hover:text-white transition-colors">{tool.name}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 ml-1" />
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="font-mono text-muted-foreground/80">{tool.engine} engine</span>
        <span className="font-mono text-muted-foreground group-hover:text-foreground transition-colors">
          Open tool &rarr;
        </span>
      </div>
    </Link>
  )
}

export default ToolCard
