import { ALL_TOOLS } from '../src/lib/tools/registry'
import { CATEGORIES } from '../src/lib/tools/categories'
import { BLOG_POSTS } from '../src/lib/blog/posts'
import { buildToolMetaDescription } from '../src/lib/tools/seo-metadata'

interface Issue {
  type: string
  identifier: string
  length: number
  description: string
}

const issues: Issue[] = []
let total = 0
let minLen = Infinity
let maxLen = 0

function record(type: string, id: string, desc: string) {
  total++
  const len = desc.length
  if (len < minLen) minLen = len
  if (len > maxLen) maxLen = len
  if (len < 70 || len > 150) {
    issues.push({ type, identifier: id, length: len, description: desc })
  }
}

// 1. All 433 Tools
ALL_TOOLS.forEach(t => {
  const desc = buildToolMetaDescription(t)
  record('tool', t.slug, desc)
})

// 2. All 15 Categories
CATEGORIES.forEach(c => {
  const desc = c.seoDescription || c.description
  record('category', c.slug, desc)
})

// 3. All 29 Blog Posts
const BLOG_SEO_DESCRIPTIONS: Record<string, string> = {
  'how-to-calculate-percentage-increase-decrease-formula-examples': 'Learn the formula to calculate percentage increase and decrease between two numbers. Includes financial examples, negative values, and Excel syntax.',
  'how-to-compress-pdf-without-losing-quality-free-guide': 'Learn how to compress PDF files without losing text clarity or image quality. Downsample scan DPI, strip unneeded font metadata, and protect privacy.',
  'understanding-whois-domain-lookup-expiration-seo-guide': 'Master domain WHOIS lookup data. Learn how to read ICANN EPP status codes, track expiration timelines, detect privacy shields, and audit domain age.',
  'how-to-format-validate-json-clean-data-guide': 'Master JSON formatting and schema validation. Learn to fix syntax errors, remove illegal characters, and format minified data safely in your browser.',
  'how-to-generate-secure-passwords-entropy-guide': 'Explore the mathematics of password security and entropy. Learn why character length beats symbol substitution and how to prevent brute-force attacks.',
  'compound-interest-formula-vs-simple-interest-guide': 'Understand compound interest growth vs simple interest. Master compounding formulas, frequency differences, and long-term investment projections.',
  'how-to-calculate-mortgage-payments-amortization-formula-guide': 'Learn how to calculate monthly fixed-rate mortgage payments. Understand amortization curves, PITI escrow, and how extra principal slashes interest.',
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
  'essential-text-and-writing-tools-every-student-should-know': 'Discover essential text and writing tools for students. Master word counts, APA/MLA title casing, and PDF cleaning with 100% in-browser privacy.'
}

BLOG_POSTS.forEach(b => {
  const desc = BLOG_SEO_DESCRIPTIONS[b.slug] || b.excerpt
  record('blog', b.slug, desc)
})

// 4. Static Pages
record('static', 'homepage (layout.tsx)', 'Calculate, convert, and format with 433 free online tools. Fast, private utilities for developers and students running 100% locally in your browser.')
record('static', 'tools/page.tsx', 'Explore 433 free online tools: fast calculators, document converters, PDF utilities, and developer tools running 100% private in your browser.')
record('static', 'categories/page.tsx', 'Browse 15 categories of 433 free online tools: calculators, date & time, PDF, image, and developer utilities running 100% private in your browser.')
record('static', 'about/page.tsx', 'Learn about TTech, a fast online toolkit helping you complete everyday calculations, file conversions, and developer tasks safely in your browser.')
record('static', 'contact/layout.tsx', 'Get in touch with the TTech team. Report issues, suggest new developer or calculator tools, or reach out for inquiries.')
record('static', 'blog/page.tsx', 'In-depth mathematical formulas, technical tutorials, and practical guides on calculators, PDF processing, domain lookups, and developer utilities.')
record('static', 'privacy-policy/page.tsx', 'Learn how TTech protects your data with 100% client-side tool execution, zero tracking, and no server-side storage of confidential files.')
record('static', 'terms/page.tsx', 'Review the terms and conditions governing the use of TTech online utilities, software calculators, and developer tools.')
record('static', 'cookies/page.tsx', 'Understand how TTech uses cookies and local browser storage to maintain interface preferences with zero behavioral profiling or tracking.')
record('static', 'dmca/page.tsx', 'Digital Millennium Copyright Act (DMCA) notice and takedown procedures for TTech. Instructions for submitting copyright infringement notices.')
record('static', 'disclaimer/page.tsx', 'Important financial, medical, and legal calculation disclaimers for TTech online tools and calculators.')
record('static', 'editorial-guidelines/page.tsx', 'Learn how TTech verifies mathematical formulas, adheres to NIST standards, verifies unit conversion ratios, and maintains computational accuracy.')
record('static', 'security/page.tsx', 'Learn about TTech security architecture: client-side memory execution, Web Crypto API standards, zero persistence, and responsible disclosure.')

console.log('========================================================')
console.log(`TOTAL PAGES CHECKED: ${total}`)
console.log(`MIN LENGTH: ${minLen} characters`)
console.log(`MAX LENGTH: ${maxLen} characters`)
console.log(`ISSUES FOUND (<70 or >150): ${issues.length}`)
console.log('========================================================')

if (issues.length > 0) {
  issues.forEach(i => console.log(`[FAIL] ${i.type} ${i.identifier} (${i.length}): ${i.description}`))
  process.exit(1)
} else {
  console.log('SUCCESS: 100% OF META DESCRIPTIONS STRICTLY BETWEEN 70 AND 150 CHARACTERS!')
}
