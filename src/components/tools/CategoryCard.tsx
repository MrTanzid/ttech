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
      className="group relative flex flex-col justify-between p-6 rounded-xl border border-white/[0.08] hover:border-white/20 bg-[#0d0e12] hover:bg-[#13151b] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-200 ease-out active:scale-[0.985]"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#14161d] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/25 transition-all duration-200">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-[#14161d] text-zinc-400 border border-white/10 group-hover:text-zinc-200 transition-colors duration-200">
            {toolCount} tools
          </span>
        </div>

        <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white transition-colors duration-200">
          {category.name}
        </h3>

        <p className="text-xs leading-relaxed text-zinc-400 mt-2 line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium text-zinc-400 group-hover:text-white transition-colors duration-200">
        <span>Browse category</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200 ease-out" />
      </div>
    </Link>
  )
}

export default CategoryCard
