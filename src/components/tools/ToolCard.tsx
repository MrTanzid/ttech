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
      className="group relative flex flex-col justify-between p-5 rounded-2xl border border-white/[0.08] hover:border-[#a7f432]/40 bg-[#0a0a0a] hover:bg-[#0d140e] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.5),0_0_24px_rgba(167,244,50,0.07)] transition-all duration-250 ease-out active:scale-[0.985]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase font-medium tracking-wider text-muted-foreground px-2 py-0.5 rounded-md bg-surface-2 border border-border/60">
            {tool.primaryCategory}
          </span>
          {tool.isFeatured && (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-medium text-foreground bg-surface-2 px-2 py-0.5 rounded-md border border-border/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
              <span>Popular</span>
            </span>
          )}
        </div>

        <h3 className="font-semibold text-sm sm:text-base text-foreground transition-colors flex items-center justify-between">
          <span className="group-hover:text-white transition-colors duration-200">{tool.name}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-[#a7f432] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250 ease-out shrink-0 ml-1" />
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="capitalize font-mono text-[10px] tracking-wider text-muted-foreground/80">{tool.engine} engine</span>
        <span className="font-mono text-xs font-medium text-muted-foreground group-hover:text-[#a7f432] group-hover:translate-x-0.5 transition-all duration-200">
          Open tool &rarr;
        </span>
      </div>
    </Link>
  )
}

export default ToolCard
