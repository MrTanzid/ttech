import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: ['Googlebot', 'Mediapartners-Google', 'Google-Adwords-DisplayAds-Web', 'Bingbot', 'Applebot', 'DuckDuckBot'],
        allow: '/',
        disallow: ['/api/'],
      }
    ],
    sitemap: 'https://ttech.bond/sitemap.xml',
    host: 'https://ttech.bond',
  }
}
