'use client'

import React, { useState } from 'react'
import { ArrowRightLeft, Copy, Check } from 'lucide-react'

interface ConversionInteractiveWidgetProps {
  slug: string
  fromUnit: string
  toUnit: string
  initialFromValue: number | string
}

function parseHexToRgb(hex: string): string {
  const clean = hex.trim().replace(/^#/, '')
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return 'Invalid HEX (use #RRGGBB)'
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  return `rgb(${r}, ${g}, ${b})`
}

function computeConversion(slug: string, fromUnit: string, toUnit: string, rawVal: string, pctBase: number): string {
  if (fromUnit === 'HEX' && toUnit === 'RGB') {
    return parseHexToRgb(rawVal)
  }

  const num = parseFloat(rawVal)
  if (isNaN(num)) return '—'

  if (slug.includes('percent-of')) {
    return `${((num / 100) * pctBase).toLocaleString('en-US', { maximumFractionDigits: 4 })}`
  }

  if (fromUnit === 'ft/in' && toUnit === 'cm') {
    return `${(num * 30.48 + pctBase * 2.54).toFixed(2)} cm`
  }

  const f = fromUnit.toLowerCase()
  const t = toUnit.toLowerCase()

  if (f === 'kg' && t === 'lbs') return `${(num * 2.20462262).toFixed(4)} lbs`
  if (f === 'lbs' && t === 'kg') return `${(num / 2.20462262).toFixed(4)} kg`
  if ((f === '°c' || f === 'c') && (t === '°f' || t === 'f')) return `${((num * 9) / 5 + 32).toFixed(2)} °F`
  if ((f === '°f' || f === 'f') && (t === '°c' || t === 'c')) return `${(((num - 32) * 5) / 9).toFixed(2)} °C`
  if (f === 'ft' && t === 'cm') return `${(num * 30.48).toFixed(2)} cm`
  if (f === 'km' && t === 'miles') return `${(num * 0.62137119).toFixed(4)} miles`
  if (f === 'miles' && t === 'km') return `${(num * 1.609344).toFixed(4)} km`
  if (f === 'gal' && t === 'l') return `${(num * 3.785411784).toFixed(4)} L`
  if (f === 'cup' && t === 'tbsp') return `${(num * 16).toFixed(2)} tbsp`
  if (f === 'g' && t === 'oz') return `${(num * 0.03527396).toFixed(4)} oz`
  if (f === 'mph' && t === 'km/h') return `${(num * 1.609344).toFixed(2)} km/h`
  if (f === 'km/h' && t === 'mph') return `${(num * 0.62137119).toFixed(2)} mph`
  if (f === 'gb' && t === 'mb') return `${(num * 1000).toLocaleString('en-US')} MB (SI) / ${(num * 1024).toLocaleString('en-US')} MiB`

  return '—'
}

export function ConversionInteractiveWidget({
  slug,
  fromUnit,
  toUnit,
  initialFromValue
}: ConversionInteractiveWidgetProps) {
  const isPct = slug.includes('percent-of')
  const isFtIn = fromUnit === 'ft/in'
  const defaultVal = isFtIn ? '5' : isPct ? slug.split('-')[0] || '20' : String(initialFromValue)
  const defaultSecond = isFtIn ? 8 : isPct ? Number(slug.split('-').pop()) || 100 : 0

  const [inputVal, setInputVal] = useState(defaultVal)
  const [secondaryVal, setSecondaryVal] = useState(defaultSecond)
  const [copied, setCopied] = useState(false)

  const output = computeConversion(slug, fromUnit, toUnit, inputVal, secondaryVal)

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#0a0a0a] border border-border/80 space-y-4 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
          <ArrowRightLeft className="w-3.5 h-3.5 text-lime" />
          <span>Interactive {fromUnit} to {toUnit} Calculator</span>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">Instant In-Browser</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className={isPct || isFtIn ? 'sm:col-span-3' : 'sm:col-span-5'}>
          <label className="block text-[11px] font-mono text-muted-foreground mb-1">
            {isPct ? 'Percentage (%)' : isFtIn ? 'Feet (ft)' : `Value (${fromUnit})`}
          </label>
          <input
            type={fromUnit === 'HEX' ? 'text' : 'number'}
            step="any"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-xl px-3.5 py-2.5 text-sm font-mono text-foreground focus:outline-none focus:border-lime"
          />
        </div>

        {(isPct || isFtIn) && (
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-mono text-muted-foreground mb-1">
              {isPct ? 'Base Number' : 'Inches (in)'}
            </label>
            <input
              type="number"
              step="any"
              value={secondaryVal}
              onChange={(e) => setSecondaryVal(Number(e.target.value))}
              className="w-full bg-surface-2 border border-border rounded-xl px-3.5 py-2.5 text-sm font-mono text-foreground focus:outline-none focus:border-lime"
            />
          </div>
        )}

        <div className={isPct || isFtIn ? 'sm:col-span-6' : 'sm:col-span-7'}>
          <label className="block text-[11px] font-mono text-muted-foreground mb-1">
            Converted Result ({toUnit})
          </label>
          <div className="flex items-center justify-between gap-2 bg-[#0f1f16]/40 border border-[#a7f432]/30 rounded-xl px-3.5 py-2.5">
            <span className="font-mono font-bold text-sm sm:text-base text-lime truncate">{output}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="text-xs font-mono text-muted-foreground hover:text-foreground inline-flex items-center gap-1 shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-lime" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
