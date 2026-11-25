import { MetadataRoute } from 'next'
import { ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'
import { getAllPosts } from '@/lib/blog/posts'
import { getAllConversions } from '@/lib/conversions/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.ttech.bond'
  const lastUpdated = new Date('2026-11-15T00:00:00.000Z')

  // Core static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: lastUpdated, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/tools`, lastModified: lastUpdated, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/categories`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: lastUpdated, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/cookies`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/dmca`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/security`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/editorial-guidelines`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/disclaimer`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.4 }
  ]

  // Category routes
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map(c => ({
    url: `${baseUrl}/category/${c.slug}`,
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.8
  }))

  // Blog routes
  const blogRoutes: MetadataRoute.Sitemap = getAllPosts().map(p => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt || p.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.8
  }))

  // Tool routes (exclude any intentionally noindexed tools)
  const toolRoutes: MetadataRoute.Sitemap = ALL_TOOLS.filter(t => !t.noindex).map(t => ({
    url: `${baseUrl}/tools/${t.slug}`,
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: t.isFeatured ? 0.9 : 0.7
  }))

  // High-intent programmatic conversion landing pages
  const conversionRoutes: MetadataRoute.Sitemap = getAllConversions().map(c => ({
    url: `${baseUrl}/conversions/${c.slug}`,
    lastModified: lastUpdated,
    changeFrequency: 'weekly',
    priority: 0.85
  }))

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...blogRoutes,
    ...toolRoutes,
    ...conversionRoutes
  ]
}
