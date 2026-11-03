import { MetadataRoute } from 'next'
import { ALL_TOOLS } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'
import { getAllPosts } from '@/lib/blog/posts'
import { NON_DEFAULT_LOCALES, buildHreflangAlternates } from '@/lib/i18n/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.ttech.bond'

  // Core static routes with hreflang alternates
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
      alternates: { languages: buildHreflangAlternates('/') }
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
      alternates: { languages: buildHreflangAlternates('/tools') }
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: { languages: buildHreflangAlternates('/categories') }
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
      alternates: { languages: buildHreflangAlternates('/blog') }
    },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/cookies`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/dmca`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/security`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/editorial-guidelines`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/disclaimer`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 }
  ]

  // Localized hub routes for all 7 non-default languages
  const localizedHubRoutes: MetadataRoute.Sitemap = []
  for (const locale of NON_DEFAULT_LOCALES) {
    localizedHubRoutes.push(
      {
        url: `${baseUrl}/${locale}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
        alternates: { languages: buildHreflangAlternates('/') }
      },
      {
        url: `${baseUrl}/${locale}/tools`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.8,
        alternates: { languages: buildHreflangAlternates('/tools') }
      },
      {
        url: `${baseUrl}/${locale}/categories`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: { languages: buildHreflangAlternates('/categories') }
      }
    )
  }

  // Category routes (default + localized)
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.flatMap(c => {
    const alternates = { languages: buildHreflangAlternates(`/category/${c.slug}`) }
    const baseEntry: MetadataRoute.Sitemap[number] = {
      url: `${baseUrl}/category/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates
    }
    const localizedEntries: MetadataRoute.Sitemap = NON_DEFAULT_LOCALES.map(loc => ({
      url: `${baseUrl}/${loc}/category/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.75,
      alternates
    }))
    return [baseEntry, ...localizedEntries]
  })

  // Blog routes
  const blogRoutes: MetadataRoute.Sitemap = getAllPosts().map(p => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: { languages: buildHreflangAlternates(`/blog/${p.slug}`) }
  }))

  // Tool routes with hreflang alternates
  const toolRoutes: MetadataRoute.Sitemap = ALL_TOOLS.map(t => ({
    url: `${baseUrl}/tools/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: t.isFeatured ? 0.9 : 0.7,
    alternates: { languages: buildHreflangAlternates(`/tools/${t.slug}`) }
  }))

  return [
    ...staticRoutes,
    ...localizedHubRoutes,
    ...categoryRoutes,
    ...blogRoutes,
    ...toolRoutes
  ]
}
