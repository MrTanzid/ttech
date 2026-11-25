import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllPosts, getPostBySlug } from '@/lib/blog/posts'
import { getToolBySlug, getTotalToolCount } from '@/lib/tools/registry'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import {
  Clock, ArrowLeft, ArrowRight, CheckCircle2,
  AlertTriangle, Lightbulb, Calculator, HelpCircle, Wrench, BookOpen,
  ShieldCheck, ExternalLink, Award, FileCheck
} from 'lucide-react'
import { ReadingProgressBar } from '@/components/blog/ReadingProgressBar'
import { SharePageButtons } from '@/components/blog/SharePageButtons'
import { InteractiveBlogTable } from '@/components/blog/InteractiveBlogTable'
import { InteractiveTableOfContents } from '@/components/blog/InteractiveTableOfContents'

function renderTextWithLinks(text: string) {
  if (!text || typeof text !== 'string') return text
  const parts: React.ReactNode[] = []
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    const label = match[1]
    const href = match[2]
    const isInternal = href.startsWith('/') || href.startsWith('https://www.ttech.bond')
    parts.push(
      <Link
        key={`${match.index}-${href}`}
        href={href}
        className="text-primary underline underline-offset-4 hover:opacity-85 transition-opacity font-medium"
        target={isInternal ? undefined : '_blank'}
        rel={isInternal ? undefined : 'noopener noreferrer'}
      >
        {label}
      </Link>
    )
    lastIndex = linkRegex.lastIndex
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }
  return parts.length > 0 ? parts : text
}

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

const BLOG_SEO_TITLES: Record<string, string> = {
  'how-to-remove-synthid-watermark-guide': 'How to Remove SynthID Watermarks Guide',
  'beginners-guide-to-using-seo-tools-to-improve-website-rankings': 'How to Use SEO Tools to Improve Your Website Rankings',
  'how-long-will-my-money-last-calculator': 'How Long Will My Money Last? Drawdown Guide',
  'how-to-convert-word-docx-to-pdf-formatting-privacy-guide': 'Convert Word DOCX to PDF (Private & Free)',
  'how-to-convert-powerpoint-pptx-to-pdf-without-office-free-guide': 'Convert PowerPoint PPTX to PDF Online Free',
  'how-to-electronically-sign-pdf-free-without-adobe-guide': 'How to Sign a PDF Electronically for Free',
  'how-to-repair-corrupted-damaged-pdf-files-free-guide': 'How to Repair Corrupted PDF Files for Free',
  'how-to-delete-and-remove-pages-from-pdf-free-guide': 'How to Delete Pages from a PDF for Free',
  'how-to-convert-pdf-to-markdown-for-llms-chatgpt-guide': 'Convert PDF to Markdown for LLMs & AI',
  'how-to-permanently-redact-pdf-free-sanitize-sensitive-info': 'How to Permanently Redact a PDF for Free',
  'qr-code-error-correction-levels-explained-sizing-guide': 'QR Code Error Correction Guide (L, M, Q, H)',
  'profit-margin-vs-markup-formulas-difference-calculator': 'Profit Margin vs. Markup: Exact Formulas',
  'how-to-calculate-bmi-formula-metric-imperial-thresholds': 'How to Calculate BMI Accurately (Formulas)',
  'how-to-convert-hourly-to-salary-formulas-overtime-pto': 'Convert Hourly Wage to Salary (Formulas)',
  'how-to-calculate-sales-tax-tip-split-bills-guide': 'How to Calculate Sales Tax and Tips Easily',
  'base64-encoding-explained-binary-to-text-guide': 'Base64 Encoding Explained: Binary to Text',
  'how-to-calculate-business-days-turnaround-time-guide': 'How to Calculate Business Days and Deadlines',
  'how-to-calculate-weighted-gpa-high-school-college-guide': 'How to Calculate Weighted GPA (Formulas)',
  'webp-vs-png-vs-jpg-image-format-comparison-guide': 'WebP vs. PNG vs. JPG: Image Format Guide',
  'how-to-calculate-mortgage-payments': 'How to Calculate Mortgage Payments (Formula & PITI Guide)',
  'how-to-calculate-mortgage-payments-amortization-formula-guide': 'How to Calculate Mortgage Payments (Formula & PITI Guide)',
  'how-to-calculate-percentage-increase-decrease-formula-examples': 'Calculate Percentage Increase & Decrease',
  'how-to-compress-pdf-without-losing-quality-free-guide': 'How to Compress a PDF Without Quality Loss',
  'understanding-whois-domain-lookup-expiration-seo-guide': 'Understanding WHOIS Domain Data & Expirations',
  'how-to-format-validate-json-clean-data-guide': 'How to Format and Validate JSON Data Cleanly',
  'how-password-entropy-works-why-length-beats-complexity': 'How Password Entropy Works (Length vs Rules)',
  'compound-interest-formula-vs-simple-interest-guide': 'Compound Interest vs. Simple Interest Math',
  'kilograms-how-many-grams-conversion-guide': 'How Many Grams in a Kilogram? (kg to g Guide)',
  '70-kg-in-pounds-lbs-conversion-guide': '70 kg in Pounds (lbs): Exact Conversion Guide',
  'how-many-kg-per-pound-conversion-guide': 'How Many kg Per Pound? (lbs to kg Guide)',
  'top-10-free-online-tools-for-everyday-calculations-and-conversions': 'Top 10 Free Online Tools for Calculations',
  'essential-text-and-writing-tools-every-student-should-know': 'Essential Text & Writing Tools for Students',
  'how-to-use-client-side-pdf-tools-to-protect-your-privacy': 'How to Use Client-Side PDF Tools for Document Privacy',
  'step-by-step-guide-to-creating-custom-qr-codes-for-your-business': 'Custom QR Codes for Your Business: Step-by-Step Guide',
  'understanding-mortgage-calculations-complete-beginners-guide': 'Understanding Mortgage Calculations: Beginner\'s Guide',
  'how-to-convert-webp-to-jpg-privacy-guide': 'WebP to JPG Converter Guide (Free & Private)',
  'ratio-calculator-proportions-aspect-scaling-guide': 'Ratio Calculator: Solve Proportions and Scale',
  '20-ways-to-make-beautiful-ai-animations': '20 Ways to Make Beautiful AI Animations Guide',
  'svg-to-png-converter-high-resolution-offline': 'Convert SVG to High-Res PNG Offline',
  'crop-image-without-uploading-online-free': 'Crop Images Online Free Without Uploading',
  'how-to-compress-image-to-100kb-in-browser': 'Compress Images to 100KB in Your Browser',
  'convert-webp-to-png-offline-in-browser': 'Convert WebP to PNG Offline (Transparent)',
  'format-json-online-without-server-upload': 'Format JSON Online Without Server Uploads',
  'how-to-convert-json-to-zod-schema-typescript-guide': 'Convert JSON to Zod Schemas in TypeScript',
  'llm-token-counter-ai-api-pricing-cost-calculator-guide': 'LLM Token Counter & AI API Cost Guide',
  'how-to-check-ssl-certificate-http-security-headers-guide': 'Check SSL Expiry & HTTP Security Headers',
  'css-glassmorphism-backdrop-filter-tailwind-guide': 'CSS Glassmorphism & Backdrop-Filter Guide',
  'technical-seo-audit-checklist-canonical-broken-links-2026': '2026 Technical SEO, GEO & AEO Checklist'
}

const BLOG_SEO_DESCRIPTIONS: Record<string, string> = {
  '20-ways-to-make-beautiful-ai-animations': 'Master 20 UI animation rules for AI apps: ease-out curves, dropdown timing, 30ms staggers, tactile press scales, and spatial triggers.',
  'how-to-remove-synthid-watermark-guide': 'Learn how to remove SynthID watermarks and C2PA metadata from AI images and text. Master frequency dithering and n-gram restructuring with privacy.',
  'beginners-guide-to-using-seo-tools-to-improve-website-rankings': 'Learn how to use free SEO tools to improve website rankings. Audit crawl errors, fix search snippets, and discover low-competition keywords.',
  'how-to-calculate-percentage-increase-decrease-formula-examples': 'Learn the formula to calculate percentage increase and decrease between two numbers. Includes financial examples, negative values, and Excel syntax.',
  'how-to-compress-pdf-without-losing-quality-free-guide': 'Learn how to compress PDF files without losing text clarity or image quality. Downsample scan DPI, strip unneeded font metadata, and protect privacy.',
  'understanding-whois-domain-lookup-expiration-seo-guide': 'Master domain WHOIS lookup data. Learn how to read ICANN EPP status codes, track expiration timelines, detect privacy shields, and audit domain age.',
  'how-to-format-validate-json-clean-data-guide': 'Master JSON formatting and schema validation. Learn to fix syntax errors, remove illegal characters, and format minified data safely in your browser.',
  'how-to-generate-secure-passwords-entropy-guide': 'Explore the mathematics of password security and entropy. Learn why character length beats symbol substitution and how to prevent brute-force attacks.',
  'compound-interest-formula-vs-simple-interest-guide': 'Understand compound interest growth vs simple interest. Master compounding formulas, frequency differences, and long-term investment projections.',
  'how-to-calculate-mortgage-payments': 'Learn how to calculate mortgage payments with the standard amortization formula. Master PITI escrow, front-loaded interest math, and principal savings.',
  'how-to-calculate-mortgage-payments-amortization-formula-guide': 'Learn how to calculate mortgage payments with the standard amortization formula. Master PITI escrow, front-loaded interest math, and principal savings.',
  'webp-vs-png-vs-jpg-image-format-comparison-guide': 'Compare WebP, PNG, JPG, and AVIF image formats. Learn which format to choose for photos, transparent graphics, and Google PageSpeed Core Web Vitals.',
  'how-to-calculate-weighted-gpa-high-school-college-guide': 'Learn the formulas for calculating unweighted and weighted GPA. Includes worked examples for AP/IB courses, 4.0 vs 5.0 scales, and credit weighting.',
  'how-to-calculate-business-days-turnaround-time-guide': 'Understand the difference between calendar days and business days. Learn how to calculate contract SLAs, exclude holidays, and write Excel formulas.',
  'base64-encoding-explained-binary-to-text-guide': 'Understand Base64 encoding: how 8-bit binary octets convert to 6-bit ASCII characters, why Base64 adds 33% overhead, and how URL-safe Base64 works.',
  'how-to-calculate-sales-tax-tip-split-bills-guide': 'Master sales tax and tipping calculations. Learn the mathematical formula to find pre-tax prices from totals and how to split restaurant bills fairly.',
  'how-to-calculate-hourly-to-salary-formulas-overtime-pto': 'Convert hourly pay rates to annual salaries with exact mathematical formulas. Includes 2,080-hour baselines, overtime at 1.5x, and biweekly schedules.',
  'how-to-calculate-bmi-formula-metric-imperial-thresholds': 'Learn the formulas for calculating Body Mass Index (BMI) in metric and US imperial units. Includes CDC/WHO adult categories and health guidelines.',
  'profit-margin-vs-markup-formulas-difference-calculator': 'Understand profit margin vs markup. Learn the exact formulas to convert markup to margin, price inventory profitably, and avoid underpricing errors.',
  'qr-code-error-correction-levels-explained-sizing-guide': 'Understand QR code error correction levels (L, M, Q, H) and data recovery. Includes technical redundancy thresholds, logo rules, and optical sizing.',
  'how-to-permanently-redact-pdf-free-sanitize-sensitive-info': 'Learn why black boxes fail to redact PDFs and how true byte-level sanitization works. Remove sensitive data permanently directly in your browser.',
  'how-to-convert-pdf-to-markdown-for-llms-chatgpt-guide': 'Learn how to convert PDF documents into clean Markdown for ChatGPT and Claude. Save LLM context window space and preserve accurate table syntax.',
  'how-to-delete-and-remove-pages-from-pdf-free-guide': 'Delete unwanted pages from PDF files without Adobe Acrobat or email signups. Learn how page removal works instantly and privately in your browser.',
  'how-to-repair-corrupted-damaged-pdf-files-free-guide': 'Fix damaged PDF files that fail to open in Adobe Reader. Learn what causes stream corruption, broken cross-reference tables, and how to recover pages.',
  'how-to-electronically-sign-pdf-free-without-adobe-guide': 'Sign PDF contracts and agreements with legally valid electronic signatures. Fast, 100% free, and private in-browser signing without Adobe software.',
  'how-to-convert-powerpoint-pptx-to-pdf-without-office-free-guide': 'Convert PowerPoint presentations (.pptx and .ppt) to fixed-layout PDF slide decks without Microsoft Office or uploading files to remote servers.',
  'how-to-convert-word-docx-to-pdf-formatting-privacy-guide': 'Convert Word documents (.docx and .doc) to PDF files while preserving formatting, typography, and keeping legal contracts private on your device.',
  'how-long-will-my-money-last-calculator': 'Calculate how long your retirement savings will last. Learn how safe withdrawal rates, inflation, and sequence risk affect nest egg longevity.',
  'kilograms-how-many-grams-conversion-guide': 'Learn exactly how many grams are in a kilogram (1 kg = 1,000 g). Master the 3-decimal shift rule, conversion charts, and practical metric math.',
  '70-kg-in-pounds-lbs-conversion-guide': 'Convert 70 kg to pounds (154.32 lbs) with exact formulas, ounces breakdowns, 3-second mental math tricks, and healthy adult BMI reference charts.',
  'how-many-kg-per-pound-conversion-guide': 'Learn exactly how many kilograms are in a pound (0.45359237 kg). Master mental math shortcuts, reference charts, and barbell plate calculations.',
  'top-10-free-online-tools-for-everyday-calculations-and-conversions': 'Discover the top 10 free online tools for everyday calculations and conversions. Calculate discounts, metric units, wages, and interest with privacy.',
  'essential-text-and-writing-tools-every-student-should-know': 'Discover essential text and writing tools for students. Master word counts, APA/MLA title casing, and PDF cleaning with 100% in-browser privacy.',
  'how-to-use-client-side-pdf-tools-to-protect-your-privacy': 'Learn how to use client-side PDF tools to protect your privacy. Edit, merge, and compress documents in your browser with zero server uploads.',
  'step-by-step-guide-to-creating-custom-qr-codes-for-your-business': 'Learn how to create custom QR codes for your business. Master logo integration, error correction levels, print sizing math, and free UTM tracking.',
  'understanding-mortgage-calculations-complete-beginners-guide': 'Learn how mortgage calculations work with this beginner guide. Master PITI payments, amortization schedules, DTI ratios, and total interest savings.',
  'how-to-convert-webp-to-jpg-privacy-guide': 'Convert WebP to JPG with 100% in-browser privacy. Fix unsupported file errors, prevent black background glitches, and batch convert without lag.',
  'ratio-calculator-proportions-aspect-scaling-guide': 'Learn how to use a ratio calculator to simplify ratios, solve for missing proportion values, and calculate aspect ratios with step-by-step formulas.',
  'svg-to-png-converter-high-resolution-offline': 'Convert vector SVG graphics into crisp high-resolution PNG images offline at 2x or 4x DPI with transparency and zero server uploads.',
  'crop-image-without-uploading-online-free': 'Crop JPG, PNG, and WebP images privately inside your browser with exact aspect ratios and zero server uploads.',
  'how-to-compress-image-to-100kb-in-browser': 'Compress photos under 100KB or 50KB locally in your browser for forms, portals, and fast Google Core Web Vitals.',
  'convert-webp-to-png-offline-in-browser': 'Convert WebP images into transparent, lossless PNG files directly inside your browser without uploading files.',
  'format-json-online-without-server-upload': 'Format, validate, and minify sensitive JSON payloads locally in your browser without exposing API keys or customer data.',
  'how-to-convert-json-to-zod-schema-typescript-guide': 'Turn raw JSON API responses into strict Zod validation schemas and inferred TypeScript types locally in your browser.',
  'llm-token-counter-ai-api-pricing-cost-calculator-guide': 'Calculate LLM token counts and AI API costs for GPT-4o, Claude 3.5 Sonnet, Gemini 2.0 Flash, and DeepSeek locally.',
  'how-to-check-ssl-certificate-http-security-headers-guide': 'Inspect live SSL/TLS certificate expiry dates, issuer CAs, and HTTP security headers (HSTS, CSP, X-Frame-Options) online.',
  'css-glassmorphism-backdrop-filter-tailwind-guide': 'Build frosted glass UI cards with CSS backdrop-filter, Safari -webkit- prefixes, WCAG contrast rules, and Tailwind CSS.',
  'technical-seo-audit-checklist-canonical-broken-links-2026': 'Audit canonical tags, broken links, Core Web Vitals (INP), and AI search crawler rules for Google Page 1 and AI citations.'
}

function clampTitle(raw: string, maxBase: number = 48): string {
  if (raw.length <= maxBase) return raw
  const cut = raw.slice(0, maxBase)
  const lastSpace = cut.lastIndexOf(' ')
  return (lastSpace > 20 ? cut.slice(0, lastSpace) : cut).trim()
}

export async function generateStaticParams() {
  return getAllPosts().map(p => ({
    slug: p.slug
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  if (!post) {
    return { title: 'Post Not Found | TTech' }
  }

  const canonicalUrl = `https://www.ttech.bond/blog/${post.slug}`

  // Ensure title tag stays strictly between 35 and 58 chars to eliminate SERP truncation without mid-word cuts
  const baseTitle = BLOG_SEO_TITLES[post.slug] || clampTitle(post.title, 48)
  const titleTag = `${baseTitle} | TTech`

  // Ensure description is strictly between 70 and 150 chars with actionable punch
  const cleanExcerpt = BLOG_SEO_DESCRIPTIONS[post.slug] || (post.excerpt.length <= 150 && post.excerpt.length >= 70 ? post.excerpt : `${post.excerpt.slice(0, 145).replace(/[,; ]+\S*$/, '')}.`)

  return {
    title: titleTag,
    description: cleanExcerpt,
    keywords: post.targetKeywords,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: `${post.title} | TTech`,
      description: cleanExcerpt,
      url: canonicalUrl,
      siteName: 'TTech',
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      tags: post.targetKeywords,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: post.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | TTech`,
      description: cleanExcerpt,
      images: ['/opengraph-image']
    }
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  // Dynamic word count and estimated reading time calculation
  const totalWords = post.contentSections.reduce((acc, s) => {
    const pCount = s.paragraphs.join(' ').split(/\s+/).filter(Boolean).length
    const bCount = s.bulletPoints ? s.bulletPoints.join(' ').split(/\s+/).filter(Boolean).length : 0
    return acc + pCount + bCount
  }, 0) + (post.subtitle ? post.subtitle.split(/\s+/).filter(Boolean).length : 0) + (post.excerpt ? post.excerpt.split(/\s+/).filter(Boolean).length : 0)

  const readingMinutes = Math.max(1, Math.ceil(totalWords / 225))

  const relatedTools = post.relatedToolSlugs
    .map(slug => getToolBySlug(slug))
    .filter(Boolean)
    .slice(0, 3)

  const relatedPosts = getAllPosts()
    .filter(p => p.slug !== post.slug)
    .sort((a, b) => {
      // Prioritize same category
      if (a.category === post.category && b.category !== post.category) return -1
      if (b.category === post.category && a.category !== post.category) return 1
      return 0
    })
    .slice(0, 3)

  // JSON-LD Structured Data: BlogPosting + FAQPage + BreadcrumbList with Google Authority E-E-A-T
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        'headline': post.title,
        'image': 'https://www.ttech.bond/opengraph-image',
        'description': post.excerpt,
        'datePublished': post.publishedAt,
        'dateModified': post.updatedAt,
        'inLanguage': 'en-US',
        'wordCount': totalWords,
        'keywords': post.targetKeywords.join(', '),
        'articleSection': post.category,
        'about': post.searchQuestionsAnswered,
        'isAccessibleForFree': true,
        'publishingPrinciples': 'https://www.ttech.bond/editorial-guidelines',
        'speakable': {
          '@type': 'SpeakableSpecification',
          'cssSelector': ['h1', '.aeo-answer-capsule']
        },
        ...(relatedTools.length > 0
          ? {
              'mentions': relatedTools.map((rt: any) => ({
                '@type': 'SoftwareApplication',
                'name': rt.name,
                'url': `https://www.ttech.bond/tools/${rt.slug}`
              }))
            }
          : {}),
        'author': {
          '@type': 'Person',
          'name': post.author.name,
          'jobTitle': post.author.role,
          'description': post.author.bio || post.author.role,
          'knowsAbout': post.standardsCompliance && post.standardsCompliance.length > 0 ? post.standardsCompliance : post.targetKeywords.slice(0, 5)
        },
        ...(post.reviewer ? {
          'reviewedBy': {
            '@type': 'Person',
            'name': post.reviewer.name,
            'jobTitle': post.reviewer.role,
            'description': post.reviewer.credentials
          }
        } : {}),
        ...(post.citations && post.citations.length > 0 ? {
          'citation': post.citations.map(c => ({
            '@type': 'CreativeWork',
            'name': c.title,
            'publisher': {
              '@type': 'Organization',
              'name': c.organization
            },
            'url': c.url
          })),
          'isBasedOn': post.citations.map(c => c.url)
        } : {}),
        'publisher': {
          '@type': 'Organization',
          'name': 'TTech',
          'url': 'https://www.ttech.bond',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://www.ttech.bond/logo.png',
            'width': 512,
            'height': 512,
            'caption': 'TTech Logo'
          }
        },
        'mainEntityOfPage': {
          '@type': 'WebPage',
          '@id': `https://www.ttech.bond/blog/${post.slug}`
        }
      },
      {
        '@type': 'FAQPage',
        'mainEntity': post.faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://www.ttech.bond'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Guides & Blog',
            'item': 'https://www.ttech.bond/blog'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': post.title,
            'item': `https://www.ttech.bond/blog/${post.slug}`
          }
        ]
      }
    ]
  }

  return (
    <>
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: 'Guides & Blog', href: '/blog' },
            { label: post.title }
          ]}
        />

        {/* Article Header */}
        <header className="space-y-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded-md bg-secondary text-foreground font-mono font-medium border border-border">
              {post.category}
            </span>
            <span className="text-muted-foreground font-mono flex items-center gap-1.5" title={`${totalWords.toLocaleString()} words at 225 wpm`}>
              <Clock className="w-3.5 h-3.5 text-lime" /> {readingMinutes} min read ({totalWords.toLocaleString()} words)
            </span>
            <span className="text-muted-foreground font-mono">
              Updated {new Date(post.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {post.subtitle}
          </p>

          {/* Author and Peer Review Verification */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <div className="w-9 h-9 rounded-md bg-secondary border border-border flex items-center justify-center font-bold font-mono text-foreground">
                  {post.author.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-foreground">{post.author.name}</div>
                  <div className="text-muted-foreground">{post.author.role}</div>
                </div>
              </div>

              <SharePageButtons
                url={`/blog/${post.slug}`}
                title={post.title}
                excerpt={post.excerpt}
                compact
              />
            </div>

            {/* Peer Review & Fact Check Badge */}
            {post.reviewer && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground font-mono">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#0f1f16] border border-[#a7f432]/30 text-lime font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Peer Reviewed & Fact-Checked</span>
                </span>
                <span>
                  by <strong className="text-foreground">{post.reviewer.name}</strong> ({post.reviewer.role}) on {new Date(post.reviewer.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            )}

            {/* Standards Compliance List */}
            {post.standardsCompliance && post.standardsCompliance.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-mono text-muted-foreground">
                <span className="text-foreground font-semibold flex items-center gap-1">
                  <FileCheck className="w-3.5 h-3.5 text-lime" /> Standards:
                </span>
                {post.standardsCompliance.map((std, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-sm bg-surface-2 border border-border/80 text-foreground/90">
                    {std}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Article Body */}
          <div className="lg:col-span-3 space-y-8">
            {/* AEO/GEO Direct Answer Capsule for Google AI Overviews, ChatGPT & Perplexity */}
            <div className="aeo-answer-capsule p-5 sm:p-6 bg-surface-1 border border-border rounded-xl space-y-2 max-w-[72ch]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Direct Answer Summary</span>
              </div>
              <p className="text-sm sm:text-base text-foreground leading-relaxed font-medium">
                {post.excerpt}
              </p>
            </div>

            {/* Mobile Collapsible Table of Contents */}
            <div className="block lg:hidden">
              <InteractiveTableOfContents items={post.tableOfContents} isMobile />
            </div>

            {/* Quick Summary / Key Takeaways Box */}
            <div className="p-5 sm:p-6 bg-surface-1 border border-border rounded-xl space-y-3 max-w-[72ch]">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Lightbulb className="w-4 h-4 text-primary" />
                <span>Key Questions Answered in this Guide</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-prose-foreground list-disc pl-5">
                {post.searchQuestionsAnswered.map((q, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <strong className="text-foreground font-medium">{q}</strong>
                  </li>
                ))}
              </ul>
            </div>

            {/* Content Sections (Read Mode: high-contrast editorial measure) */}
            <div className="space-y-8 text-prose-foreground text-sm sm:text-base leading-[1.7] max-w-[70ch]">
              {post.contentSections.map((section) => (
                <section key={section.id} id={section.id} className="space-y-4 scroll-mt-20">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground pt-2 border-b border-border/60 pb-2 text-balance">
                    {section.title}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-prose-foreground leading-[1.75] whitespace-pre-line text-sm sm:text-base text-pretty">
                      {renderTextWithLinks(p)}
                    </p>
                  ))}

                  {/* Callout Blocks */}
                  {section.callout && (
                    <div className={`p-5 rounded-xl border text-xs sm:text-sm ${
                      section.callout.type === 'formula'
                        ? 'bg-surface-2 border-border text-foreground font-mono'
                        : section.callout.type === 'warning'
                        ? 'bg-amber-500/10 border-amber-500/30 text-foreground'
                        : section.callout.type === 'tip'
                        ? 'bg-surface-1 border-primary/35 text-foreground'
                        : 'bg-surface-1 border-border text-foreground'
                    }`}>
                      <div className="font-semibold mb-1 flex items-center gap-2 text-foreground font-sans">
                        {section.callout.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                        {section.callout.type === 'tip' && <CheckCircle2 className="w-4 h-4 text-lime" />}
                        {section.callout.type === 'formula' && <Calculator className="w-4 h-4 text-foreground/80" />}
                        <span>{section.callout.title}</span>
                      </div>
                      <div className="whitespace-pre-line text-xs sm:text-sm text-muted-foreground">
                        {section.callout.text}
                      </div>
                    </div>
                  )}

                  {/* Bullet points */}
                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-muted-foreground">
                      {section.bulletPoints.map((bp, bpIdx) => (
                        <li key={bpIdx} className="leading-relaxed">
                          {renderTextWithLinks(bp)}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Standard Editorial Content Table */}
                  {section.table && (
                    <InteractiveBlogTable
                      headers={section.table.headers}
                      rows={section.table.rows}
                    />
                  )}

                  {/* Code snippet */}
                  {section.codeSnippet && (
                    <div className="space-y-1">
                      <div className="p-4 bg-secondary border border-border rounded-xl font-mono text-xs overflow-x-auto overscroll-x-auto overscroll-y-auto touch-pan-y touch-pan-x text-foreground">
                        <code>{section.codeSnippet.code}</code>
                      </div>
                      {section.codeSnippet.caption && (
                        <p className="text-xs text-muted-foreground italic">
                          {section.codeSnippet.caption}
                        </p>
                      )}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Research & Testing Methodology Box */}
            {post.methodology && (
              <div className="p-6 bg-[#0a0a0a] border border-border/80 rounded-2xl space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Award className="w-4 h-4 text-lime" />
                  <span>How We Tested & Verified This Guide</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {post.methodology}
                </p>
              </div>
            )}

            {/* Google People Also Ask / FAQ Section */}
            {post.faqs.length > 0 && (
              <section className="pt-8 border-t border-border space-y-6">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-lime" />
                    Frequently Asked Questions
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Direct answers to the most common questions people ask online about this topic.
                  </p>
                </div>

                <div className="space-y-3">
                  {post.faqs.map((faq, idx) => (
                    <div key={idx} className="p-5 bg-[#0a0a0a] border border-border/80 rounded-2xl space-y-2">
                      <h3 className="font-semibold text-sm sm:text-base text-foreground">
                        {faq.question}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Primary Authoritative Sources & Citations Section */}
            {post.citations && post.citations.length > 0 && (
              <section className="pt-8 border-t border-border space-y-4">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-lime" />
                    <span>Primary Sources & Authoritative References</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    This guide references official government statutes, accredited standards organizations, and peer-reviewed technical specifications.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {post.citations.map((c, idx) => (
                    <a
                      key={idx}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-4 rounded-xl bg-[#0a0a0a] hover:bg-[#0f1f16]/30 border border-border/80 hover:border-[#a7f432]/40 transition-all flex flex-col justify-between space-y-2"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-foreground group-hover:text-lime transition-colors leading-snug">
                            {c.title}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-lime shrink-0 transition-colors mt-0.5" />
                        </div>
                        <div className="text-[11px] font-mono text-muted-foreground mt-1">
                          {c.organization} {c.year ? `(${c.year})` : ''}
                        </div>
                      </div>
                      {c.note && (
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {c.note}
                        </p>
                      )}
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Author Profile & Editorial Credentials Card */}
            <div className="p-6 bg-[#0a0a0a] border border-border/80 rounded-2xl space-y-4 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center font-bold font-mono text-lg text-foreground shrink-0">
                  {post.author.name.charAt(0)}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-base text-foreground">{post.author.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded bg-surface-2 text-muted-foreground font-mono">
                      Author
                    </span>
                  </div>
                  <p className="text-xs text-foreground/80 font-medium">{post.author.role}</p>
                  {post.author.credentials && (
                    <p className="text-xs text-muted-foreground font-mono">{post.author.credentials}</p>
                  )}
                </div>
              </div>
              {post.author.bio && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-3">
                  {post.author.bio}
                </p>
              )}
              {post.reviewer && (
                <div className="text-xs text-muted-foreground border-t border-border/50 pt-3 flex items-center gap-2 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-lime shrink-0" />
                  <span>
                    Independently verified and fact-checked by <strong className="text-foreground">{post.reviewer.name}</strong> ({post.reviewer.credentials}).
                  </span>
                </div>
              )}
            </div>

            {/* Share Post Card */}
            <SharePageButtons
              url={`/blog/${post.slug}`}
              title={post.title}
              excerpt={post.excerpt}
            />

            {/* Back to Blog & All Tools */}
            <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blog"
                className="text-xs font-medium text-muted-foreground hover:text-[#a7f432] inline-flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to all guides
              </Link>
              <Link
                href="/tools"
                className="text-xs font-medium text-muted-foreground hover:text-[#a7f432] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Browse all {getTotalToolCount()} online tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Sidebar: Sticky Table of Contents & Related Interactive Tools */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto no-scrollbar">
            <InteractiveTableOfContents items={post.tableOfContents} />

            {/* Related Interactive Tools Box */}
            {relatedTools.length > 0 && (
              <div className="p-5 bg-[#0a0a0a] border border-border/80 rounded-2xl space-y-3 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-mono">
                  <Wrench className="w-3.5 h-3.5 text-lime" />
                  <span>Try Related Tools</span>
                </div>
                <div className="space-y-2">
                  {relatedTools.map((t: any) => (
                    <Link
                      key={t.id}
                      href={`/tools/${t.slug}`}
                      className="workbench-card block p-3 rounded-lg bg-surface-2 border border-border text-xs group"
                    >
                      <div className="font-medium text-foreground group-hover:text-primary transition-colors truncate flex items-center justify-between">
                        <span>{t.name}</span>
                        <span className="text-muted-foreground group-hover:text-primary transition-colors">&rarr;</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                        {t.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Bottom Continue Reading Section (single authoritative placement) */}
        {relatedPosts.length > 0 && (
          <section className="pt-12 border-t border-border space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Continue Reading
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-xs font-medium text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 transition-colors group"
              >
                <span>View all editorial guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPosts.map(rp => (
                <Link
                  key={rp.id}
                  href={`/blog/${rp.slug}`}
                  className="workbench-card group flex flex-col justify-between p-5 rounded-xl bg-surface-1 border border-border"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                      <span className="px-2.5 py-0.5 rounded-md bg-surface-2 text-foreground text-[11px] font-medium border border-border">
                        {rp.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-primary" />
                        <span>{rp.readingTime}</span>
                      </span>
                    </div>
                    <h3 className="font-semibold text-base text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {rp.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {rp.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs font-medium text-primary">
                    <span>Read guide</span>
                    <span>&rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
