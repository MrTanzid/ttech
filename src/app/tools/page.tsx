import React from 'react'
import { Metadata } from 'next'
import { AllToolsView } from '@/components/tools/AllToolsView'
import { buildHreflangAlternates } from '@/lib/i18n/config'

export const metadata: Metadata = {
  title: 'All 433 Free Online Tools (Calculators, Converters & PDF) | TTech',
  description: 'Explore our complete suite of 433 free client-side online tools. Instant calculations, document converters, PDF management, and developer utilities with 100% privacy.',
  keywords: [
    'all online tools',
    'free online tools',
    'free calculators',
    'pdf tools online',
    'file converters',
    'developer tools',
    'ttech tools list'
  ],
  alternates: {
    canonical: 'https://www.ttech.bond/tools',
    languages: buildHreflangAlternates('/tools')
  },
  openGraph: {
    title: 'All 433 Free Online Tools | TTech',
    description: 'Explore our complete suite of 433 free client-side online tools for calculations, conversions, PDF editing, and development.',
    url: 'https://www.ttech.bond/tools',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All 433 Free Online Tools | TTech',
    description: 'Explore 433 free client-side online tools for calculations, conversions, PDF editing, and development.'
  }
}

export default function AllToolsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': 'All 433 Free Online Tools - TTech',
    'description': 'Directory of 433 free client-side online tools across 15 categories.',
    'url': 'https://www.ttech.bond/tools'
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AllToolsView />
    </>
  )
}
