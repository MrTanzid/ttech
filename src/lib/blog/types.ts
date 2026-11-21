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

export interface BlogContentSection {
  id: string
  title: string
  paragraphs: string[]
  codeSnippet?: BlogCodeSnippet
  callout?: BlogCallout
  table?: BlogTable
  bulletPoints?: string[]
}

export interface BlogFAQ {
  question: string
  answer: string
}

export interface BlogCitation {
  title: string
  organization: string
  url: string
  year?: string
  note?: string
}

export interface BlogReviewer {
  name: string
  role: string
  credentials: string
  date: string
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
    bio?: string
    credentials?: string
  }
  reviewer?: BlogReviewer
  publishedAt: string
  updatedAt: string
  readingTime: string
  category: 'Calculators' | 'PDF & Files' | 'SEO & Domains' | 'Developer & Data' | 'Privacy & Security' | 'Everyday Math'
  targetKeywords: string[]
  searchQuestionsAnswered: string[]
  relatedToolSlugs: string[]
  tableOfContents: BlogTableOfContentsItem[]
  contentSections: BlogContentSection[]
  faqs: BlogFAQ[]
  citations?: BlogCitation[]
  methodology?: string
  standardsCompliance?: string[]
}

