import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 180,
  height: 180,
}
export const contentType = 'image/png'

export default function AppleIcon() {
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
          borderRadius: '40px',
          color: '#ffffff',
          border: '4px solid #27272a',
        }}
      >
        <svg
          width="112"
          height="112"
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
            fill="#ffffff"
            opacity="0.5"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}

