export type ToolEngine =
  | 'calculator'
  | 'datetime'
  | 'text'
  | 'pdf'
  | 'image'
  | 'file'
  | 'developer'
  | 'unit'
  | 'generator'
  | 'seo'
  | 'business'
  | 'education'
  | 'everyday'
  | 'social'
  | 'security'

export interface ToolFAQ {
  question: string
  answer: string
}

export interface ToolExample {
  title: string
  input: string
  output: string
  explanation?: string
}

export interface ToolItem {
  id: string
  name: string
  slug: string
  primaryCategory: string
  categories: string[]
  description: string
  longDescription: string
  keywords: string[]
  engine: ToolEngine
  subType?: string
  relatedSlugs: string[]
  formula?: string
  limitations?: string
  howToUse?: string[]
  examples?: ToolExample[]
  faqs?: ToolFAQ[]
  seoTitle?: string
  targetKeyword?: string
  noindex?: boolean
  badge?: string
  popularity?: number
  isFeatured?: boolean
  isNew?: boolean
}

export interface CategoryItem {
  id: string
  name: string
  shortTitle?: string
  seoDescription?: string
  slug: string
  description: string
  iconName: string
  gradient: string
  accentColor: string
  featuredTools: string[]
}

