import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/layout/ThemeContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'
import { ScrollToTopButton } from '@/components/blog/ScrollToTopButton'
import { getTotalToolCount } from '@/lib/tools/registry'

const TOTAL_TOOLS = getTotalToolCount()

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const viewport: Viewport = {
  themeColor: '#0B0D0E',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ttech.bond'),
  title: {
    default: 'TTech - Free Online Tools for Everyday Tasks',
    template: '%s'
  },
  description: `Calculate, convert, and format with ${TOTAL_TOOLS} free online tools. Fast, private utilities for developers and students running 100% locally in your browser.`,
  keywords: [
    'online tools',
    'free calculator',
    'pdf tools',
    'unit converter',
    'developer tools',
    'seo tools',
    'image editor',
    'free online tools',
    'utility website'
  ],
  authors: [{ name: 'TTech Team', url: 'https://www.ttech.bond' }],
  creator: 'TTech',
  publisher: 'TTech',
  alternates: {
    canonical: 'https://www.ttech.bond'
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-144.png', sizes: '144x144', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' }
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.ttech.bond',
    siteName: 'TTech',
    title: 'TTech - Free Online Tools for Everyday Tasks',
    description: `${TOTAL_TOOLS} fast, private online tools for calculations, conversions, and document editing. 100% free, browser-based, and zero server data transfers.`,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'TTech - Free Online Tools for Everyday Tasks',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TTech - Free Online Tools for Everyday Tasks',
    description: 'Free, fast online tools for calculations, conversions, and document processing.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: '6fe1d833522e6702',
    other: {
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {})
    }
  },
  other: {
    'google-adsense-account': 'ca-pub-5610631594838389'
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Global Structured Data: Organization & WebSite with Sitelinks SearchBox
  const rootJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.ttech.bond/#website',
        'url': 'https://www.ttech.bond',
        'name': 'TTech',
        'description': 'Free Online Tools for Everyday Tasks',
        'publisher': {
          '@id': 'https://www.ttech.bond/#organization'
        },
        'potentialAction': {
          '@type': 'SearchAction',
          'target': {
            '@type': 'EntryPoint',
            'urlTemplate': 'https://www.ttech.bond/tools?q={search_term_string}'
          },
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.ttech.bond/#organization',
        'name': 'TTech',
        'url': 'https://www.ttech.bond',
        'logo': {
          '@type': 'ImageObject',
          '@id': 'https://www.ttech.bond/#logo',
          'url': 'https://www.ttech.bond/logo.png',
          'contentUrl': 'https://www.ttech.bond/logo.png',
          'caption': 'TTech Logo',
          'width': 512,
          'height': 512
        },
        'image': 'https://www.ttech.bond/logo.png',
        'description': `Practical online toolkit offering ${TOTAL_TOOLS} free, private tools for everyday digital tasks.`,
        'contactPoint': {
          '@type': 'ContactPoint',
          'email': 'support@ttech.bond',
          'contactType': 'customer support'
        }
      }
    ]
  }

  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`} style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/icon-48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/icon-96.png" type="image/png" sizes="96x96" />
        <link rel="icon" href="/icon-144.png" type="image/png" sizes="144x144" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="yandex-verification" content="6fe1d833522e6702" />
        {process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION && (
          <meta name="msvalidate.01" content={process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION} />
        )}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5610631594838389"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
      </head>
      <body className={`${inter.className} font-sans min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-lime selection:text-black transition-colors`}>
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-primary-foreground focus:font-semibold focus:text-xs"
          >
            Skip to main content
          </a>
          <GoogleAnalytics />
          <Header />
          <main id="main-content" className="flex-1 w-full max-w-full">{children}</main>
          <Footer />
          <ScrollToTopButton />
        </ThemeProvider>
      </body>
    </html>
  )
}
