import { NextResponse } from 'next/server'

// IndexNow protocol key
const INDEXNOW_KEY = '53c08f43ad44482c9e782b68383e18a0'
const HOST = 'www.ttech.bond'
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`

interface IndexNowPayload {
  urls?: string[]
  key?: string
}

export async function POST(request: Request) {
  try {
    const body: IndexNowPayload = await request.json().catch(() => ({}))
    
    // Default to core priority routes if none supplied
    const urlList = (body.urls && body.urls.length > 0)
      ? body.urls
      : [
          `https://${HOST}`,
          `https://${HOST}/tools`,
          `https://${HOST}/categories`,
          `https://${HOST}/blog`,
          `https://${HOST}/sitemap.xml`
        ]

    const payload = {
      host: HOST,
      key: body.key || INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: urlList.slice(0, 10000)
    }

    // Ping IndexNow main gateway (which notifies Bing, Yandex, Seznam, Naver simultaneously)
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok && response.status !== 202) {
      const errorText = await response.text()
      return NextResponse.json(
        { success: false, status: response.status, error: errorText },
        { status: response.status }
      )
    }

    return NextResponse.json({
      success: true,
      message: `Successfully submitted ${urlList.length} URLs to IndexNow (Bing/Yandex/Seznam).`,
      submittedUrlsCount: urlList.length,
      host: HOST,
      keyLocation: KEY_LOCATION
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to submit to IndexNow' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'IndexNow endpoint operational',
    host: HOST,
    keyLocation: KEY_LOCATION,
    usage: 'Send a POST request with JSON { urls: [...] } to notify search engines of new or updated pages.'
  })
}
