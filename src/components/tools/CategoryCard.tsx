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
      className="workbench-card category-card group relative flex flex-col justify-between p-6 rounded-xl border border-border bg-surface-1"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-medium tabular-nums px-2 py-0.5 rounded-md bg-surface-2 text-muted-foreground border border-border/70">
            {toolCount} tools
          </span>
        </div>

        <h3 className="text-base font-semibold text-foreground">
          {category.name}
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
        <span>Browse category</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </Link>
  )
}

export default CategoryCard
