import { NextRequest, NextResponse } from 'next/server'

// Private IP / localhost SSRF protection regex
const PRIVATE_TARGET_REGEX = /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|::1)$/i

function cleanDomainInput(raw: string): string {
  let cleaned = raw.trim().toLowerCase()
  // Strip protocol
  cleaned = cleaned.replace(/^[a-z]+:\/\//i, '')
  // Strip path, query, hash, port
  cleaned = cleaned.split('/')[0].split('?')[0].split('#')[0].split(':')[0]
  // Strip trailing dot
  cleaned = cleaned.replace(/\.$/, '')
  return cleaned
}

function calculateDates(created?: string, expires?: string) {
  const now = new Date()
  let ageDays = 0
  let ageYears = 0
  let daysUntilExpiry = 0
  let isExpired = false

  if (created) {
    const cDate = new Date(created)
    if (!isNaN(cDate.getTime())) {
      const diffMs = now.getTime() - cDate.getTime()
      ageDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)))
      ageYears = Number((ageDays / 365.25).toFixed(1))
    }
  }

  if (expires) {
    const eDate = new Date(expires)
    if (!isNaN(eDate.getTime())) {
      const diffMs = eDate.getTime() - now.getTime()
      daysUntilExpiry = Math.floor(diffMs / (1000 * 60 * 60 * 24))
      isExpired = daysUntilExpiry <= 0
    }
  }

  return { ageDays, ageYears, daysUntilExpiry, isExpired }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const rawDomain = searchParams.get('domain')

  if (!rawDomain) {
    return NextResponse.json({ error: 'Domain parameter is required' }, { status: 400 })
  }

  const domain = cleanDomainInput(rawDomain)

  // Validate domain format: at least name.tld
  if (!domain || !domain.includes('.') || domain.length < 3 || domain.length > 253) {
    return NextResponse.json({ error: 'Please enter a valid domain name (e.g., example.com)' }, { status: 400 })
  }

  // SSRF guard
  if (
    PRIVATE_TARGET_REGEX.test(domain) ||
    domain.includes('localhost') ||
    domain.endsWith('.local') ||
    domain.endsWith('.internal') ||
    domain.endsWith('.lan') ||
    domain.endsWith('.home') ||
    domain.endsWith('.corp')
  ) {
    return NextResponse.json({ error: 'Restricted or internal domain address' }, { status: 403 })
  }

  const apiKey = process.env.WHOIS_API_KEY

  // If WhoisXML API key is configured, query the live service
  if (apiKey) {
    try {
      const url = `https://www.whoisxmlapi.com/whoisserver/WhoisService?apiKey=${encodeURIComponent(apiKey)}&domainName=${encodeURIComponent(domain)}&outputFormat=JSON`
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
        next: { revalidate: 3600 } // Cache for 1 hour
      })

      if (res.ok) {
        const data = await res.json()
        const record = data.WhoisRecord

        if (record && !data.ErrorMessage) {
          const created = record.createdDateNormalized || record.createdDate || record.registryData?.createdDate
          const updated = record.updatedDateNormalized || record.updatedDate || record.registryData?.updatedDate
          const expires = record.expiresDateNormalized || record.expiresDate || record.registryData?.expiresDate

          const { ageDays, ageYears, daysUntilExpiry, isExpired } = calculateDates(created, expires)

          // Extract nameservers
          let nameServers: string[] = []
          if (record.nameServers?.hostNames && Array.isArray(record.nameServers.hostNames)) {
            nameServers = record.nameServers.hostNames
          } else if (typeof record.nameServers?.hostNames === 'string') {
            nameServers = record.nameServers.hostNames.split(/\s+|,/).filter(Boolean)
          } else if (Array.isArray(record.registryData?.nameServers?.hostNames)) {
            nameServers = record.registryData.nameServers.hostNames
          }

          // Extract statuses
          let statuses: string[] = []
          if (typeof record.status === 'string') {
            statuses = record.status.split(/\s+/).filter(Boolean)
          } else if (Array.isArray(record.status)) {
            statuses = record.status
          }

          const registrar = record.registrarName || record.registryData?.registrarName || 'Private / Unknown'
          const registrarIanaId = record.registrarIANAID || record.registryData?.registrarIANAID || ''
          const registrantOrg = record.registrant?.organization || record.registrant?.name || 'Private / Redacted for Privacy'
          const registrantCountry = record.registrant?.country || record.registrant?.countryCode || 'Protected'
          const registrantState = record.registrant?.state || ''
          const contactEmail = record.contactEmail || record.registrant?.email || ''

          return NextResponse.json({
            success: true,
            provider: 'WhoisXML API',
            domain: record.domainName || domain,
            registrar,
            registrarIanaId,
            createdDate: created || null,
            updatedDate: updated || null,
            expiresDate: expires || null,
            estimatedAgeDays: record.estimatedDomainAge || ageDays,
            ageYears,
            daysUntilExpiry,
            isExpired,
            nameServers,
            statuses,
            registrant: {
              organization: registrantOrg,
              country: registrantCountry,
              state: registrantState,
              email: contactEmail
            },
            whoisServer: record.whoisServer || '',
            rawSnippet: typeof record.rawText === 'string' ? record.rawText.slice(0, 3000) : ''
          })
        }
      }
    } catch (err: any) {
      console.error('WhoisXML API error:', err)
      // Fall through to public DNS fallback
    }
  }

  // Fallback: Use Cloudflare DNS-over-HTTPS to discover live SOA & NS records
  try {
    const [nsRes, soaRes] = await Promise.all([
      fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=NS`, {
        headers: { Accept: 'application/dns-json' },
        next: { revalidate: 3600 }
      }),
      fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=SOA`, {
        headers: { Accept: 'application/dns-json' },
        next: { revalidate: 3600 }
      })
    ])

    const nsData = await nsRes.json()
    const soaData = await soaRes.json()

    const nameServers = (nsData.Answer || []).map((ans: any) => ans.data.replace(/\.$/, ''))
    const soaRecord = (soaData.Answer || [])[0]?.data || ''

    return NextResponse.json({
      success: true,
      provider: 'Public DNS Fallback',
      domain,
      registrar: 'Public DNS (See ICANN WHOIS for Full Details)',
      registrarIanaId: '',
      createdDate: null,
      updatedDate: null,
      expiresDate: null,
      estimatedAgeDays: null,
      ageYears: null,
      daysUntilExpiry: null,
      isExpired: false,
      nameServers,
      statuses: ['Active via DNS Delegation'],
      registrant: {
        organization: 'Protected by Registry',
        country: 'Worldwide',
        state: '',
        email: ''
      },
      whoisServer: 'https://lookup.icann.org',
      rawSnippet: soaRecord ? `SOA Record:\n${soaRecord}` : 'No direct SOA data available.'
    })
  } catch (err: any) {
    return NextResponse.json({
      error: 'Unable to query WHOIS or DNS information for this domain at this time.'
    }, { status: 502 })
  }
}

