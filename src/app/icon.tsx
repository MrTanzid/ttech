import { ImageResponse } from 'next/og'

export const runtime = 'edge'

// Google requires favicons to be a multiple of 48px square (e.g. 48x48, 96x96, 144x144, 192x192)
export const size = {
  width: 48,
  height: 48,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#09090b',
          borderRadius: '12px',
          color: '#ffffff',
          border: '1.5px solid #27272a',
        }}
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 8C5 7.44772 5.44772 7 6 7H26C26.5523 7 27 7.44772 27 8V11C27 11.5523 26.5523 12 26 12H6C5.44772 12 5 11.5523 5 11V8Z"
            fill="#ffffff"
          />
          <path
            d="M13.5 13C13.5 12.4477 13.9477 12 14.5 12H17.5C18.0523 12 18.5 12.4477 18.5 13V24C18.5 24.5523 18.0523 25 17.5 25H14.5C13.9477 25 13.5 24.5523 13.5 24V13Z"
            fill="#ffffff"
          />
          <rect
            x="20.5"
            y="14"
            width="3"
            height="3"
            rx="1"
            fill="#a7f432"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}
