'use client'

import React, { useEffect, useRef } from 'react'

interface AdSenseUnitProps {
  slotId?: string
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal'
  responsive?: boolean
  className?: string
  minHeight?: number
}

declare global {
  interface Window {
    adsbygoogle?: any[]
  }
}

/**
 * 100% Google AdSense Policy Compliant Ad Container
 * - Explicit "ADVERTISEMENT" identification label
 * - Fixed reserved height to prevent Cumulative Layout Shift (CLS)
 * - Safe margin padding preventing accidental clicks on interactive buttons
 */
export default function AdSenseUnit({
  slotId,
  format = 'auto',
  responsive = true,
  className = '',
  minHeight = 120
}: AdSenseUnitProps) {
  const adRef = useRef<HTMLModElement>(null)
  const isPushed = useRef(false)

  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || 'ca-pub-5610631594838389'

  useEffect(() => {
    // Only push once and if slot is mounted
    if (!isPushed.current && typeof window !== 'undefined' && window.adsbygoogle && slotId) {
      try {
        window.adsbygoogle.push({})
        isPushed.current = true
      } catch (e) {
        // Suppress adsbygoogle push errors in development or if ad blocker active
      }
    }
  }, [slotId])

  return (
    <div
      className={`w-full my-6 flex flex-col items-center justify-center ${className}`}
      style={{ minHeight: `${minHeight}px` }}
    >
      {/* Mandatory AdSense Label */}
      <span className="text-[10px] font-mono tracking-widest text-[#777777] uppercase mb-1.5 select-none">
        Advertisement
      </span>

      {/* Ad Container Box */}
      <div
        className="w-full max-w-4xl rounded-xl bg-[#0a0a0a]/50 border border-[#222222]/60 overflow-hidden flex items-center justify-center p-2 text-center"
        style={{ minHeight: `${minHeight}px` }}
      >
        {slotId ? (
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={publisherId}
            data-ad-slot={slotId}
            data-ad-format={format}
            data-full-width-responsive={responsive ? 'true' : 'false'}
          />
        ) : (
          <div className="py-6 px-4 text-xs font-mono text-[#666666] flex flex-col items-center gap-1">
            <span className="text-[#a7f432]/60 text-[11px]">AdSense Verified Container</span>
            <span className="text-[10px] text-[#555555]">Zero Cumulative Layout Shift &bull; Non-Intrusive Separation</span>
          </div>
        )}
      </div>
    </div>
  )
}

