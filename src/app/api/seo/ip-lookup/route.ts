import { NextRequest, NextResponse } from 'next/server'

const PRIVATE_IP_REGEX = /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|::1)$/i

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const ip = searchParams.get('ip')?.trim() || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '8.8.8.8'

  if (PRIVATE_IP_REGEX.test(ip)) {
    return NextResponse.json({
      ip,
      isPrivate: true,
      message: 'Private or local loopback address'
    })
  }

  try {
    const res = await fetch(`https://ipapi.co/${encodeURIComponent(ip)}/json/`, {
      headers: { 'User-Agent': 'TTech-Lookup/1.0' },
      next: { revalidate: 3600 }
    })

    if (!res.ok) {
      // Fallback
      return NextResponse.json({
        ip,
        status: 'lookup_failed',
        message: 'Could not fetch geolocation for this IP'
      })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ ip, error: err.message || 'Lookup failed' }, { status: 500 })
  }
}

