import React from 'react'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  showBadge?: boolean
  className?: string
}

export function Logo({
  size = 'md',
  showText = true,
  showBadge = true,
  className = ''
}: LogoProps) {
  // Dimensions map
  const markSize = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-14 h-14'
  }[size]

  const textClass = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl'
  }[size]

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Engineered High-Precision Geometric 'T' Mark */}
      <div
        className={`${markSize} relative rounded-xl bg-pine dark:bg-pine text-mist dark:text-lime border border-border dark:border-jade/30 flex items-center justify-center shadow-xs shrink-0 overflow-hidden group-hover:scale-105 group-hover:border-lime/50 dark:group-hover:shadow-[0_0_15px_rgba(167,244,50,0.25)] transition-all`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[68%] h-[68%]"
          aria-hidden="true"
        >
          {/* Top horizontal crossbar with precision chamfer */}
          <path
            d="M5 8.5C5 7.67157 5.67157 7 6.5 7H25.5C26.3284 7 27 7.67157 27 8.5V11C27 11.5523 26.5523 12 26 12H6C5.44772 12 5 11.5523 5 11V8.5Z"
            fill="currentColor"
          />
          {/* Vertical stem with engineered geometric alignment */}
          <path
            d="M13.5 13.5C13.5 12.9477 13.9477 12.5 14.5 12.5H17.5C18.0523 12.5 18.5 12.9477 18.5 13.5V23.5C18.5 24.3284 17.8284 25 17 25H15C14.1716 25 13.5 24.3284 13.5 23.5V13.5Z"
            fill="currentColor"
          />
          {/* Modern accent precision dot */}
          <rect
            x="20.5"
            y="14"
            width="3"
            height="3"
            rx="1"
            className="text-lime fill-lime"
            fill="#A7F432"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`${textClass} font-bold font-mono tracking-tight text-foreground`}>
              TTech
            </span>
          </div>
          {showBadge && (
            <span className="text-[10px] tracking-wider uppercase font-mono font-medium text-muted-foreground hidden sm:inline mt-0.5">
              Online Tools
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default Logo

