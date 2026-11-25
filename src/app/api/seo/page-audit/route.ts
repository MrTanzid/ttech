import { NextRequest, NextResponse } from 'next/server'

const RESTRICTED_HOSTS = ['localhost', '127.0.0.1', '::1', '0.0.0.0']

function isPrivateIp(hostname: string): boolean {
  const lower = hostname.toLowerCase()
  if (RESTRICTED_HOSTS.includes(lower)) return true
  if (lower.endsWith('.local') || lower.endsWith('.internal') || lower.endsWith('.lan')) return true
  if (/^10\.\d+\.\d+\.\d+$/.test(lower)) return true
  if (/^192\.168\.\d+\.\d+$/.test(lower)) return true
  if (/^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(lower)) return true
  if (/^169\.254\.\d+\.\d+$/.test(lower)) return true
  return false
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()
}

function extractAttr(tag: string, attr: string): string {
  const re = new RegExp(`${attr}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')
  const match = tag.match(re)
  return decodeHtmlEntities(match?.[1] || match?.[2] || match?.[3] || '')
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const rawUrl = searchParams.get('url')?.trim()
  const checkLinks = searchParams.get('checkLinks') === '1'

  if (!rawUrl) {
    return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 })
  }

  let parsed: URL
  try {
    parsed = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`)
  } catch {
    return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return NextResponse.json({ error: 'Only HTTP and HTTPS protocols are supported' }, { status: 400 })
  }

  if (isPrivateIp(parsed.hostname)) {
    return NextResponse.json({ error: 'Requests to internal or private addresses are disallowed' }, { status: 403 })
  }

  const startTime = Date.now()
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 7000)

    const res = await fetch(parsed.toString(), {
      method: 'GET',
      headers: {
        'User-Agent': 'TTech-SEO-Auditor/1.0 (+https://www.ttech.bond)',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8'
      },
      redirect: 'follow',
      signal: controller.signal
    })
    clearTimeout(timeout)

    const latencyMs = Date.now() - startTime
    const rawHtml = await res.text()
    const html = rawHtml.slice(0, 1_500_000)
    const byteSize = new TextEncoder().encode(rawHtml).length

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
    const title = titleMatch ? decodeHtmlEntities(titleMatch[1].replace(/\s+/g, ' ')) : ''

    const metaTags = html.match(/<meta\b[^>]*>/gi) || []
    let metaDescription = ''
    let robotsMeta = ''
    for (const tag of metaTags) {
      const name = extractAttr(tag, 'name').toLowerCase()
      if (name === 'description' && !metaDescription) {
        metaDescription = extractAttr(tag, 'content')
      } else if (name === 'robots' && !robotsMeta) {
        robotsMeta = extractAttr(tag, 'content')
      }
    }

    const linkTags = html.match(/<link\b[^>]*>/gi) || []
    let canonical = ''
    const favicons: string[] = []
    for (const tag of linkTags) {
      const rel = extractAttr(tag, 'rel').toLowerCase()
      const href = extractAttr(tag, 'href')
      if (!href) continue
      let resolvedHref = href
      try {
        resolvedHref = new URL(href, res.url).toString()
      } catch {
        continue
      }
      if (rel.split(/\s+/).includes('canonical') && !canonical) {
        canonical = resolvedHref
      }
      if (rel.includes('icon')) {
        favicons.push(resolvedHref)
      }
    }
    if (favicons.length === 0) {
      favicons.push(`${parsed.origin}/favicon.ico`)
    }

    const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || []

    // Images & alt audit
    const imgTags = html.match(/<img\b[^>]*>/gi) || []
    let missingAltCount = 0
    const imageSample: Array<{ src: string; alt: string; hasAlt: boolean }> = []
    for (const img of imgTags) {
      const src = extractAttr(img, 'src')
      const hasAltAttr = /\balt\s*=/i.test(img)
      const alt = extractAttr(img, 'alt')
      const validAlt = hasAltAttr && alt.trim().length > 0
      if (!validAlt) missingAltCount++
      if (imageSample.length < 25 && src) {
        imageSample.push({ src, alt, hasAlt: validAlt })
      }
    }

    // Links extraction
    const anchorTags = html.match(/<a\b[^>]*>/gi) || []
    const uniqueLinks = new Set<string>()
    let internalCount = 0
    let externalCount = 0
    for (const a of anchorTags) {
      const href = extractAttr(a, 'href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
        continue
      }
      try {
        const u = new URL(href, res.url)
        if (u.protocol !== 'http:' && u.protocol !== 'https:') continue
        if (isPrivateIp(u.hostname)) continue
        if (u.hostname === parsed.hostname) internalCount++
        else externalCount++
        uniqueLinks.add(u.toString())
      } catch {
        // Ignore malformed URLs
      }
    }

    const checkedLinks: Array<{ url: string; status: number | string; ok: boolean }> = []
    if (checkLinks) {
      const sample = Array.from(uniqueLinks).slice(0, 12)
      const results = await Promise.all(
        sample.map(async (linkUrl) => {
          try {
            const c = new AbortController()
            const t = setTimeout(() => c.abort(), 3500)
            const r = await fetch(linkUrl, {
              method: 'HEAD',
              redirect: 'follow',
              headers: { 'User-Agent': 'TTech-Link-Checker/1.0' },
              signal: c.signal
            })
            clearTimeout(t)
            return { url: linkUrl, status: r.status, ok: r.status < 400 }
          } catch {
            return { url: linkUrl, status: 'Timeout/Error', ok: false }
          }
        })
      )
      checkedLinks.push(...results)
    }

    return NextResponse.json({
      url: res.url,
      status: res.status,
      latencyMs,
      byteSize,
      title,
      metaDescription,
      canonical,
      robotsMeta,
      h1Count: h1Matches.length,
      favicons: Array.from(new Set(favicons)).slice(0, 5),
      images: {
        total: imgTags.length,
        missingAlt: missingAltCount,
        sample: imageSample
      },
      links: {
        totalUnique: uniqueLinks.size,
        internalCount,
        externalCount,
        checked: checkedLinks
      },
      htmlPreview: html.slice(0, 40000)
    })
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.name === 'AbortError' ? 'Connection timed out' : err?.message || 'Audit request failed' },
      { status: 502 }
    )
  }
}
