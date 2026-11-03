export interface BlogTableOfContentsItem {
  id: string
  title: string
}

export interface BlogCallout {
  type: 'tip' | 'warning' | 'note' | 'formula'
  title: string
  text: string
}

export interface BlogCodeSnippet {
  language: string
  code: string
  caption?: string
}

export interface BlogTable {
  headers: string[]
  rows: string[][]
}

export interface BlogImage {
  url: string
  alt: string
  caption?: string
}

export interface BlogContentSection {
  id: string
  title: string
  paragraphs: string[]
  image?: BlogImage
  codeSnippet?: BlogCodeSnippet
  callout?: BlogCallout
  table?: BlogTable
  bulletPoints?: string[]
}

export interface BlogFAQ {
  question: string
  answer: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  subtitle: string
  excerpt: string
  author: {
    name: string
    role: string
    avatar?: string
  }
  publishedAt: string
  updatedAt: string
  readingTime: string
  category: 'Calculators' | 'PDF & Files' | 'SEO & Domains' | 'Developer & Data' | 'Privacy & Security' | 'Everyday Math'
  heroImage?: BlogImage
  targetKeywords: string[]
  searchQuestionsAnswered: string[]
  relatedToolSlugs: string[]
  tableOfContents: BlogTableOfContentsItem[]
  contentSections: BlogContentSection[]
  faqs: BlogFAQ[]
}

