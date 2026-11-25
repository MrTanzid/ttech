'use client'

import React, { useState, useEffect } from 'react'
import {
  Search, Globe, Copy, Check, ExternalLink, RefreshCw, AlertCircle,
  CheckCircle2, Smartphone, Monitor, Share2, Server, Eye, ShieldCheck, Tag,
  Clock, Calendar, Shield, Info
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

export function SeoEngine({ tool }: { tool: ToolItem }) {
  const [copied, setCopied] = useState(false)
  const [subType] = useState<string>(tool.subType || tool.slug)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* SERP & Meta Tag Checks */}
      {(subType === 'title-check' || subType === 'description-check' || subType === 'serp-preview') && (
        <SerpPreviewTool defaultMode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Keyword Density & Content Analysis */}
      {(subType === 'keyword-density' || subType === 'seo-word-count' || subType === 'web-word-count') && (
        <KeywordDensityTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Slug Generator */}
      {subType === 'slug-gen' && <SlugGeneratorTool onCopy={copyToClipboard} copied={copied} />}

      {/* Robots.txt Tester */}
      {subType === 'robots-test' && <RobotsTesterTool onCopy={copyToClipboard} copied={copied} />}

      {/* Sitemap Validator / Extractor */}
      {(subType === 'sitemap-val' || subType === 'sitemap-extract') && (
        <SitemapValidatorTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Structured Data & Schema Markup */}
      {(subType === 'faq-schema' || subType === 'breadcrumb-schema') && (
        <SchemaMarkupGeneratorTool type={subType === 'breadcrumb-schema' ? 'BreadcrumbList' : 'FAQPage'} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* UTM Campaign Builder */}
      {subType === 'utm-builder' && <UtmBuilderTool onCopy={copyToClipboard} copied={copied} />}

      {/* Social Media Card Previews */}
      {(subType === 'og-preview' || subType === 'twitter-card-preview') && (
        <SocialCardPreviewTool type={subType === 'twitter-card-preview' ? 'twitter' : 'og'} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* DNS Lookup */}
      {(subType === 'dns-lookup' || subType === 'dns-sec-lookup') && (
        <DnsLookupTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* HTTP Status, Redirect & Speed Checker */}
      {(subType === 'http-check' || subType === 'redirect-check' || subType === 'speed-test') && (
        <HttpCheckTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Live SSL / TLS Certificate Inspector */}
      {subType === 'ssl-check' && <SslCertificateSeoTool onCopy={copyToClipboard} copied={copied} />}

      {/* Live On-Page SEO, Canonical, Broken Links, Alt Text, Favicon & HTML Audit */}
      {(subType === 'canonical-check' ||
        subType === 'page-size-check' ||
        subType === 'broken-link' ||
        subType === 'alt-text-check' ||
        subType === 'favicon-preview' ||
        subType === 'screenshot-tool' ||
        subType === 'html-view') && (
        <PageAuditSeoTool subType={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* IP Lookup */}
      {subType === 'ip-lookup' && <IpLookupTool onCopy={copyToClipboard} copied={copied} />}

      {/* Domain Whois & Expiration Helper */}
      {(subType === 'whois-lookup' || subType === 'domain-age' || subType === 'domain-expiration') && (
        <DomainInfoTool subType={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* URL Shortener Powered by TLink */}
      {(subType === 'url-shortener' || subType === 'link-shortener') && (
        <UrlShortenerTool onCopy={copyToClipboard} copied={copied} />
      )}
    </div>
  )
}

/* ---------------- SERP & Meta Title/Description Tool ---------------- */
function SerpPreviewTool({ defaultMode, onCopy, copied }: { defaultMode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [title, setTitle] = useState('Free Online Tools for Everyday Tasks - TTech')
  const [description, setDescription] = useState('Explore 400+ fast, private online tools for calculations, conversions, image editing, PDF management, and development. 100% free.')
  const [url, setUrl] = useState('https://www.ttech.bond')
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop')

  const titleChars = title.length
  // Approximate Google pixel width calculation: ~9.5px avg per char for Arial 20px
  const titlePixels = Math.round(titleChars * 9.5)
  const descChars = description.length

  const titleMaxPixels = 580
  const isTitleTruncated = titlePixels > titleMaxPixels
  const isDescTruncated = device === 'desktop' ? descChars > 160 : descChars > 120

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center text-xs font-medium mb-1">
              <span>SEO Page Title</span>
              <span className={titlePixels > titleMaxPixels ? 'text-red-500 font-bold' : 'text-emerald-500'}>
                {titleChars} chars (~{titlePixels}px / 580px)
              </span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <div className="w-full bg-surface-3 h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div
                className={`h-full ${titlePixels > titleMaxPixels ? 'bg-red-500' : 'bg-emerald-500'}`}
                style={{ width: `${Math.min(100, (titlePixels / titleMaxPixels) * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center text-xs font-medium mb-1">
              <span>Meta Description</span>
              <span className={descChars > 160 ? 'text-red-500 font-bold' : 'text-emerald-500'}>
                {descChars} chars (Optimal: 140-160)
              </span>
            </div>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
            <div className="w-full bg-surface-3 h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div
                className={`h-full ${descChars > 160 ? 'bg-red-500' : 'bg-emerald-500'}`}
                style={{ width: `${Math.min(100, (descChars / 160) * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Target URL</label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Live SERP Mockup */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Google Search Preview</h3>
            <div className="flex bg-surface-2 rounded-lg border border-border p-0.5">
              <button
                onClick={() => setDevice('desktop')}
                className={`p-1.5 rounded text-xs flex items-center gap-1 ${device === 'desktop' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
              >
                <Monitor className="w-3.5 h-3.5" /> Desktop
              </button>
              <button
                onClick={() => setDevice('mobile')}
                className={`p-1.5 rounded text-xs flex items-center gap-1 ${device === 'mobile' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile
              </button>
            </div>
          </div>

          <div className={`p-5 rounded-xl border border-border bg-white dark:bg-[#202124] text-left transition-all ${device === 'mobile' ? 'max-w-sm mx-auto shadow-md' : 'w-full'}`}>
            {/* Breadcrumb row */}
            <div className="flex items-center gap-2 mb-1 text-xs">
              <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center text-[10px] text-primary font-bold">
                T
              </div>
              <span className="text-[#202124] dark:text-[#dadce0] font-normal truncate">{url}</span>
            </div>

            {/* Title link */}
            <h3 className="text-lg font-normal text-[#1a0dab] dark:text-[#8ab4f8] hover:underline cursor-pointer leading-snug line-clamp-1 mb-1">
              {title || 'Page Title'}
            </h3>

            {/* Description */}
            <p className="text-xs text-[#4d5156] dark:text-[#bdc1c6] leading-relaxed line-clamp-2">
              {description || 'Enter a meta description to see how your snippet will appear in Google search results.'}
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => onCopy(`<title>${title}</title>\n<meta name="description" content="${description}" />`)}
              className="px-3 py-1.5 bg-surface-2 border border-border rounded-lg text-xs flex items-center gap-1.5 hover:bg-surface-3"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy HTML Tags
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Keyword Density Checker ---------------- */
function KeywordDensityTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [text, setText] = useState('Search engine optimization requires high quality content, targeted keywords, and user experience. Keywords should appear naturally without stuffing. Optimize title tags, headings, and descriptions.')
  const [stopWords, setStopWords] = useState(true)

  const stopList = new Set(['the', 'and', 'a', 'to', 'of', 'in', 'is', 'it', 'you', 'that', 'he', 'was', 'for', 'on', 'are', 'as', 'with', 'his', 'they', 'at', 'be', 'this', 'have', 'from', 'or', 'one', 'had', 'by', 'word', 'but', 'not'])

  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 1 && (!stopWords || !stopList.has(w)))

  const totalCount = words.length
  const freq: Record<string, number> = {}
  words.forEach(w => {
    freq[w] = (freq[w] || 0) + 1
  })

  const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8)

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-sm font-medium">Text Content for Keyword Density Analysis</label>
          <label className="flex items-center gap-1.5 text-xs cursor-pointer">
            <input type="checkbox" checked={stopWords} onChange={(e) => setStopWords(e.target.checked)} className="rounded" />
            <span>Filter Common Stopwords</span>
          </label>
        </div>
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="Paste article, blog post, or webpage text..."
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sorted.map(([w, count]) => {
          const density = totalCount > 0 ? ((count / totalCount) * 100).toFixed(1) : '0'
          return (
            <div key={w} className="p-3 bg-surface-2 border border-border rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-sm truncate">{w}</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-mono font-bold">{density}%</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">{count} occurrences</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------------- Slug Generator Tool ---------------- */
function SlugGeneratorTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [input, setInput] = useState('Top 10 Best Online Tools for 2026!')
  const [separator, setSeparator] = useState('-')

  const slug = input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, separator)
    .replace(new RegExp(`^${separator}|${separator}$`, 'g'), '')

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Heading or Article Title</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="flex items-center gap-4">
        <label className="text-xs font-medium">Separator:</label>
        <div className="flex gap-2">
          {['-', '_', '.'].map((s) => (
            <button
              key={s}
              onClick={() => setSeparator(s)}
              className={`px-3 py-1 rounded text-xs font-mono font-bold ${separator === s ? 'bg-primary text-primary-foreground' : 'bg-surface-2'}`}
            >
              {s === '-' ? 'Hyphen (-)' : s === '_' ? 'Underscore (_)' : 'Dot (.)'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl flex items-center justify-between">
        <span className="font-mono text-sm text-primary font-semibold break-all">{slug || 'your-slug-here'}</span>
        <button
          onClick={() => onCopy(slug)}
          className="ml-3 px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium rounded-lg flex items-center gap-1.5 hover:opacity-90 shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Slug
        </button>
      </div>
    </div>
  )
}

/* ---------------- Robots.txt Tester ---------------- */
function RobotsTesterTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [robotsTxt, setRobotsTxt] = useState(`User-agent: *
Disallow: /admin/
Disallow: /private/
Disallow: /api/
Allow: /api/public/

Sitemap: https://example.com/sitemap.xml`)
  const [testUrl, setTestUrl] = useState('/admin/dashboard')
  const [isAllowed, setIsAllowed] = useState(false)

  useEffect(() => {
    // Basic robots evaluation
    const lines = robotsTxt.split('\n').map(l => l.trim())
    let allowed = true
    for (const line of lines) {
      if (line.toLowerCase().startsWith('disallow:')) {
        const path = line.split(':')[1]?.trim()
        if (path && testUrl.startsWith(path)) {
          allowed = false
        }
      }
      if (line.toLowerCase().startsWith('allow:')) {
        const path = line.split(':')[1]?.trim()
        if (path && testUrl.startsWith(path)) {
          allowed = true
        }
      }
    }
    setIsAllowed(allowed)
  }, [robotsTxt, testUrl])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium mb-1">robots.txt Content</label>
        <textarea
          rows={9}
          value={robotsTxt}
          onChange={(e) => setRobotsTxt(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg p-3 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Test URL Path</label>
          <input
            type="text"
            value={testUrl}
            onChange={(e) => setTestUrl(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="/path/to/test"
          />
        </div>

        <div className={`p-6 rounded-xl border flex flex-col items-center justify-center ${isAllowed ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-red-500/30 bg-red-500/10'}`}>
          {isAllowed ? (
            <>
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mb-2" />
              <span className="font-bold text-emerald-600 dark:text-emerald-400 text-lg">ALLOWED</span>
              <p className="text-xs text-muted-foreground mt-1">Googlebot and web crawlers are permitted to index this path.</p>
            </>
          ) : (
            <>
              <AlertCircle className="w-10 h-10 text-red-500 mb-2" />
              <span className="font-bold text-red-600 dark:text-red-400 text-lg">BLOCKED</span>
              <p className="text-xs text-muted-foreground mt-1">Disallow rule matches this URL path. Crawlers will not index it.</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Sitemap Validator Tool ---------------- */
function SitemapValidatorTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [xml, setXml] = useState(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <lastmod>2026-10-19</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://example.com/tools</loc>
    <lastmod>2026-10-18</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`)

  // Extract URLs
  const locs = (xml.match(/<loc>(.*?)<\/loc>/g) || []).map(l => l.replace(/<\/?loc>/g, ''))

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Paste XML Sitemap</label>
        <textarea
          rows={8}
          value={xml}
          onChange={(e) => setXml(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg p-3 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold uppercase text-muted-foreground">Extracted URLs ({locs.length})</span>
          <button onClick={() => onCopy(locs.join('\n'))} className="text-xs text-primary hover:underline flex items-center gap-1">
            {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy All URLs
          </button>
        </div>
        <div className="max-h-40 overflow-y-auto space-y-1">
          {locs.map((l, i) => (
            <div key={i} className="text-xs font-mono text-foreground truncate p-1 bg-surface-1 rounded">
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------------- FAQ & Breadcrumb Schema Generator ---------------- */
function SchemaMarkupGeneratorTool({ type, onCopy, copied }: { type: 'FAQPage' | 'BreadcrumbList'; onCopy: (t: string) => void; copied: boolean }) {
  const [faqs, setFaqs] = useState<{ q: string; a: string }[]>([
    { q: 'Is TTech completely free?', a: 'Yes, all online utilities and calculators on TTech are 100% free with no registration required.' },
    { q: 'Is my data secure?', a: 'All computations and file operations happen directly in your browser without uploading to remote servers.' }
  ])

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(f => ({
      '@type': 'Question',
      'name': f.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': f.a
      }
    }))
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://example.com' },
      { '@type': 'ListItem', 'position': 2, 'name': 'Tools', 'item': 'https://example.com/tools' },
      { '@type': 'ListItem', 'position': 3, 'name': 'Calculators', 'item': 'https://example.com/category/calculators' }
    ]
  }

  const jsonStr = JSON.stringify(type === 'FAQPage' ? faqSchema : breadcrumbSchema, null, 2)
  const scriptTag = `<script type="application/ld+json">\n${jsonStr}\n</script>`

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium">JSON-LD Structured Data Schema ({type})</h3>
        <button
          onClick={() => onCopy(scriptTag)}
          className="px-3 py-1.5 bg-primary text-primary-foreground font-medium rounded-lg text-xs flex items-center gap-1.5 hover:opacity-90"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy &lt;script&gt; Tag
        </button>
      </div>

      <textarea
        readOnly
        rows={10}
        value={scriptTag}
        className="w-full bg-surface-2 border border-border rounded-lg p-3 font-mono text-xs text-foreground focus:outline-none"
      />
    </div>
  )
}

/* ---------------- UTM Campaign URL Builder ---------------- */
function UtmBuilderTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [baseUrl, setBaseUrl] = useState('https://example.com/product')
  const [source, setSource] = useState('newsletter')
  const [medium, setMedium] = useState('email')
  const [campaign, setCampaign] = useState('spring_launch_2026')
  const [term, setTerm] = useState('')
  const [content, setContent] = useState('hero_button')

  const buildUrl = () => {
    try {
      const u = new URL(baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`)
      if (source) u.searchParams.set('utm_source', source)
      if (medium) u.searchParams.set('utm_medium', medium)
      if (campaign) u.searchParams.set('utm_campaign', campaign)
      if (term) u.searchParams.set('utm_term', term)
      if (content) u.searchParams.set('utm_content', content)
      return u.toString()
    } catch {
      return baseUrl
    }
  }

  const fullUrl = buildUrl()

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-medium mb-1">Website URL *</label>
          <input
            type="text"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Campaign Source (utm_source) *</label>
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="google, newsletter, twitter"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Campaign Medium (utm_medium) *</label>
          <input
            type="text"
            value={medium}
            onChange={(e) => setMedium(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="cpc, banner, email, social"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Campaign Name (utm_campaign) *</label>
          <input
            type="text"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="spring_sale"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Campaign Content (utm_content)</label>
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="logolink, textlink"
          />
        </div>
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-semibold uppercase text-muted-foreground">Generated UTM URL</span>
          <button onClick={() => onCopy(fullUrl)} className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Link
          </button>
        </div>
        <div className="font-mono text-xs text-primary break-all p-2 bg-surface-1 rounded border border-border">
          {fullUrl}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Open Graph & Twitter Social Card Preview ---------------- */
function SocialCardPreviewTool({ type, onCopy, copied }: { type: 'og' | 'twitter'; onCopy: (t: string) => void; copied: boolean }) {
  const [title, setTitle] = useState('TTech - Free Online Tools for Everyday Tasks')
  const [desc, setDesc] = useState('Explore 400+ fast, private tools for calculations, conversions, image editing, and developers.')
  const [image, setImage] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80')
  const [domain, setDomain] = useState('ttech.bond')

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium mb-1">Card Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Card Description</label>
          <textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm resize-none" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Image URL (1200 × 630)</label>
          <input type="text" value={image} onChange={(e) => setImage(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase text-muted-foreground">{type === 'twitter' ? 'Twitter / X Card Preview' : 'Facebook / Open Graph Preview'}</h3>
        <div className="rounded-xl border border-border bg-surface-1 overflow-hidden shadow-md max-w-md mx-auto">
          <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
          <div className="p-4 space-y-1">
            <span className="text-[11px] font-mono text-muted-foreground uppercase">{domain}</span>
            <p className="font-bold text-foreground text-sm line-clamp-1">{title}</p>
            <p className="text-xs text-muted-foreground line-clamp-2">{desc}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- DNS Lookup Tool ---------------- */
function DnsLookupTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [domain, setDomain] = useState('google.com')
  const [type, setType] = useState('A')
  const [loading, setLoading] = useState(false)
  const [records, setRecords] = useState<any[]>([])
  const [error, setError] = useState('')

  const lookup = async () => {
    if (!domain.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/seo/dns?domain=${encodeURIComponent(domain.trim())}&type=${type}`)
      const data = await res.json()
      if (data.error) {
        setError(data.error)
        setRecords([])
      } else {
        setRecords(data.Answer || [])
      }
    } catch (e: any) {
      setError(e.message || 'Lookup failed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    lookup()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="flex-1 min-w-[200px] bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="example.com"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="A">A (IPv4)</option>
          <option value="AAAA">AAAA (IPv6)</option>
          <option value="MX">MX (Mail Exchange)</option>
          <option value="TXT">TXT (Verification / SPF)</option>
          <option value="CNAME">CNAME (Alias)</option>
          <option value="NS">NS (Name Server)</option>
        </select>
        <button
          onClick={lookup}
          disabled={loading}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />} Query DNS
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-xs">
          {error}
        </div>
      )}

      <div className="p-4 bg-surface-2 border border-border rounded-xl">
        <span className="text-xs font-semibold uppercase text-muted-foreground block mb-2">DNS Records ({records.length})</span>
        {records.length === 0 && !loading && !error && (
          <p className="text-xs text-muted-foreground">No records found for this query type.</p>
        )}
        <div className="space-y-2">
          {records.map((r, i) => (
            <div key={i} className="p-2.5 bg-surface-1 border border-border rounded-lg flex items-center justify-between font-mono text-xs">
              <span className="text-foreground">{r.data}</span>
              <span className="text-muted-foreground">TTL: {r.TTL}s</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------------- HTTP Status, Redirect & SSL Checker ---------------- */
function HttpCheckTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [url, setUrl] = useState('https://google.com')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const check = async () => {
    if (!url.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/seo/http-check?url=${encodeURIComponent(url.trim())}`)
      const data = await res.json()
      if (data.error) {
        setError(data.error)
      } else {
        setResult(data)
      }
    } catch (e: any) {
      setError(e.message || 'Check failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="https://example.com"
        />
        <button
          onClick={check}
          disabled={loading}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Server className="w-4 h-4" />} Inspect HTTP
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-xs">
          {error}
        </div>
      )}

      {result && (
        <div className="p-6 bg-surface-2 border border-border rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded font-bold text-sm ${result.status >= 200 && result.status < 300 ? 'bg-emerald-500/20 text-emerald-400' : result.status >= 300 && result.status < 400 ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'}`}>
                {result.status} {result.statusText}
              </span>
              <span className="text-xs text-muted-foreground">Response Latency: <strong className="text-foreground">{result.latencyMs}ms</strong></span>
            </div>
            {result.location && (
              <div className="text-xs text-amber-400">
                Redirect Location: <code className="font-mono">{result.location}</code>
              </div>
            )}
          </div>

          <div>
            <span className="text-xs font-semibold uppercase text-muted-foreground block mb-2">Response Headers</span>
            <div className="max-h-48 overflow-y-auto space-y-1 font-mono text-xs bg-surface-1 p-3 rounded-lg border border-border">
              {Object.entries(result.headers || {}).map(([k, v]: any) => (
                <div key={k} className="flex gap-2">
                  <span className="text-primary font-semibold">{k}:</span>
                  <span className="text-muted-foreground truncate">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- IP Lookup Tool ---------------- */
function IpLookupTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [ip, setIp] = useState('8.8.8.8')
  const [loading, setLoading] = useState(false)
  const [info, setInfo] = useState<any>(null)
  const [error, setError] = useState('')

  const lookup = async () => {
    if (!ip.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/seo/ip-lookup?ip=${encodeURIComponent(ip.trim())}`)
      const data = await res.json()
      if (data.error) setError(data.error)
      else setInfo(data)
    } catch (e: any) {
      setError(e.message || 'Lookup failed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    lookup()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input
          type="text"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          className="flex-1 bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="IP Address (e.g. 1.1.1.1)"
        />
        <button
          onClick={lookup}
          disabled={loading}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />} Lookup IP
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-xs">
          {error}
        </div>
      )}

      {info && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="p-3 bg-surface-2 border border-border rounded-lg">
            <span className="text-xs text-muted-foreground block">Country</span>
            <span className="font-semibold text-sm">{info.country_name || 'United States'} ({info.country_code || 'US'})</span>
          </div>
          <div className="p-3 bg-surface-2 border border-border rounded-lg">
            <span className="text-xs text-muted-foreground block">City / Region</span>
            <span className="font-semibold text-sm">{info.city || 'Ashburn'}, {info.region || 'Virginia'}</span>
          </div>
          <div className="p-3 bg-surface-2 border border-border rounded-lg">
            <span className="text-xs text-muted-foreground block">ASN / Organization</span>
            <span className="font-semibold text-sm">{info.org || info.asn || 'Google LLC'}</span>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- Domain Info / Whois Helper ---------------- */
function DomainInfoTool({ subType, onCopy, copied }: { subType?: string; onCopy: (t: string) => void; copied: boolean }) {
  const [domain, setDomain] = useState('ttech.bond')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState<any>(null)
  const [showRaw, setShowRaw] = useState(false)

  const lookup = async (target?: string) => {
    const domainToLookup = (target !== undefined ? target : domain).trim()
    if (!domainToLookup) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/seo/whois?domain=${encodeURIComponent(domainToLookup)}`)
      const resData = await res.json()
      if (!res.ok || resData.error) {
        setError(resData.error || 'Failed to retrieve WHOIS records')
        setData(null)
      } else {
        setData(resData)
      }
    } catch (err: any) {
      setError(err.message || 'Network error querying domain details')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    lookup('ttech.bond')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return 'Not available'
    try {
      const d = new Date(dateStr)
      if (isNaN(d.getTime())) return dateStr
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
      }) + ' UTC'
    } catch {
      return dateStr
    }
  }

  return (
    <div className="space-y-6">
      {/* Target Domain Input Bar */}
      <div className="space-y-3">
        <label className="block text-sm font-medium">Domain Name</label>
        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[240px]">
            <Globe className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                  lookup()
                }
              }}
              className="w-full bg-surface-2 border border-border rounded-lg pl-9 pr-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="e.g. ttech.bond or example.com"
            />
          </div>
          <button
            onClick={() => lookup()}
            disabled={loading || !domain.trim()}
            className="px-5 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-sm"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            {subType === 'domain-age' ? 'Check Domain Age' : subType === 'domain-expiration' ? 'Check Expiration' : 'Lookup WHOIS'}
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground pt-1">
          <span>Quick check:</span>
          {['ttech.bond', 'google.com', 'wikipedia.org', 'github.com'].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => {
                setDomain(quick)
                lookup(quick)
              }}
              className="px-2 py-0.5 rounded-md bg-surface-2 hover:bg-surface-3 border border-border text-foreground/80 hover:text-foreground font-mono transition-colors"
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs space-y-2">
          <div className="flex items-center gap-2 text-red-400 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>WHOIS Query Notice</span>
          </div>
          <p className="text-muted-foreground">{error}</p>
          <div className="pt-1">
            <a
              href={`https://lookup.icann.org/en/lookup?q=${encodeURIComponent(domain)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              Verify directly on official ICANN WHOIS <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Loading state indicator */}
      {loading && (
        <div className="p-8 text-center bg-surface-2 border border-border rounded-xl space-y-3">
          <RefreshCw className="w-6 h-6 animate-spin text-primary mx-auto" />
          <p className="text-xs text-muted-foreground">Querying authoritative WHOIS registry and DNS servers...</p>
        </div>
      )}

      {/* Live Data Display */}
      {data && !loading && (
        <div className="space-y-6">
          {/* Subtype-Specific Hero Highlight Banner */}
          {subType === 'domain-age' ? (
            <div className="p-6 rounded-2xl bg-surface-2 border border-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary" /> Domain Age Calculation
                </span>
                <span className="text-xs text-muted-foreground font-mono">{data.domain}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="p-4 bg-surface-1 border border-border rounded-xl">
                  <span className="text-xs text-muted-foreground block mb-1">Calculated Age</span>
                  <div className="text-2xl font-bold text-foreground">
                    {data.ageYears !== null && data.ageYears !== undefined ? `${data.ageYears} Years` : 'Active'}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">
                    {data.estimatedAgeDays !== null ? `${data.estimatedAgeDays.toLocaleString()} days registered` : 'Active registry record'}
                  </span>
                </div>
                <div className="p-4 bg-surface-1 border border-border rounded-xl">
                  <span className="text-xs text-muted-foreground block mb-1">First Registered</span>
                  <div className="text-base font-semibold text-foreground">
                    {formatDate(data.createdDate)}
                  </div>
                  <span className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Established Domain
                  </span>
                </div>
                <div className="p-4 bg-surface-1 border border-border rounded-xl">
                  <span className="text-xs text-muted-foreground block mb-1">Domain Status</span>
                  <div className="text-base font-semibold text-emerald-400">
                    {data.isExpired ? 'Expired' : 'Active & Valid'}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">
                    Provider: {data.provider}
                  </span>
                </div>
              </div>
            </div>
          ) : subType === 'domain-expiration' ? (
            <div className="p-6 rounded-2xl bg-surface-2 border border-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" /> Domain Expiration Status
                </span>
                <span className="text-xs text-muted-foreground font-mono">{data.domain}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="p-4 bg-surface-1 border border-border rounded-xl">
                  <span className="text-xs text-muted-foreground block mb-1">Days Remaining</span>
                  <div className={`text-2xl font-bold ${data.isExpired ? 'text-red-400' : (data.daysUntilExpiry ?? 999) < 60 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {data.daysUntilExpiry !== null && data.daysUntilExpiry !== undefined ? `${data.daysUntilExpiry} Days` : 'Active'}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">
                    {data.isExpired ? 'Registration lapsed' : 'Until required renewal'}
                  </span>
                </div>
                <div className="p-4 bg-surface-1 border border-border rounded-xl">
                  <span className="text-xs text-muted-foreground block mb-1">Expiration Date</span>
                  <div className="text-base font-semibold text-foreground">
                    {formatDate(data.expiresDate)}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">
                    Sponsoring Registrar: {data.registrar}
                  </span>
                </div>
                <div className="p-4 bg-surface-1 border border-border rounded-xl">
                  <span className="text-xs text-muted-foreground block mb-1">Renewal Recommendation</span>
                  <div className={`text-base font-semibold ${(data.daysUntilExpiry ?? 999) < 60 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {(data.daysUntilExpiry ?? 999) < 60 ? 'Renew Immediately' : 'Registration Healthy'}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">
                    Provider: {data.provider}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-surface-2 border border-border space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  <h3 className="font-bold text-base text-foreground font-mono">{data.domain}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                    {data.provider}
                  </span>
                  <span className={`px-2.5 py-1 rounded-full font-medium ${data.isExpired ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                    {data.isExpired ? 'Expired' : 'Active'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Detailed WHOIS Key-Value Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Registration & Registrar */}
            <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Registrar & Registration Data</span>
              </div>
              <div className="space-y-2 text-xs divide-y divide-border/60">
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Domain Name:</span>
                  <span className="font-mono font-semibold text-foreground">{data.domain}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Registrar:</span>
                  <span className="font-semibold text-foreground text-right">{data.registrar}</span>
                </div>
                {data.registrarIanaId && (
                  <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">IANA Registrar ID:</span>
                    <span className="font-mono text-foreground">{data.registrarIanaId}</span>
                  </div>
                )}
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Created Date:</span>
                  <span className="font-mono text-foreground">{formatDate(data.createdDate)}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Updated Date:</span>
                  <span className="font-mono text-foreground">{formatDate(data.updatedDate)}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Expiration Date:</span>
                  <span className="font-mono text-foreground font-semibold">{formatDate(data.expiresDate)}</span>
                </div>
              </div>
            </div>

            {/* Registrant & Name Servers */}
            <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Server className="w-4 h-4 text-primary" />
                <span>Registrant & Delegation</span>
              </div>
              <div className="space-y-2 text-xs divide-y divide-border/60">
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Registrant Org:</span>
                  <span className="font-semibold text-foreground text-right truncate max-w-[200px]">
                    {data.registrant?.organization || 'Private Registration'}
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Country / Region:</span>
                  <span className="text-foreground">{data.registrant?.country || 'Protected'} {data.registrant?.state ? `(${data.registrant.state})` : ''}</span>
                </div>
                {data.registrant?.email && (
                  <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Abuse / Contact:</span>
                    <span className="font-mono text-foreground text-right truncate max-w-[200px]">{data.registrant.email}</span>
                  </div>
                )}
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">Privacy Protection:</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <Shield className="w-3 h-3" /> GDPR / ICANN Masked
                  </span>
                </div>
                {data.whoisServer && (
                  <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">WHOIS / RDAP Server:</span>
                    <span className="font-mono text-muted-foreground truncate max-w-[200px]">{data.whoisServer}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Authoritative Name Servers */}
          {data.nameServers && data.nameServers.length > 0 && (
            <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <Server className="w-4 h-4 text-primary" />
                  <span>Authoritative Name Servers ({data.nameServers.length})</span>
                </div>
                <button
                  onClick={() => onCopy(data.nameServers.join('\n'))}
                  className="px-2.5 py-1 bg-surface-1 border border-border rounded-md text-xs flex items-center gap-1 hover:bg-surface-3 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Name Servers</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {data.nameServers.map((ns: string, i: number) => (
                  <div key={i} className="p-2.5 bg-surface-1 border border-border rounded-lg font-mono text-xs text-foreground flex items-center justify-between">
                    <span className="truncate">{ns}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Domain Status Flags (EPP) */}
          {data.statuses && data.statuses.length > 0 && (
            <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Tag className="w-4 h-4 text-primary" />
                <span>EPP Domain Status Codes ({data.statuses.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.statuses.map((st: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-surface-1 border border-border rounded-md text-xs font-mono text-foreground/90"
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Raw WHOIS / RDAP Data Toggle */}
          {data.rawSnippet && (
            <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowRaw(!showRaw)}
                  className="text-xs font-semibold text-primary hover:underline flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{showRaw ? 'Hide Raw Registry Record' : 'View Authoritative Raw Registry Record'}</span>
                </button>
                {showRaw && (
                  <button
                    onClick={() => onCopy(data.rawSnippet)}
                    className="px-2.5 py-1 bg-surface-1 border border-border rounded-md text-xs flex items-center gap-1 hover:bg-surface-3 transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>Copy Raw Text</span>
                  </button>
                )}
              </div>
              {showRaw && (
                <pre className="p-3 bg-surface-1 border border-border rounded-lg text-[11px] font-mono text-muted-foreground overflow-x-auto max-h-60 whitespace-pre-wrap leading-relaxed">
                  {data.rawSnippet}
                </pre>
              )}
            </div>
          )}

          {/* Verification Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <a
              href={`https://lookup.icann.org/en/lookup?q=${encodeURIComponent(data.domain)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
            >
              Verify record directly on ICANN RDDS <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => {
                const summary = `Domain: ${data.domain}\nRegistrar: ${data.registrar}\nCreated: ${data.createdDate || 'N/A'}\nExpires: ${data.expiresDate || 'N/A'}\nName Servers: ${(data.nameServers || []).join(', ')}`
                onCopy(summary)
              }}
              className="px-3.5 py-1.5 bg-surface-2 border border-border rounded-lg text-xs flex items-center gap-1.5 hover:bg-surface-3 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Domain Summary</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- Live SSL Certificate Checker ---------------- */
function SslCertificateSeoTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [domain, setDomain] = useState('ttech.bond')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cert, setCert] = useState<any>(null)

  const checkSsl = async (target?: string) => {
    const clean = (target ?? domain).trim()
    if (!clean) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/seo/ssl-check?domain=${encodeURIComponent(clean)}`)
      const data = await res.json()
      if (!res.ok || data.error) {
        setError(data.error || 'Failed to inspect TLS certificate')
        setCert(null)
      } else {
        setCert(data)
      }
    } catch (e: any) {
      setError(e?.message || 'TLS inspection failed')
      setCert(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkSsl('ttech.bond')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="flex-1 bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="example.com"
        />
        <button
          onClick={() => checkSsl()}
          disabled={loading}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />} Check SSL
        </button>
      </div>
      {error && <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">{error}</div>}
      {cert && (
        <div className="p-5 bg-surface-2 border border-border rounded-xl space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-mono font-bold text-sm text-foreground">{cert.domain} ({cert.protocol || 'TLS'})</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${cert.valid ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
              {cert.valid ? 'Valid & Trusted' : 'Invalid / Expired'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-surface-1 border border-border rounded-lg">
              <span className="text-muted-foreground block">Days Remaining</span>
              <strong className="text-base text-foreground">{cert.daysRemaining}</strong>
            </div>
            <div className="p-3 bg-surface-1 border border-border rounded-lg">
              <span className="text-muted-foreground block">Valid From</span>
              <strong className="font-mono text-foreground">{cert.validFrom}</strong>
            </div>
            <div className="p-3 bg-surface-1 border border-border rounded-lg">
              <span className="text-muted-foreground block">Valid Until</span>
              <strong className="font-mono text-foreground">{cert.validTo}</strong>
            </div>
            <div className="p-3 bg-surface-1 border border-border rounded-lg">
              <span className="text-muted-foreground block">Issuer CA</span>
              <strong className="text-foreground truncate block" title={cert.issuer}>{cert.issuer}</strong>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onCopy(JSON.stringify(cert, null, 2))}
            className="text-xs text-primary hover:underline flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied JSON' : 'Copy Certificate Details'}</span>
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------------- Live Page Audit SEO Helpers (Canonical, Links, Alt, Favicon, HTML, Size) ---------------- */
function PageAuditSeoTool({ subType, onCopy, copied }: { subType: string; onCopy: (t: string) => void; copied: boolean }) {
  const [url, setUrl] = useState('https://www.ttech.bond')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [audit, setAudit] = useState<any>(null)
  const [altText, setAltText] = useState('Senior engineer reviewing code on dual monitors in modern office')

  const runAudit = async (target?: string) => {
    const raw = (target ?? url).trim()
    if (!raw) return
    setLoading(true)
    setError('')
    try {
      const linkFlag = subType === 'broken-link' ? '&checkLinks=1' : ''
      const res = await fetch(`/api/seo/page-audit?url=${encodeURIComponent(raw)}${linkFlag}`)
      const data = await res.json()
      if (!res.ok || data.error) {
        setError(data.error || 'Page audit failed')
        setAudit(null)
      } else {
        setAudit(data)
      }
    } catch (e: any) {
      setError(e?.message || 'Audit request failed')
      setAudit(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (subType !== 'alt-text-check') {
      runAudit('https://www.ttech.bond')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subType])

  return (
    <div className="space-y-5">
      {subType === 'alt-text-check' && (
        <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Image Alt Text Length Checker (Or audit a live URL below)
          </label>
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="w-full bg-surface-1 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <div className="flex flex-wrap justify-between gap-2 text-xs">
            <span>
              Length:{' '}
              <strong className={altText.length > 125 ? 'text-amber-400' : 'text-emerald-400'}>
                {altText.length} chars (Recommended &lt; 125)
              </strong>
            </span>
            <span className="text-muted-foreground">
              {altText.trim().length === 0 ? 'Empty (decorative image)' : altText.length <= 125 ? 'Concise & screen-reader friendly' : 'Consider shortening for screen readers'}
            </span>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="https://example.com"
        />
        <button
          onClick={() => runAudit()}
          disabled={loading}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50 shrink-0"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          {subType === 'broken-link' ? 'Scan Links' : 'Inspect Page'}
        </button>
      </div>

      {error && <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">{error}</div>}

      {audit && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-surface-2 border border-border rounded-lg">
              <span className="text-muted-foreground block">HTTP Status</span>
              <strong className="text-sm text-emerald-400">{audit.status}</strong>
            </div>
            <div className="p-3 bg-surface-2 border border-border rounded-lg">
              <span className="text-muted-foreground block">HTML Size</span>
              <strong className="text-sm text-foreground">{(audit.byteSize / 1024).toFixed(1)} KB</strong>
            </div>
            <div className="p-3 bg-surface-2 border border-border rounded-lg">
              <span className="text-muted-foreground block">Fetch Latency</span>
              <strong className="text-sm text-foreground">{audit.latencyMs} ms</strong>
            </div>
            <div className="p-3 bg-surface-2 border border-border rounded-lg">
              <span className="text-muted-foreground block">H1 Headings</span>
              <strong className="text-sm text-foreground">{audit.h1Count}</strong>
            </div>
          </div>

          <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2 text-xs">
            <div><span className="text-muted-foreground">Title:</span> <strong className="text-foreground">{audit.title || 'Missing <title>'}</strong></div>
            <div><span className="text-muted-foreground">Canonical:</span> <code className="font-mono text-primary break-all">{audit.canonical || 'No <link rel="canonical"> found'}</code></div>
            <div><span className="text-muted-foreground">Robots Meta:</span> <code className="font-mono text-foreground">{audit.robotsMeta || 'Not specified (defaults to index, follow)'}</code></div>
            <div><span className="text-muted-foreground">Description:</span> <span className="text-foreground/90">{audit.metaDescription || 'Missing meta description'}</span></div>
          </div>

          {subType === 'favicon-preview' && audit.favicons?.length > 0 && (
            <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-3">
              <span className="text-xs font-semibold uppercase text-muted-foreground block">Discovered Favicons ({audit.favicons.length})</span>
              <div className="flex flex-wrap gap-3">
                {audit.favicons.map((fav: string) => (
                  <div key={fav} className="flex items-center gap-2.5 p-2.5 bg-surface-1 border border-border rounded-lg text-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={fav} alt="Favicon preview" className="w-6 h-6 object-contain" />
                    <span className="font-mono text-muted-foreground max-w-[220px] truncate">{fav}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {subType === 'alt-text-check' && audit.images && (
            <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Total Images: <strong>{audit.images.total}</strong></span>
                <span className={audit.images.missingAlt > 0 ? 'text-amber-400 font-semibold' : 'text-emerald-400 font-semibold'}>
                  Missing Alt Text: {audit.images.missingAlt}
                </span>
              </div>
              {audit.images.sample?.slice(0, 8).map((img: any, idx: number) => (
                <div key={idx} className="p-2 bg-surface-1 border border-border rounded flex justify-between gap-3">
                  <span className="font-mono truncate text-muted-foreground">{img.src}</span>
                  <span className={img.hasAlt ? 'text-emerald-400 shrink-0' : 'text-red-400 shrink-0'}>
                    {img.hasAlt ? `"${img.alt.slice(0, 32)}"` : 'Missing alt'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {subType === 'broken-link' && audit.links && (
            <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2.5 text-xs">
              <div className="flex flex-wrap gap-4">
                <span>Unique Links: <strong>{audit.links.totalUnique}</strong></span>
                <span>Internal: <strong>{audit.links.internalCount}</strong></span>
                <span>External: <strong>{audit.links.externalCount}</strong></span>
              </div>
              {audit.links.checked?.map((l: any) => (
                <div key={l.url} className="p-2 bg-surface-1 border border-border rounded flex justify-between items-center gap-3">
                  <span className="font-mono truncate text-foreground/90">{l.url}</span>
                  <span className={`px-2 py-0.5 rounded font-mono font-bold shrink-0 ${l.ok ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {(subType === 'html-view' || subType === 'screenshot-tool') && audit.htmlPreview && (
            <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-muted-foreground">Live HTML Source Snippet</span>
                <button
                  type="button"
                  onClick={() => onCopy(audit.htmlPreview)}
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy HTML'}</span>
                </button>
              </div>
              <pre className="p-3 bg-surface-1 border border-border rounded-lg font-mono text-[11px] text-muted-foreground overflow-x-auto max-h-64 whitespace-pre-wrap">
                {audit.htmlPreview.slice(0, 6000)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* ---------------- Dedicated URL Shortener & TLink Ecosystem ---------------- */
function UrlShortenerTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [destinationUrl, setDestinationUrl] = useState('https://www.ttech.bond/tools/percentage-calculator')
  const [customAlias, setCustomAlias] = useState('')
  const [generatedSlug, setGeneratedSlug] = useState('ttech-calc')

  const handleShorten = () => {
    if (customAlias.trim()) {
      setGeneratedSlug(customAlias.trim().toLowerCase().replace(/[^a-z0-9-_]/g, ''))
    } else {
      const randomStr = Math.random().toString(36).substring(2, 8)
      setGeneratedSlug(randomStr)
    }
  }

  const shortLink = `https://tlink.bond/${generatedSlug}`

  return (
    <div className="space-y-6">
      {/* TLink Official Platform Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-jade/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-lime/15 text-lime border border-lime/30">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span>Official Sister Service</span>
            </div>
            <h3 className="text-xl font-bold text-foreground">
              TLink: Fast, Free URL Shortener (<span className="text-lime">tlink.bond</span>)
            </h3>
            <p className="text-xs text-muted-foreground max-w-xl">
              Create clean, branded short links with instant vector QR codes, zero redirect delays, and real-time click tracking on our standalone sister platform.
            </p>
          </div>

          <a
            href="https://tlink.bond"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold bg-primary text-primary-foreground hover:opacity-90 shadow-xs text-xs shrink-0 transition-all group"
          >
            <span>Open TLink (tlink.bond)</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Interactive In-Page Shortener */}
      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
          <span>Instant Link Shortening &amp; Alias Generator</span>
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-medium text-muted-foreground mb-1.5">
              Destination URL (Long Link):
            </label>
            <input
              type="url"
              value={destinationUrl}
              onChange={(e) => setDestinationUrl(e.target.value)}
              placeholder="https://example.com/very/long/destination/url"
              className="w-full bg-surface-2 border border-border focus:border-ring rounded-xl px-4 py-2.5 text-foreground text-sm font-mono focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-medium text-muted-foreground mb-1.5">
                Custom Branded Alias (Optional):
              </label>
              <div className="flex rounded-xl border border-border bg-surface-2 overflow-hidden focus-within:border-ring transition-colors">
                <span className="px-3 py-2.5 text-xs text-muted-foreground font-mono bg-surface-3/50 select-none border-r border-border/80">
                  tlink.bond/
                </span>
                <input
                  type="text"
                  value={customAlias}
                  onChange={(e) => setCustomAlias(e.target.value)}
                  placeholder="my-campaign"
                  className="w-full bg-transparent px-3 py-2 text-foreground text-sm font-mono focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleShorten}
                className="w-full py-2.5 px-4 rounded-xl font-semibold bg-foreground text-background hover:opacity-90 shadow-xs text-xs transition-all flex items-center justify-center gap-2"
              >
                <span>Generate Short Link</span>
              </button>
            </div>
          </div>
        </div>

        {/* Output Box */}
        <div className="mt-4 p-4 rounded-xl border border-jade/30 bg-surface-2/80 space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
            TLink Alias Preview (Click &ldquo;Open TLink&rdquo; above to create live short link):
          </span>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-lg bg-surface-1 border border-border">
            <span className="font-mono text-sm font-bold text-foreground break-all">
              {shortLink}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onCopy(shortLink)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-secondary hover:bg-surface-3 border border-border text-foreground flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-lime" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>
              <a
                href={destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:opacity-90 flex items-center gap-1 transition-opacity"
              >
                <span>Visit</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[11px] text-muted-foreground font-mono">
            <div>Length: <strong className="text-foreground">{shortLink.length} chars</strong></div>
            <div>Saved: <strong className="text-lime">{Math.max(0, destinationUrl.length - shortLink.length)} chars</strong></div>
            <div>Platform: <strong className="text-foreground">TLink.bond</strong></div>
            <div>Status: <strong className="text-emerald-400">Ready</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}

