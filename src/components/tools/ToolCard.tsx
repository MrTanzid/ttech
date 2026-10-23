import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

interface ToolCardProps {
  tool: ToolItem
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex flex-col justify-between p-5 rounded-xl border border-border bg-card text-card-foreground hover:border-jade/60 dark:hover:border-lime/40 dark:hover:shadow-[0_0_20px_rgba(167,244,50,0.08)] transition-all duration-200 active:scale-[0.99]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase font-medium tracking-wider text-muted-foreground px-2 py-0.5 rounded-md bg-secondary border border-border/60">
            {tool.primaryCategory}
          </span>
          {tool.isFeatured && (
            <span className="flex items-center gap-1 text-[10px] font-medium text-foreground bg-secondary px-1.5 py-0.5 rounded-md border border-border">
              <Sparkles className="w-3 h-3 text-lime" /> Popular
            </span>
          )}
        </div>

        <h3 className="font-semibold text-sm sm:text-base text-foreground transition-colors flex items-center justify-between">
          <span className="group-hover:text-foreground transition-colors">{tool.name}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-lime group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-1" />
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="capitalize font-mono">{tool.engine} engine</span>
        <span className="font-medium text-muted-foreground group-hover:text-lime transition-colors">
          Use Tool &rarr;
        </span>
      </div>
    </Link>
  )
}

export default ToolCard
