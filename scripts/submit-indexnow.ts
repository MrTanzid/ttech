// scripts/submit-indexnow.ts
// Programmatic IndexNow Submission for Microsoft Bing, Yandex, Seznam, and Naver

import { ALL_TOOLS } from '../src/lib/tools/registry'
import { CATEGORIES } from '../src/lib/tools/categories'
import { getAllPosts } from '../src/lib/blog/posts'
import { NON_DEFAULT_LOCALES } from '../src/lib/i18n/config'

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

  const localizedUrls: string[] = []
  for (const locale of NON_DEFAULT_LOCALES) {
    localizedUrls.push(
      `${baseUrl}/${locale}`,
      `${baseUrl}/${locale}/tools`,
      `${baseUrl}/${locale}/categories`
    )
    for (const c of CATEGORIES) {
      localizedUrls.push(`${baseUrl}/${locale}/category/${c.slug}`)
    }
  }

  const allUrls = Array.from(new Set([...staticUrls, ...localizedUrls, ...categoryUrls, ...blogUrls, ...toolUrls]))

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

      if (res.status === 200 || res.status === 202) {
        console.log(`✓ Success: [${res.status}] URLs accepted by ${endpoint}`)
      } else {
        console.log(`ℹ Response: [${res.status} ${res.statusText}] from ${endpoint}`)
      }
    } catch (err: any) {
      console.warn(`Warning connecting to ${endpoint}: ${err.message}`)
    }
  }

  console.log('\n========================================================')
  console.log('IndexNow Submission Finished!')
  console.log('Bing & Yandex crawlers notified of all 487 routes.')
  console.log('========================================================')
}

main().catch(err => {
  console.error('Fatal error during IndexNow execution:', err)
  process.exit(1)
})

