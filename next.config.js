/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'ttech.bond',
          },
        ],
        destination: 'https://www.ttech.bond/:path*',
        permanent: true,
      },
      { source: '/blog/how-to-calculate-mortgage-payments-amortization-formula-guide', destination: '/blog/how-to-calculate-mortgage-payments', permanent: true },
      { source: '/tools/merge-pdf', destination: '/tools/pdf-merger', permanent: true },
      { source: '/tools/split-pdf', destination: '/tools/pdf-splitter', permanent: true },
      { source: '/tools/remove-pages', destination: '/tools/remove-pdf-pages', permanent: true },
      { source: '/tools/extract-pages', destination: '/tools/pdf-page-extractor', permanent: true },
      { source: '/tools/organize-pdf', destination: '/tools/pdf-page-reorder-tool', permanent: true },
      { source: '/tools/compress-pdf', destination: '/tools/pdf-compressor', permanent: true },
      { source: '/tools/rotate-pdf', destination: '/tools/pdf-page-rotator', permanent: true },
      { source: '/tools/add-page-numbers', destination: '/tools/pdf-page-numbering-tool', permanent: true },
      { source: '/tools/add-watermark', destination: '/tools/pdf-watermark-tool', permanent: true },
      { source: '/tools/watermark-pdf', destination: '/tools/pdf-watermark-tool', permanent: true },
      { source: '/tools/pdf-forms', destination: '/tools/pdf-forms-filler', permanent: true },
      { source: '/tools/unlock-pdf', destination: '/tools/pdf-unlocker-for-files-you-own', permanent: true },
      { source: '/tools/protect-pdf', destination: '/tools/pdf-password-protector', permanent: true },
      { source: '/tools/ai-summarizer', destination: '/tools/ai-pdf-summarizer', permanent: true },
      { source: '/tools/pdf-to-markdown', destination: '/tools/pdf-to-markdown-converter', permanent: true },
      { source: '/tools/word-to-pdf', destination: '/tools/word-to-pdf-converter', permanent: true },
      { source: '/tools/pdf-to-word', destination: '/tools/pdf-to-word-converter', permanent: true },
      { source: '/tools/powerpoint-to-pdf', destination: '/tools/powerpoint-to-pdf-converter', permanent: true },
      { source: '/tools/pdf-to-powerpoint', destination: '/tools/pdf-to-powerpoint-converter', permanent: true },
      { source: '/tools/excel-to-pdf', destination: '/tools/excel-to-pdf-converter', permanent: true },
      { source: '/tools/pdf-to-excel', destination: '/tools/pdf-to-excel-converter', permanent: true },
      { source: '/tools/jpg-to-pdf', destination: '/tools/jpg-to-pdf-converter', permanent: true },
      { source: '/tools/pdf-to-jpg', destination: '/tools/pdf-to-jpg-converter', permanent: true },
      { source: '/tools/html-to-pdf', destination: '/tools/html-to-pdf-converter', permanent: true },
      { source: '/tools/pdf-to-pdfa', destination: '/tools/pdf-to-pdfa-converter', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/(icon.*|apple-icon.*|opengraph-image.*|manifest\\.webmanifest)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/manifest.webmanifest',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/_next/static/media/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/ads.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, must-revalidate',
          },
        ],
      },
      {
        source: '/embed/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: 'frame-ancestors *',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
      {
        source: '/((?!embed).*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(self), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
