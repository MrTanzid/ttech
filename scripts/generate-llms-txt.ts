import fs from 'fs'
import path from 'path'
import { ALL_TOOLS } from '../src/lib/tools/registry'
import { CATEGORIES } from '../src/lib/tools/categories'
import { getAllPosts } from '../src/lib/blog/posts'

const baseUrl = 'https://www.ttech.bond'
const publicDir = path.join(__dirname, '..', 'public')

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

const INDEXABLE_TOOLS = ALL_TOOLS.filter(t => !t.noindex)

// 1. Generate curated llms.txt
const curatedContent = `# TTech - Free Online Tools for Everyday Tasks

> TTech (https://www.ttech.bond) is a fast, free, private online utility platform offering ${INDEXABLE_TOOLS.length} client-side digital tools for everyday tasks, calculations, conversions, image processing, PDF manipulation, and developer utilities.

## Core System Architecture
- Primary URL: https://www.ttech.bond
- Support Email: support@ttech.bond
- Market & Conventions: United States (USD $, US customary units, Fahrenheit, RFC standards, WCAG compliance). International conversion toggles supported.
- Privacy & Execution Model: 100% client-side in-browser execution wherever technically possible using Web Crypto API, Canvas API, pdf-lib, JSZip, and PapaParse. Zero tracking of confidential inputs.

## Tool Categories
${CATEGORIES.map(c => `- [${c.name}](${baseUrl}/category/${c.slug}): ${c.description} (${INDEXABLE_TOOLS.filter(t => t.primaryCategory === c.id || t.categories.includes(c.id)).length} tools)`).join('\n')}

## Comprehensive Guides & Technical Documentation
${getAllPosts().map(p => `- [${p.title}](${baseUrl}/blog/${p.slug}): ${p.excerpt}`).join('\n')}

## Popular Utilities
${INDEXABLE_TOOLS.filter(t => t.isFeatured).slice(0, 30).map(t => `- [${t.name}](${baseUrl}/tools/${t.slug}): ${t.description}`).join('\n')}

## Full Index
For the complete list of all ${INDEXABLE_TOOLS.length} utilities with technical specifications, see [llms-full.txt](${baseUrl}/llms-full.txt).

## Optional
- [About TTech](${baseUrl}/about): Mission, architecture, and client-side privacy model.
- [Privacy Policy](${baseUrl}/privacy-policy): Zero server storage and local browser sandbox execution guarantees.
- [Editorial Guidelines](${baseUrl}/editorial-guidelines): Mathematical formulas, standards, and research citations.
- [XML Sitemap](${baseUrl}/sitemap.xml): Complete machine-readable XML index.
`

fs.writeFileSync(path.join(publicDir, 'llms.txt'), curatedContent, 'utf-8')
console.log('✓ Generated public/llms.txt')

// 2. Generate full llms-full.txt with all indexable tools
let fullContent = `# TTech - Complete Free Online Tools Directory (llms-full.txt)

> Complete index of all ${INDEXABLE_TOOLS.length} canonical utilities available on TTech (https://www.ttech.bond).

`

CATEGORIES.forEach(category => {
  const catTools = INDEXABLE_TOOLS.filter(t => t.primaryCategory === category.id || t.categories.includes(category.id))
  fullContent += `\n## Category: ${category.name} (${catTools.length} tools)\n`
  fullContent += `Category URL: ${baseUrl}/category/${category.slug}\n\n`
  
  catTools.forEach(t => {
    fullContent += `### [${t.name}](${baseUrl}/tools/${t.slug})\n`
    fullContent += `- URL: ${baseUrl}/tools/${t.slug}\n`
    fullContent += `- Description: ${t.description}\n`
    fullContent += `- Engine: ${t.engine}\n`
    fullContent += `- Keywords: ${t.keywords.join(', ')}\n\n`
  })
})

fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), fullContent, 'utf-8')
console.log('✓ Generated public/llms-full.txt')
