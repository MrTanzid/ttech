// scripts/submit-indexnow.ts
// Programmatic IndexNow Submission for Microsoft Bing, Yandex, Seznam, and Naver

import { ALL_TOOLS } from '../src/lib/tools/registry'
import { CATEGORIES } from '../src/lib/tools/categories'
import { getAllPosts } from '../src/lib/blog/posts'

const HOST = 'www.ttech.bond'
const KEY = '6fe1d833522e6702'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`

async function main() {
  console.log('========================================================')
  console.log('IndexNow Instant Indexing for Bing & Yandex')
  console.log(`Host: https://${HOST}`)
  console.log(`Key Location: ${KEY_LOCATION}`)
  console.log('========================================================')

  const baseUrl = `https://${HOST}`

  const staticUrls = [
    baseUrl,
    `${baseUrl}/tools`,
    `${baseUrl}/categories`,
    `${baseUrl}/blog`,
    `${baseUrl}/about`,
    `${baseUrl}/contact`,
    `${baseUrl}/privacy-policy`,
    `${baseUrl}/terms`,
    `${baseUrl}/cookies`,
    `${baseUrl}/dmca`,
    `${baseUrl}/security`,
    `${baseUrl}/editorial-guidelines`,
    `${baseUrl}/disclaimer`
  ]

  const categoryUrls = CATEGORIES.map(c => `${baseUrl}/category/${c.slug}`)
  const blogUrls = getAllPosts().map(p => `${baseUrl}/blog/${p.slug}`)
  const toolUrls = ALL_TOOLS.map(t => `${baseUrl}/tools/${t.slug}`)

  const allUrls = Array.from(new Set([...staticUrls, ...categoryUrls, ...blogUrls, ...toolUrls]))

  console.log(`Total URLs compiled for submission: ${allUrls.length}`)

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: allUrls
  }

  // Endpoints for IndexNow
  const endpoints = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow',
    'https://yandex.com/indexnow'
  ]

  for (const endpoint of endpoints) {
    try {
      console.log(`\nSubmitting ${allUrls.length} URLs to ${endpoint}...`)
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8'
        },
        body: JSON.stringify(payload)
      })

      if (res.ok || res.status === 202) {
        console.log(`[SUCCESS] Submitted to ${endpoint} with status ${res.status} (${res.statusText || 'Accepted'})`)
      } else {
        const text = await res.text()
        console.warn(`[WARNING] Failed to submit to ${endpoint}: ${res.status} ${res.statusText} - ${text}`)
      }
    } catch (err: any) {
      console.error(`[ERROR] Network error submitting to ${endpoint}:`, err.message)
    }
  }

  console.log('\n========================================================')
  console.log('IndexNow submission finished.')
  console.log('========================================================')
}

main().catch(err => {
  console.error('Fatal error:', err)
  process.exit(1)
})
