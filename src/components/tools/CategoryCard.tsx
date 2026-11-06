import React from 'react'
import Link from 'next/link'
import {
  Calculator,
  Calendar,
  FileText,
  FileCode,
  Image as ImageIcon,
  Archive,
  Code,
  ArrowLeftRight,
  QrCode,
  Globe,
  Briefcase,
  GraduationCap,
  Home,
  Share2,
  ShieldCheck,
  ArrowRight
} from 'lucide-react'
import { CategoryItem } from '@/lib/tools/types'
import { getToolsByCategory } from '@/lib/tools/registry'

interface CategoryCardProps {
  category: CategoryItem
}

const ICON_MAP: Record<string, React.ElementType> = {
  Calculator,
  Calendar,
  FileText,
  FileCode,
  Image: ImageIcon,
  Archive,
  Code,
  ArrowLeftRight,
  QrCode,
  Globe,
  Briefcase,
  GraduationCap,
  Home,
  Share2,
  ShieldCheck
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = ICON_MAP[category.iconName] || Calculator
  const toolCount = getToolsByCategory(category.id).length

  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-xl border border-border bg-surface-1 hover:bg-surface-2 hover:border-white/20 transition-colors duration-150 active:scale-[0.985]"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-9 h-9 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-muted-foreground group-hover:text-foreground transition-colors">
            <Icon className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-mono tabular-nums text-muted-foreground px-2 py-0.5 rounded bg-surface-2 border border-border">
            {toolCount} tools
          </span>
        </div>

        <h3 className="text-sm sm:text-base font-medium text-foreground group-hover:text-white transition-colors">
          {category.name}
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-border flex items-center justify-between text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors">
        <span>Browse category</span>
        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
      </div>
    </Link>
  )
}

export default CategoryCard
