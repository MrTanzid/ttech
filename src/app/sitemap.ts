import { MetadataRoute } from 'next'
import { ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'
import { getAllPosts } from '@/lib/blog/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.ttech.bond'
  const releaseDate = new Date('2026-11-08T12:00:00.000Z')

  // Core static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: releaseDate, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/tools`, lastModified: releaseDate, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/categories`, lastModified: releaseDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: releaseDate, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date('2026-11-09T00:00:00.000Z'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/cookies`, lastModified: new Date('2026-11-09T00:00:00.000Z'), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/dmca`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/security`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/editorial-guidelines`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/disclaimer`, lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.4 }
  ]

  // Category routes
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map(c => ({
    url: `${baseUrl}/category/${c.slug}`,
    lastModified: releaseDate,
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

  // Tool routes
  const toolRoutes: MetadataRoute.Sitemap = ALL_TOOLS.map(t => ({
    url: `${baseUrl}/tools/${t.slug}`,
    lastModified: releaseDate,
    changeFrequency: 'weekly',
    priority: t.isFeatured ? 0.9 : 0.7
  }))

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...blogRoutes,
    ...toolRoutes
  ]
}
