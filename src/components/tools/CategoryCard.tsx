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
import { Locale } from '@/lib/i18n/config'
import { CATEGORY_LOCALIZED } from '@/lib/i18n/translations'

interface CategoryCardProps {
  category: CategoryItem
  locale?: Locale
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

export function CategoryCard({ category, locale = 'en' }: CategoryCardProps) {
  const Icon = ICON_MAP[category.iconName] || Calculator
  const toolCount = getToolsByCategory(category.id).length
  const localized = locale !== 'en' ? CATEGORY_LOCALIZED[category.id]?.[locale] : null
  const name = localized?.name || category.name
  const description = localized?.description || category.description
  const href = locale !== 'en' ? `/${locale}/category/${category.slug}` : `/category/${category.slug}`

  return (
    <Link
      href={href}
      className="group relative flex flex-col justify-between p-6 rounded-2xl border border-border/80 bg-[#0a0a0a] hover:bg-[#0f1f16]/30 hover:border-[#a7f432]/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(167,244,50,0.06)] transition-all duration-300 ease-out active:scale-[0.985]"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border/80 flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-lime/40 group-hover:scale-105 transition-all duration-300 ease-out">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-secondary text-muted-foreground border border-border/60 group-hover:border-[#a7f432]/30 group-hover:text-foreground transition-colors duration-200">
            {toolCount} tools
          </span>
        </div>

        <h3 className="text-base font-semibold text-foreground group-hover:text-white transition-colors duration-200">
          {name}
        </h3>

        <p className="text-xs leading-relaxed text-muted-foreground mt-2 line-clamp-2">
          {description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-[#a7f432] transition-colors duration-200">
        <span>Browse category</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300 ease-out" />
      </div>
    </Link>
  )
}

export default CategoryCard
