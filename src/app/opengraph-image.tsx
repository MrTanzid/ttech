import { ImageResponse } from 'next/og'
import { getTotalToolCount } from '@/lib/tools/registry'

export const runtime = 'edge'

export const alt = 'TTech - Free Online Tools for Everyday Tasks'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  const totalTools = getTotalToolCount()
  return new ImageResponse(
    (
      <div
        style={{
          background: '#09090b',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '80px',
          fontFamily: 'sans-serif',
          color: '#fafafa',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 8.5C5 7.67157 5.67157 7 6.5 7H25.5C26.3284 7 27 7.67157 27 8.5V11C27 11.5523 26.5523 12 26 12H6C5.44772 12 5 11.5523 5 11V8.5Z"
                fill="#09090b"
              />
              <path
                d="M13.5 13.5C13.5 12.9477 13.9477 12.5 14.5 12.5H17.5C18.0523 12.5 18.5 12.9477 18.5 13.5V23.5C18.5 24.3284 17.8284 25 17 25H15C14.1716 25 13.5 24.3284 13.5 23.5V13.5Z"
                fill="#09090b"
              />
              <rect
                x="20.5"
                y="14"
                width="3"
                height="3"
                rx="1"
                fill="#09090b"
                opacity="0.45"
              />
            </svg>
          </div>
          <span style={{ fontSize: '38px', fontWeight: 700, letterSpacing: '-0.03em', fontFamily: 'monospace' }}>
            TTech
          </span>
          <span
            style={{
              marginLeft: '16px',
              padding: '6px 16px',
              borderRadius: '9999px',
              border: '1px solid #27272a',
              background: '#18181b',
              color: '#a1a1aa',
              fontSize: '18px',
              fontFamily: 'monospace',
            }}
          >
            {totalTools} Free Online Tools
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '900px' }}>
          <h1
            style={{
              fontSize: '60px',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              margin: 0,
              color: '#ffffff',
            }}
          >
            Everyday Tools. One Simple Website.
          </h1>
          <p
            style={{
              fontSize: '24px',
              color: '#a1a1aa',
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Calculators, converters, PDF tools, text cleaners, image editors, and developer utilities. Fast, private, and 100% free.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid #27272a',
            paddingTop: '32px',
            color: '#71717a',
            fontSize: '18px',
            fontFamily: 'monospace',
          }}
        >
          <span>https://www.ttech.bond</span>
          <span>Client-Side Privacy • No Account Required</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}

