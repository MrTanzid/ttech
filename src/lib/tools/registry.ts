import { ToolItem } from './types'
import { CALCULATOR_TOOLS } from './data/calculators'
import { DATETIME_TOOLS } from './data/datetime'
import { TEXT_TOOLS } from './data/text'
import { PDF_TOOLS } from './data/pdf'
import { IMAGE_TOOLS } from './data/image'
import { FILE_TOOLS } from './data/file'
import { DEVELOPER_TOOLS } from './data/developer'
import { UNIT_TOOLS } from './data/unit'
import { GENERATOR_TOOLS } from './data/generator'
import { SEO_TOOLS } from './data/seo'
import { BUSINESS_TOOLS } from './data/business'
import { EDUCATION_TOOLS } from './data/education'
import { EVERYDAY_TOOLS } from './data/everyday'
import { SOCIAL_TOOLS } from './data/social'
import { SECURITY_TOOLS } from './data/security'

// Raw aggregation of all tool definitions
const RAW_TOOL_COLLECTIONS: ToolItem[][] = [
  CALCULATOR_TOOLS,
  DATETIME_TOOLS,
  TEXT_TOOLS,
  PDF_TOOLS,
  IMAGE_TOOLS,
  FILE_TOOLS,
  DEVELOPER_TOOLS,
  UNIT_TOOLS,
  GENERATOR_TOOLS,
  SEO_TOOLS,
  BUSINESS_TOOLS,
  EDUCATION_TOOLS,
  EVERYDAY_TOOLS,
  SOCIAL_TOOLS,
  SECURITY_TOOLS
]

// Deduplicate canonical tools by slug while merging category associations
const toolsMap = new Map<string, ToolItem>()

for (const collection of RAW_TOOL_COLLECTIONS) {
  for (const item of collection) {
    if (toolsMap.has(item.slug)) {
      const existing = toolsMap.get(item.slug)!
      // Merge categories without duplicates
      const mergedCategories = Array.from(new Set([...existing.categories, ...item.categories]))
      const mergedKeywords = Array.from(new Set([...existing.keywords, ...item.keywords]))
      const mergedRelated = Array.from(new Set([...existing.relatedSlugs, ...item.relatedSlugs]))

      toolsMap.set(item.slug, {
        ...existing,
        categories: mergedCategories,
        keywords: mergedKeywords,
        relatedSlugs: mergedRelated,
        longDescription:
          (item.longDescription?.length || 0) > (existing.longDescription?.length || 0)
            ? item.longDescription
            : existing.longDescription,
        formula: existing.formula || item.formula,
        limitations: existing.limitations || item.limitations,
        howToUse: existing.howToUse?.length ? existing.howToUse : item.howToUse,
        examples: existing.examples?.length ? existing.examples : item.examples,
        faqs: existing.faqs?.length ? existing.faqs : item.faqs,
        seoTitle: existing.seoTitle || item.seoTitle,
        targetKeyword: existing.targetKeyword || item.targetKeyword,
        noindex: existing.noindex ?? item.noindex,
        popularity: Math.max(existing.popularity || 0, item.popularity || 0),
        isFeatured: existing.isFeatured || item.isFeatured
      })
    } else {
      toolsMap.set(item.slug, {
        ...item,
        categories: Array.from(new Set([item.primaryCategory, ...item.categories]))
      })
    }
  }
}

export const ALL_TOOLS: ToolItem[] = Array.from(toolsMap.values())
export const TOOL_SLUG_MAP = toolsMap

export function getAllTools(): ToolItem[] {
  return ALL_TOOLS
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return toolsMap.get(slug)
}

export function getToolsByCategory(categorySlugOrId: string): ToolItem[] {
  return ALL_TOOLS.filter(tool =>
    tool.primaryCategory === categorySlugOrId ||
    tool.categories.includes(categorySlugOrId)
  )
}

export function getFeaturedTools(): ToolItem[] {
  return ALL_TOOLS.filter(t => t.isFeatured).slice(0, 12)
}

export function getPopularTools(limit: number = 12): ToolItem[] {
  return [...ALL_TOOLS].sort((a, b) => (b.popularity || 0) - (a.popularity || 0)).slice(0, limit)
}

export function getRecentTools(slugs: string[]): ToolItem[] {
  if (!slugs || slugs.length === 0) return []
  return slugs
    .map(slug => toolsMap.get(slug))
    .filter((tool): tool is ToolItem => Boolean(tool))
}

export function getRelatedTools(toolOrSlug: ToolItem | string, limit: number = 6): ToolItem[] {
  const tool = typeof toolOrSlug === 'string' ? toolsMap.get(toolOrSlug) : toolOrSlug
  if (!tool) return []
  const result: ToolItem[] = []
  const addedSlugs = new Set<string>([tool.slug])

  // First add explicitly related slugs
  for (const relSlug of tool.relatedSlugs) {
    const relTool = toolsMap.get(relSlug)
    if (relTool && !addedSlugs.has(relSlug)) {
      result.push(relTool)
      addedSlugs.add(relSlug)
      if (result.length >= limit) return result
    }
  }

  // Next add tools from same primary category
  const sameCatTools = getToolsByCategory(tool.primaryCategory)
  for (const catTool of sameCatTools) {
    if (!addedSlugs.has(catTool.slug)) {
      result.push(catTool)
      addedSlugs.add(catTool.slug)
      if (result.length >= limit) return result
    }
  }

  return result.slice(0, limit)
}

export function searchTools(query: string, categoryId?: string): ToolItem[] {
  const clean = query.trim().toLowerCase()
  if (!clean && !categoryId) return ALL_TOOLS

  return ALL_TOOLS.filter(tool => {
    // Check category filter if provided
    if (categoryId && categoryId !== 'all') {
      const inCat = tool.primaryCategory === categoryId || tool.categories.includes(categoryId)
      if (!inCat) return false
    }

    if (!clean) return true

    // Search matching: name exact, name contains, keywords, description, engine
    const nameMatch = tool.name.toLowerCase().includes(clean)
    const descMatch = tool.description.toLowerCase().includes(clean)
    const keywordMatch = tool.keywords.some(k => k.toLowerCase().includes(clean))
    const engineMatch = tool.engine.toLowerCase().includes(clean)

    if (nameMatch || descMatch || keywordMatch || engineMatch) return true

    const words = clean.split(/\s+/).filter(Boolean)
    if (words.length > 1) {
      return words.every(w =>
        tool.name.toLowerCase().includes(w) ||
        tool.keywords.some(k => k.toLowerCase().includes(w)) ||
        tool.description.toLowerCase().includes(w)
      )
    }

    return false
  })
}

export function getTotalToolCount(): number {
  return ALL_TOOLS.length
}

