import { CategoryItem } from './types'

export type { CategoryItem, CategoryItem as ToolCategory } from './types'

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'calculators',
    name: 'Calculator Tools',
    shortTitle: 'Calculator Tools',
    slug: 'calculators',
    description: 'Precision calculators for math, personal finance, loans, mortgages, investments, health, and fitness metrics.',
    iconName: 'Calculator',
    gradient: 'from-blue-600 to-indigo-600',
    accentColor: 'text-blue-500',
    featuredTools: ['percentage-calculator', 'mortgage-calculator', 'compound-interest-calculator', 'bmi-calculator']
  },
  {
    id: 'date-time',
    name: 'Date, Time and Age Tools',
    shortTitle: 'Date & Time Tools',
    slug: 'date-time',
    description: 'Calculate ages, business days, work hours, overtime, time duration between dates, and world timezone conversions.',
    iconName: 'Calendar',
    gradient: 'from-amber-500 to-orange-600',
    accentColor: 'text-amber-500',
    featuredTools: ['age-calculator', 'date-difference-calculator', 'business-days-calculator', 'time-zone-converter']
  },
  {
    id: 'text-writing',
    name: 'Text and Writing Tools',
    shortTitle: 'Text & Writing Tools',
    slug: 'text-writing',
    description: 'Format, clean, count, sort, and inspect text. Analyze word counts, convert cases, detect diffs, and generate placeholder copy.',
    iconName: 'FileText',
    gradient: 'from-emerald-500 to-teal-600',
    accentColor: 'text-emerald-500',
    featuredTools: ['word-counter', 'text-case-converter', 'text-diff-checker', 'lorem-ipsum-generator']
  },
  {
    id: 'pdf-documents',
    name: 'PDF and Document Tools',
    shortTitle: 'PDF & Document Tools',
    slug: 'pdf-documents',
    description: 'Merge, split, compress, watermark, rotate, protect, and convert PDF documents directly in your web browser securely.',
    iconName: 'FileCode',
    gradient: 'from-red-500 to-rose-600',
    accentColor: 'text-red-500',
    featuredTools: ['pdf-merger', 'pdf-splitter', 'pdf-compressor', 'jpg-to-pdf-converter']
  },
  {
    id: 'image-tools',
    name: 'Image Tools',
    shortTitle: 'Image Tools',
    slug: 'image-tools',
    description: 'Compress, resize, crop, filter, convert formats, extract colors, inspect EXIF metadata, and generate social media images.',
    iconName: 'Image',
    gradient: 'from-purple-500 to-pink-600',
    accentColor: 'text-purple-500',
    featuredTools: ['image-compressor', 'image-resizer', 'image-format-converter', 'color-picker-from-image']
  },
  {
    id: 'file-conversion',
    name: 'File Conversion and Compression',
    shortTitle: 'File Conversion Tools',
    slug: 'file-conversion',
    description: 'Extract and build ZIP archives, convert CSV, JSON, XML, Markdown, HTML, images, and inspect file hashes and MIME types.',
    iconName: 'Archive',
    gradient: 'from-cyan-500 to-blue-600',
    accentColor: 'text-cyan-500',
    featuredTools: ['zip-file-creator', 'csv-to-json-converter', 'markdown-to-html-converter', 'file-hash-generator']
  },
  {
    id: 'developer-tools',
    name: 'Developer Tools',
    shortTitle: 'Developer Tools',
    slug: 'developer-tools',
    description: 'Essential utilities for programmers: code formatters, validators, regex testing, encoders, JWT decoder, and token generators.',
    iconName: 'Code',
    gradient: 'from-indigo-500 to-violet-600',
    accentColor: 'text-indigo-500',
    featuredTools: ['json-formatter', 'base64-encoder', 'jwt-decoder', 'regex-tester']
  },
  {
    id: 'unit-converters',
    name: 'Unit and Measurement Converters',
    shortTitle: 'Unit Converters',
    slug: 'unit-converters',
    description: 'Instant conversions for length, weight, temperature, cooking, speed, pressure, energy, and US Customary to Metric units.',
    iconName: 'ArrowLeftRight',
    gradient: 'from-emerald-600 to-green-700',
    accentColor: 'text-emerald-500',
    featuredTools: ['length-converter', 'weight-converter', 'temperature-converter', 'cooking-measurement-converter']
  },
  {
    id: 'generators',
    name: 'QR Codes, Passwords and Generators',
    shortTitle: 'Generators & QR Tools',
    slug: 'generators',
    description: 'Generate high-resolution QR codes, barcodes, cryptographically secure passwords, random data, and CSS styles.',
    iconName: 'QrCode',
    gradient: 'from-yellow-500 to-amber-600',
    accentColor: 'text-yellow-500',
    featuredTools: ['qr-code-generator', 'password-generator', 'barcode-generator', 'css-box-shadow-generator']
  },
  {
    id: 'seo-website',
    name: 'SEO and Website Tools',
    shortTitle: 'SEO & Website Tools',
    slug: 'seo-website',
    description: 'Inspect meta tags, preview Google SERP snippets, analyze keyword density, generate sitemaps, and test site headers.',
    iconName: 'Globe',
    gradient: 'from-teal-500 to-cyan-600',
    accentColor: 'text-teal-500',
    featuredTools: ['meta-title-checker', 'serp-snippet-preview-tool', 'keyword-density-checker', 'robots-txt-tester']
  },
  {
    id: 'business-work',
    name: 'Business and Work Tools',
    shortTitle: 'Business & Work Tools',
    slug: 'business-work',
    description: 'Generate invoices, receipts, quotes, calculate profit margins, break-even thresholds, freelance rates, and billable hours.',
    iconName: 'Briefcase',
    gradient: 'from-sky-500 to-indigo-600',
    accentColor: 'text-sky-500',
    featuredTools: ['invoice-generator', 'receipt-generator', 'profit-margin-calculator', 'freelance-rate-calculator']
  },
  {
    id: 'education',
    name: 'Student and Education Tools',
    shortTitle: 'Education & Student Tools',
    slug: 'education',
    description: 'Calculate GPA, weighted grades, exam scores, format citations in APA/MLA, study with Pomodoro timers and flashcards.',
    iconName: 'GraduationCap',
    gradient: 'from-violet-500 to-purple-600',
    accentColor: 'text-violet-500',
    featuredTools: ['gpa-calculator', 'weighted-grade-calculator', 'pomodoro-timer', 'citation-generator']
  },
  {
    id: 'everyday-life',
    name: 'Everyday Life Tools',
    shortTitle: 'Everyday Life Tools',
    slug: 'everyday-life',
    description: 'Split bills, calculate tips, estimate fuel costs, plan home renovation supplies, scale recipes, and manage pet ages.',
    iconName: 'Home',
    gradient: 'from-orange-500 to-rose-600',
    accentColor: 'text-orange-500',
    featuredTools: ['tip-calculator', 'split-bill-calculator', 'fuel-cost-calculator', 'paint-calculator']
  },
  {
    id: 'social-media',
    name: 'Social Media and Content Tools',
    shortTitle: 'Social Media Tools',
    slug: 'social-media',
    description: 'Resize assets for YouTube, Instagram, TikTok, and LinkedIn. Generate hashtags, captions, and track character limits.',
    iconName: 'Share2',
    gradient: 'from-pink-500 to-rose-500',
    accentColor: 'text-pink-500',
    featuredTools: ['youtube-thumbnail-resizer', 'instagram-image-resizer', 'x-post-character-counter', 'hashtag-generator']
  },
  {
    id: 'privacy-security',
    name: 'Privacy and Security Tools',
    shortTitle: 'Privacy & Security Tools',
    slug: 'privacy-security',
    description: 'Evaluate password strength, encrypt and decrypt text, calculate IP subnets, scrub image metadata, and compute hashes.',
    iconName: 'ShieldCheck',
    gradient: 'from-emerald-500 to-teal-700',
    accentColor: 'text-emerald-500',
    featuredTools: ['password-strength-checker', 'text-encryption-tool', 'file-hash-checker', 'subnet-calculator']
  }
]

export const CATEGORY_MAP = new Map(CATEGORIES.map(c => [c.id, c]))
export const CATEGORY_SLUG_MAP = new Map(CATEGORIES.map(c => [c.slug, c]))

export function getCategoryById(id: string): CategoryItem | undefined {
  return CATEGORY_MAP.get(id)
}

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORY_SLUG_MAP.get(slug)
}
