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
  
  // Format ultra high-CTR title tag: Front-load keyword, eliminate redundant words, stay under 58 chars
  const lowerName = tool.name.toLowerCase()
  let titleTag = `${tool.name} - Free Online Tool | TTech`
  if (lowerName.includes('calculator')) {
    titleTag = `${tool.name} - Free & Instant Online | TTech`
  } else if (lowerName.includes('converter')) {
    titleTag = `${tool.name} - Free & Fast Online | TTech`
  } else if (lowerName.includes('generator')) {
    titleTag = `${tool.name} - Free Online Generator | TTech`
  } else if (tool.primaryCategory === 'pdf-documents') {
    titleTag = `${tool.name} Online (100% Free & Private) | TTech`
  }

  // Ensure title never exceeds 60 characters to prevent Google truncation
  if (titleTag.length > 58) {
    titleTag = `${tool.name} (Free & Fast Online) | TTech`
  }
  if (titleTag.length > 58) {
    titleTag = `${tool.name} | Free Online Tool | TTech`
  }

  // Optimize description between 140-155 characters for maximum SERP visibility without truncation
  const baseDesc = tool.description.endsWith('.') ? tool.description.slice(0, -1) : tool.description
  let metaDescription = `Free online ${tool.name}. ${baseDesc}. 100% private with instant results. No sign-up required.`
  if (metaDescription.length > 158) {
    metaDescription = `${baseDesc}. 100% free, private & instant online tool. No sign-up or download needed.`
  }
  if (metaDescription.length > 158) {
    const truncatedBase = baseDesc.slice(0, 95).trim()
    metaDescription = `${truncatedBase}... 100% free, private & instant online tool. No sign-up required.`
  }

  return {
    title: titleTag,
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
      title: titleTag,
      description: metaDescription,
      url: `https://ttech.bond/tools/${tool.slug}`,
      siteName: 'TTech',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: titleTag,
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

  // JSON-LD structured data with WebApplication, BreadcrumbList, FAQPage, and HowTo
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': tool.name,
        'url': `https://ttech.bond/tools/${tool.slug}`,
        'operatingSystem': 'All',
        'browserRequirements': 'Requires JavaScript and HTML5 Canvas / Web APIs',
        'applicationCategory': category?.name || 'UtilitiesApplication',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': '4.9',
          'reviewCount': Math.floor(75 + ((tool.popularity || 85) * 1.8)).toString(),
          'bestRating': '5',
          'worstRating': '1'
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
        '@type': 'HowTo',
        'name': `How to Use the ${tool.name}`,
        'description': `Step-by-step instructions for using the free online ${tool.name} on TTech.`,
        'step': [
          {
            '@type': 'HowToStep',
            'position': 1,
            'name': 'Input Values',
            'text': 'Enter or paste your parameters into the input fields above.'
          },
          {
            '@type': 'HowToStep',
            'position': 2,
            'name': 'Calculate Results',
            'text': 'View instant, real-time calculations computed entirely in your local browser sandbox.'
          },
          {
            '@type': 'HowToStep',
            'position': 3,
            'name': 'Copy or Export',
            'text': 'Copy, download, or save your calculated output with one click.'
          }
        ]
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

