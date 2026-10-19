import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ALL_TOOLS, getToolBySlug } from '@/lib/tools/registry'
import { getCategoryById } from '@/lib/tools/categories'
import { ToolDispatcher } from '@/components/tools/ToolDispatcher'
import { getToolSEOData } from '@/lib/tools/seo-content'

interface ToolPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return ALL_TOOLS.map(t => ({
    slug: t.slug
  }))
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = getToolBySlug(params.slug)
  if (!tool) {
    return {
      title: 'Tool Not Found'
    }
  }

  const category = getCategoryById(tool.primaryCategory)
  const metaDescription = `${tool.description} 100% free online tool with instant in-browser execution and client-side privacy. No account required.`

  return {
    title: `${tool.name} - Free Online Tool | TTech`,
    description: metaDescription,
    keywords: [
      ...tool.keywords,
      tool.name,
      `${tool.name} online`,
      `free ${tool.name}`,
      `${tool.name} calculator`,
      `${tool.name} formula`,
      `how to use ${tool.name}`,
      category?.name || '',
      'client-side tool',
      'ttech tools'
    ],
    alternates: {
      canonical: `https://ttech.bond/tools/${tool.slug}`
    },
    openGraph: {
      title: `${tool.name} - Free Online Tool | TTech`,
      description: metaDescription,
      url: `https://ttech.bond/tools/${tool.slug}`,
      siteName: 'TTech',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name} | TTech`,
      description: metaDescription
    }
  }
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug)

  if (!tool) {
    notFound()
  }

  const category = getCategoryById(tool.primaryCategory)
  const seoData = getToolSEOData(tool)

  // JSON-LD structured data with SoftwareApplication, BreadcrumbList, and rich FAQPage
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        'name': tool.name,
        'operatingSystem': 'Any',
        'applicationCategory': category?.name || 'UtilitiesApplication',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        },
        'featureList': [
          'Client-side processing',
          'Instant in-browser execution',
          'Zero data collection',
          '100% Free with no account required'
        ],
        'description': tool.description
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://ttech.bond'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Tools',
            'item': 'https://ttech.bond/tools'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': category?.name || 'Category',
            'item': `https://ttech.bond/category/${category?.slug || 'calculators'}`
          },
          {
            '@type': 'ListItem',
            'position': 4,
            'name': tool.name,
            'item': `https://ttech.bond/tools/${tool.slug}`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        'mainEntity': seoData.faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolDispatcher tool={tool} />
    </>
  )
}

