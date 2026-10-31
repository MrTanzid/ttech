import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'
import { Locale } from '@/lib/i18n/config'
import { getLocalizedTool } from '@/lib/i18n/translations'

interface ToolCardProps {
  tool: ToolItem
  locale?: Locale
}

export function ToolCard({ tool, locale = 'en' }: ToolCardProps) {
  const localized = locale !== 'en' ? getLocalizedTool(tool, locale) : null
  const name = localized?.name || tool.name
  const description = localized?.description || tool.description
  const href = locale !== 'en' ? `/${locale}/tools/${tool.slug}` : `/tools/${tool.slug}`

  return (
    <Link
      href={href}
      className="group relative flex flex-col justify-between p-5 rounded-2xl border border-border/70 bg-[#0a0a0a] hover:bg-[#0f1f16]/30 hover:border-[#a7f432]/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(167,244,50,0.06)] transition-all duration-300 ease-out active:scale-[0.985]"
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
          <span className="group-hover:text-white transition-colors duration-200">{name}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-[#a7f432] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 ease-out shrink-0 ml-1" />
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="capitalize font-mono">{tool.engine} engine</span>
        <span className="font-medium text-muted-foreground group-hover:text-[#a7f432] group-hover:translate-x-0.5 transition-all duration-200">
          Use Tool &rarr;
        </span>
      </div>
    </Link>
  )
}

export default ToolCard
