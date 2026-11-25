import { NextRequest, NextResponse } from 'next/server'
import tls from 'tls'

const PRIVATE_TARGET_REGEX = /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|0\.0\.0\.0|::1)$/i

function cleanHostname(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//i, '')
    .split('/')[0]
    .split('?')[0]
    .split('#')[0]
    .split(':')[0]
    .replace(/\.$/, '')
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const rawDomain = searchParams.get('domain') || searchParams.get('url')

  if (!rawDomain) {
    return NextResponse.json({ error: 'Domain parameter is required' }, { status: 400 })
  }

  const domain = cleanHostname(rawDomain)
  if (!domain || !domain.includes('.') || domain.length > 253) {
    return NextResponse.json({ error: 'Please enter a valid domain name (e.g., example.com)' }, { status: 400 })
  }

  if (
    PRIVATE_TARGET_REGEX.test(domain) ||
    domain.includes('localhost') ||
    domain.endsWith('.local') ||
    domain.endsWith('.internal') ||
    domain.endsWith('.lan')
  ) {
    return NextResponse.json({ error: 'Restricted or internal hostnames are disallowed' }, { status: 403 })
  }

  try {
    const certData = await new Promise<{
      domain: string
      valid: boolean
      authorized: boolean
      authorizationError: string | null
      protocol: string | null
      issuer: string
      subject: string
      validFrom: string
      validTo: string
      daysRemaining: number
      sanCount: number
      serialNumber: string
    }>((resolve, reject) => {
      const socket = tls.connect(
        {
          host: domain,
          port: 443,
          servername: domain,
          rejectUnauthorized: false,
          timeout: 5000,
        },
        () => {
          try {
            const cert = socket.getPeerCertificate(false)
            if (!cert || !cert.valid_to) {
              socket.destroy()
              reject(new Error('No TLS certificate presented by server'))
              return
            }

            const validToDate = new Date(cert.valid_to)
            const validFromDate = new Date(cert.valid_from)
            const daysRemaining = Math.floor((validToDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
            const sanList = cert.subjectaltname ? cert.subjectaltname.split(',').length : 0

            const toStr = (v: string | string[] | undefined): string =>
              Array.isArray(v) ? (v[0] || '') : (v || '')

            const issuerOrg =
              toStr(cert.issuer?.O) ||
              toStr(cert.issuer?.CN) ||
              'Unknown Certificate Authority'
            const issuerCnRaw = toStr(cert.issuer?.CN)
            const issuerCn = issuerCnRaw && issuerCnRaw !== issuerOrg ? ` (${issuerCnRaw})` : ''

            const result = {
              domain,
              valid: socket.authorized && daysRemaining > 0,
              authorized: socket.authorized,
              authorizationError: socket.authorizationError ? String(socket.authorizationError) : null,
              protocol: socket.getProtocol() || null,
              issuer: `${issuerOrg}${issuerCn}`,
              subject: toStr(cert.subject?.CN) || domain,
              validFrom: isNaN(validFromDate.getTime()) ? cert.valid_from : validFromDate.toISOString().split('T')[0],
              validTo: isNaN(validToDate.getTime()) ? cert.valid_to : validToDate.toISOString().split('T')[0],
              daysRemaining,
              sanCount: sanList,
              serialNumber: cert.serialNumber || '',
            }
            socket.end()
            resolve(result)
          } catch (err) {
            socket.destroy()
            reject(err)
          }
        }
      )

      socket.on('timeout', () => {
        socket.destroy()
        reject(new Error('TLS handshake timed out'))
      })

      socket.on('error', (err) => {
        socket.destroy()
        reject(err)
      })
    })

    return NextResponse.json(certData)
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Unable to inspect TLS certificate for this domain' },
      { status: 502 }
    )
  }
}
