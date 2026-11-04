import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/icon*', '/apple-icon*'],
      },
      {
        userAgent: [
          'Googlebot',
          'Mediapartners-Google',
          'Google-Adwords-DisplayAds-Web',
          'Bingbot',
          'msnbot',
          'BingPreview',
          'adidxbot',
          'Yandex',
          'YandexBot',
          'YandexMobileBot',
          'YandexImages',
          'YandexDirect',
          'YandexMedia',
          'YandexAccessibilityBot',
          'Applebot',
          'DuckDuckBot'
        ],
        allow: '/',
        disallow: ['/api/', '/icon*', '/apple-icon*'],
      }
    ],
    sitemap: 'https://www.ttech.bond/sitemap.xml',
    host: 'https://www.ttech.bond',
  }
}
