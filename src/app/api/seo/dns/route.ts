import { NextRequest, NextResponse } from 'next/server'

const PRIVATE_IP_REGEX = /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|::1)$/i

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const domain = searchParams.get('domain')?.trim().toLowerCase()
  const type = searchParams.get('type') || 'A'

  if (!domain) {
    return NextResponse.json({ error: 'Domain parameter is required' }, { status: 400 })
  }

  // SSRF guard
  if (PRIVATE_IP_REGEX.test(domain) || domain.includes('localhost') || domain.endsWith('.local') || domain.endsWith('.internal')) {
    return NextResponse.json({ error: 'Invalid or restricted domain target' }, { status: 403 })
  }

  try {
    // Query Cloudflare DNS over HTTPS API
    const response = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${encodeURIComponent(type)}`, {
      headers: {
        Accept: 'application/dns-json'
      },
      next: { revalidate: 60 }
    })

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch DNS records' }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'DNS lookup failed' }, { status: 500 })
  }
}

