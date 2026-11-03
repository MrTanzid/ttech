import { NextRequest, NextResponse } from 'next/server'

const RESTRICTED_HOSTS = ['localhost', '127.0.0.1', '::1', '0.0.0.0']

function isPrivateIp(hostname: string): boolean {
  if (RESTRICTED_HOSTS.includes(hostname.toLowerCase())) return true
  if (hostname.endsWith('.local') || hostname.endsWith('.internal')) return true
  // Match standard private IPv4
  if (/^10\.\d+\.\d+\.\d+$/.test(hostname)) return true
  if (/^192\.168\.\d+\.\d+$/.test(hostname)) return true
  if (/^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(hostname)) return true
  if (/^169\.254\.\d+\.\d+$/.test(hostname)) return true
  return false
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const targetUrl = searchParams.get('url')?.trim()

  if (!targetUrl) {
    return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 })
  }

  let parsed: URL
  try {
    parsed = new URL(targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`)
  } catch {
    return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
  }

  if (isPrivateIp(parsed.hostname)) {
    return NextResponse.json({ error: 'Requests to internal or private addresses are disallowed' }, { status: 403 })
  }

  const startTime = Date.now()
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 6000)

    const res = await fetch(parsed.toString(), {
      method: 'GET',
      headers: {
        'User-Agent': 'TTech-SEO-Checker/1.0 (+https://www.ttech.bond)'
      },
      redirect: 'manual', // allow checking redirect status
      signal: controller.signal
    })
    clearTimeout(timeout)

    const latency = Date.now() - startTime
    const headers: Record<string, string> = {}
    res.headers.forEach((val, key) => {
      headers[key] = val
    })

    return NextResponse.json({
      url: parsed.toString(),
      status: res.status,
      statusText: res.statusText,
      latencyMs: latency,
      headers,
      location: res.headers.get('location') || null,
      contentType: res.headers.get('content-type') || null,
      contentLength: res.headers.get('content-length') || null
    })
  } catch (err: any) {
    return NextResponse.json({
      error: err.name === 'AbortError' ? 'Connection timed out' : err.message || 'HTTP request failed',
      latencyMs: Date.now() - startTime
    }, { status: 502 })
  }
}

