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
      className="group relative flex flex-col justify-between p-5 rounded-xl border border-white/[0.08] hover:border-white/20 bg-[#0d0e12] hover:bg-[#13151b] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-200 ease-out active:scale-[0.985]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase font-medium tracking-wider text-zinc-400 px-2 py-0.5 rounded-md bg-[#14161d] border border-white/10">
            {tool.primaryCategory}
          </span>
          {tool.isFeatured && (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-medium text-zinc-300 bg-[#14161d] px-2 py-0.5 rounded-md border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
              <span>Popular</span>
            </span>
          )}
        </div>

        <h3 className="font-semibold text-sm sm:text-base text-zinc-100 group-hover:text-white transition-colors duration-200 flex items-center justify-between">
          <span className="truncate pr-2">{tool.name}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
        </h3>

        <p className="text-xs leading-relaxed text-zinc-400 mt-2 line-clamp-2">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-500">
        <span className="capitalize font-mono text-[10px] tracking-wider text-zinc-400">{tool.engine} engine</span>
        <span className="font-mono text-xs font-medium text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-200">
          Open tool &rarr;
        </span>
      </div>
    </Link>
  )
}

export default ToolCard
