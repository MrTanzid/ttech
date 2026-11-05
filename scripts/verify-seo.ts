import { ALL_TOOLS } from '../src/lib/tools/registry'
import { getCategoryById } from '../src/lib/tools/categories'
import { getToolSEOData } from '../src/lib/tools/seo-content'
import {
  buildToolTitleTag,
  buildToolMetaDescription,
  buildToolKeywords,
  getHowToSteps
} from '../src/lib/tools/seo-metadata'

console.log(`Starting comprehensive SEO verification across ${ALL_TOOLS.length} tools...`)

let errors = 0
let warnings = 0
let maxTitleLen = 0
let longestTitle = ''
let maxDescLen = 0
let longestDesc = ''

const categoryCoverage: Record<string, number> = {}
const metaDescriptionsMap = new Map<string, string>()
const titlesMap = new Map<string, string>()

for (const tool of ALL_TOOLS) {
  const category = getCategoryById(tool.primaryCategory)
  const categoryName = category?.name || 'Tools'
  
  // Track category distribution
  categoryCoverage[tool.primaryCategory] = (categoryCoverage[tool.primaryCategory] || 0) + 1

  // 1. Verify Title Tag
  const title = buildToolTitleTag(tool)
  if (!title || title.length === 0) {
    console.error(`[ERROR] Empty title for tool: ${tool.slug}`)
    errors++
  }
  if (title.length > 58) {
    console.error(`[ERROR] Title exceeds 58 chars (${title.length} chars): "${title}" [${tool.slug}]`)
    errors++
  }
  if (titlesMap.has(title)) {
    console.error(`[ERROR] Duplicate title detected: "${title}" across [${titlesMap.get(title)}] and [${tool.slug}]`)
    errors++
  } else {
    titlesMap.set(title, tool.slug)
  }
  if (title.length > maxTitleLen) {
    maxTitleLen = title.length
    longestTitle = title
  }

  // 2. Verify Meta Description
  const desc = buildToolMetaDescription(tool)
  if (!desc || desc.length === 0) {
    console.error(`[ERROR] Empty meta description for tool: ${tool.slug}`)
    errors++
  }
  if (desc.length > 150) {
    console.error(`[ERROR] Meta description exceeds 150 chars (${desc.length} chars): "${desc}" [${tool.slug}]`)
    errors++
  }
  if (desc.length < 70) {
    console.error(`[ERROR] Meta description under 70 chars (${desc.length} chars): "${desc}" [${tool.slug}]`)
    errors++
  }
  if (metaDescriptionsMap.has(desc)) {
    console.error(`[ERROR] Duplicate meta description detected: "${desc}" across [${metaDescriptionsMap.get(desc)}] and [${tool.slug}]`)
    errors++
  } else {
    metaDescriptionsMap.set(desc, tool.slug)
  }
  if (desc.length > maxDescLen) {
    maxDescLen = desc.length
    longestDesc = desc
  }

  // 3. Verify Active Keywords
  const keywords = buildToolKeywords(tool, categoryName)
  if (!keywords || keywords.length < 5) {
    console.warn(`[WARN] Low keyword count (${keywords?.length}) for tool: ${tool.slug}`)
    warnings++
  }

  // 4. Verify HowTo Steps
  const howTo = getHowToSteps(tool)
  if (!howTo || howTo.length < 3) {
    console.error(`[ERROR] Incomplete HowTo steps (${howTo?.length}) for tool: ${tool.slug}`)
    errors++
  }

  // 5. Verify Below-The-Fold SEO Content & FAQs
  const seoData = getToolSEOData(tool)
  if (!seoData.formulaTitle || !seoData.formula || !seoData.methodology) {
    console.error(`[ERROR] Missing SEO formula/methodology for tool: ${tool.slug}`)
    errors++
  }
  if (!seoData.faqs || seoData.faqs.length < 3) {
    console.error(`[ERROR] Insufficient FAQs (${seoData.faqs?.length}) for tool: ${tool.slug}`)
    errors++
  }
  if (!seoData.example || !seoData.example.input || !seoData.example.output) {
    console.error(`[ERROR] Incomplete worked example for tool: ${tool.slug}`)
    errors++
  }
}

console.log('----------------------------------------------------')
console.log(`Verification Complete: ${ALL_TOOLS.length} tools checked.`)
console.log(`Max Title Length: ${maxTitleLen}/58 chars ("${longestTitle}")`)
console.log(`Max Meta Description Length: ${maxDescLen}/150 chars`)
console.log(`Total Errors: ${errors}`)
console.log(`Total Warnings: ${warnings}`)
console.log('Category Distribution:', categoryCoverage)

if (errors > 0) {
  process.exit(1)
} else {
  console.log(`SUCCESS: All ${ALL_TOOLS.length} tools passed 100% of SEO quality checks!`)
}

