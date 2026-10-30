'use client'
/* eslint-disable react-hooks/exhaustive-deps */

import React, { useState, useEffect, useRef } from 'react'
import QRCode from 'qrcode'
import JsBarcode from 'jsbarcode'
import {
  Copy, Check, Download, RefreshCw, Sparkles, Shield, Wifi, Globe, Mail, User,
  Sliders, Eye, Shuffle, FileSpreadsheet, Lock
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

export function GeneratorEngine({ tool }: { tool: ToolItem }) {
  const [copied, setCopied] = useState(false)
  const [subType] = useState<string>(tool.subType || tool.slug)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Render appropriate sub-tool
  return (
    <div className="space-y-6">
      {/* QR Code Generators */}
      {subType === 'wifi-qr' && <WifiQrTool onCopy={copyToClipboard} copied={copied} />}
      {subType === 'url-qr' && <UrlQrTool onCopy={copyToClipboard} copied={copied} />}
      {subType === 'email-qr' && <EmailQrTool onCopy={copyToClipboard} copied={copied} />}
      {subType === 'vcard-qr' && <VCardQrTool onCopy={copyToClipboard} copied={copied} />}

      {/* Barcode Generators */}
      {(subType === 'barcode-gen' || subType === 'ean13-gen' || subType === 'upca-gen') && (
        <BarcodeTool defaultFormat={subType === 'ean13-gen' ? 'EAN13' : subType === 'upca-gen' ? 'UPC' : 'CODE128'} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* CSS Visual Generators */}
      {subType === 'shadow-gen' && <ShadowGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'border-radius-gen' && <BorderRadiusGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'gradient-gen' && <GradientGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'random-color' && <ColorPaletteGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'hex-color-gen' && <HexColorGenerator onCopy={copyToClipboard} copied={copied} />}

      {/* Name / Username / Brand Generators */}
      {subType === 'username-gen' && <UsernameGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'business-name' && <BusinessNameGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'domain-gen' && <DomainGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'team-name' && <TeamNameGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'name-gen' && <RandomNameGenerator onCopy={copyToClipboard} copied={copied} />}

      {/* Data / Mock Generators */}
      {subType === 'fake-data' && <FakeDataGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'test-email' && <TestEmailGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'placeholder-img' && <PlaceholderImageGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'placeholder-text' && <PlaceholderTextGenerator onCopy={copyToClipboard} copied={copied} />}

      {/* Number / Lottery / Date / Password Strength */}
      {subType === 'random-number' && <RandomNumberGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'random-date' && <RandomDateGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'lottery-gen' && <LotteryGenerator onCopy={copyToClipboard} copied={copied} />}
      {subType === 'password-strength' && <PasswordStrengthTool onCopy={copyToClipboard} copied={copied} />}
    </div>
  )
}

/* ---------------- Wi-Fi QR Code ---------------- */
function WifiQrTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [ssid, setSsid] = useState('MyHomeNetwork')
  const [password, setPassword] = useState('SecurePass123')
  const [encryption, setEncryption] = useState('WPA')
  const [hidden, setHidden] = useState(false)
  const [qrUrl, setQrUrl] = useState('')

  const wifiPayload = `WIFI:T:${encryption};S:${ssid};P:${password};H:${hidden ? 'true' : 'false'};;`

  useEffect(() => {
    QRCode.toDataURL(wifiPayload, { width: 320, margin: 2 }, (err, url) => {
      if (!err && url) setQrUrl(url)
    })
  }, [wifiPayload])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Network Name (SSID)</label>
          <input
            type="text"
            value={ssid}
            onChange={(e) => setSsid(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="e.g. MyWiFi_5G"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Wi-Fi Password"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Security Type</label>
            <select
              value={encryption}
              onChange={(e) => setEncryption(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="WPA">WPA / WPA2 / WPA3</option>
              <option value="WEP">WEP</option>
              <option value="nopass">None (Open Network)</option>
            </select>
          </div>
          <div className="flex items-center pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hidden}
                onChange={(e) => setHidden(e.target.checked)}
                className="rounded border-border text-primary focus:ring-primary"
              />
              <span className="text-sm">Hidden Network</span>
            </label>
          </div>
        </div>
        <div className="p-3 bg-surface-2 border border-border rounded-lg text-xs font-mono text-muted-foreground break-all">
          {wifiPayload}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-surface-2 border border-border rounded-xl">
        {qrUrl ? (
          <img src={qrUrl} alt="Wi-Fi QR Code" className="w-56 h-56 rounded-lg bg-white p-2 shadow-md" />
        ) : (
          <div className="w-56 h-56 bg-surface-3 rounded-lg flex items-center justify-center">Loading...</div>
        )}
        <div className="mt-4 flex gap-3">
          <a
            href={qrUrl}
            download={`${ssid || 'wifi'}-qr.png`}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Download className="w-4 h-4" /> Download PNG
          </a>
          <button
            onClick={() => onCopy(wifiPayload)}
            className="px-4 py-2 bg-surface-3 text-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:bg-surface-3/80"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy Raw String
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- URL QR Code ---------------- */
function UrlQrTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [url, setUrl] = useState('https://example.com')
  const [fgColor, setFgColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [qrUrl, setQrUrl] = useState('')

  useEffect(() => {
    if (!url.trim()) return
    QRCode.toDataURL(url, { width: 320, margin: 2, color: { dark: fgColor, light: bgColor } }, (err, res) => {
      if (!err && res) setQrUrl(res)
    })
  }, [url, fgColor, bgColor])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Target URL</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="https://yourwebsite.com"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">QR Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-10 h-10 rounded border border-border cursor-pointer bg-transparent"
              />
              <span className="font-mono text-sm">{fgColor}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Background Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-10 h-10 rounded border border-border cursor-pointer bg-transparent"
              />
              <span className="font-mono text-sm">{bgColor}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-surface-2 border border-border rounded-xl">
        {qrUrl ? (
          <img src={qrUrl} alt="URL QR Code" className="w-56 h-56 rounded-lg p-2 shadow-md" style={{ backgroundColor: bgColor }} />
        ) : (
          <div className="w-56 h-56 bg-surface-3 rounded-lg flex items-center justify-center">Enter URL to generate</div>
        )}
        <div className="mt-4 flex gap-3">
          <a
            href={qrUrl}
            download="qrcode.png"
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Download className="w-4 h-4" /> Download QR
          </a>
          <button
            onClick={() => onCopy(url)}
            className="px-4 py-2 bg-surface-3 text-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:bg-surface-3/80"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy URL
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Email QR Code ---------------- */
function EmailQrTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [recipient, setRecipient] = useState('support@example.com')
  const [subject, setSubject] = useState('Product Feedback')
  const [body, setBody] = useState('Hello team, I would like to share feedback regarding...')
  const [qrUrl, setQrUrl] = useState('')

  const mailtoUri = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  useEffect(() => {
    QRCode.toDataURL(mailtoUri, { width: 320, margin: 2 }, (err, res) => {
      if (!err && res) setQrUrl(res)
    })
  }, [mailtoUri])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Recipient Email Address</label>
          <input
            type="email"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="recipient@domain.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Email Subject"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Draft Message Body</label>
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            placeholder="Default body draft..."
          />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-surface-2 border border-border rounded-xl">
        {qrUrl ? (
          <img src={qrUrl} alt="Email QR Code" className="w-56 h-56 rounded-lg bg-white p-2 shadow-md" />
        ) : (
          <div className="w-56 h-56 bg-surface-3 rounded-lg flex items-center justify-center">Loading...</div>
        )}
        <div className="mt-4 flex gap-3">
          <a
            href={qrUrl}
            download="email-qr.png"
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Download className="w-4 h-4" /> Download QR
          </a>
          <button
            onClick={() => onCopy(mailtoUri)}
            className="px-4 py-2 bg-surface-3 text-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:bg-surface-3/80"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy Mailto URI
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- vCard QR Code ---------------- */
function VCardQrTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [firstName, setFirstName] = useState('Alex')
  const [lastName, setLastName] = useState('Morgan')
  const [org, setOrg] = useState('Tech Solutions LLC')
  const [title, setTitle] = useState('Senior Architect')
  const [phone, setPhone] = useState('+1 (555) 345-6789')
  const [email, setEmail] = useState('alex.morgan@example.com')
  const [website, setWebsite] = useState('https://example.com')
  const [qrUrl, setQrUrl] = useState('')

  const vCardData = `BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};;;
FN:${firstName} ${lastName}
ORG:${org}
TITLE:${title}
TEL;TYPE=CELL:${phone}
EMAIL:${email}
URL:${website}
END:VCARD`

  useEffect(() => {
    QRCode.toDataURL(vCardData, { width: 320, margin: 2 }, (err, res) => {
      if (!err && res) setQrUrl(res)
    })
  }, [vCardData])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1">First Name</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Last Name</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1">Organization / Company</label>
            <input
              type="text"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Website URL</label>
          <input
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-surface-2 border border-border rounded-xl">
        {qrUrl ? (
          <img src={qrUrl} alt="vCard QR Code" className="w-56 h-56 rounded-lg bg-white p-2 shadow-md" />
        ) : (
          <div className="w-56 h-56 bg-surface-3 rounded-lg flex items-center justify-center">Loading...</div>
        )}
        <div className="mt-4 flex gap-3">
          <a
            href={qrUrl}
            download={`${firstName}-${lastName}-contact.png`}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Download className="w-4 h-4" /> Download vCard QR
          </a>
          <button
            onClick={() => onCopy(vCardData)}
            className="px-4 py-2 bg-surface-3 text-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:bg-surface-3/80"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy VCF Text
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Barcode Tool (Code 128, EAN-13, UPC) ---------------- */
function BarcodeTool({ defaultFormat, onCopy, copied }: { defaultFormat: string; onCopy: (t: string) => void; copied: boolean }) {
  const [format, setFormat] = useState(defaultFormat)
  const [code, setCode] = useState(defaultFormat === 'EAN13' ? '400638133393' : defaultFormat === 'UPC' ? '01234567890' : 'ITEM-89042-US')
  const [error, setError] = useState('')
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current || !code.trim()) return
    setError('')
    try {
      JsBarcode(svgRef.current, code, {
        format: format as any,
        lineColor: '#000',
        background: '#fff',
        width: 2,
        height: 80,
        displayValue: true,
        valid: (valid) => {
          if (!valid) setError(`Invalid input for ${format} format. Check digit/length.`)
        }
      })
    } catch (e: any) {
      setError(e.message || 'Error generating barcode')
    }
  }, [code, format])

  const downloadBarcode = () => {
    if (!svgRef.current) return
    const serializer = new XMLSerializer()
    const svgStr = serializer.serializeToString(svgRef.current)
    const blob = new Blob([svgStr], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `barcode-${code}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Barcode Format</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="CODE128">Code 128 (General alphanumeric inventory)</option>
            <option value="EAN13">EAN-13 (12 or 13 digits European/Global retail)</option>
            <option value="UPC">UPC-A (11 or 12 digits North American retail)</option>
            <option value="CODE39">Code 39 (Alphanumeric industrial)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Barcode Data / Value</label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder={format === 'EAN13' ? '12 or 13 digits' : format === 'UPC' ? '11 or 12 digits' : 'Alphanumeric ID'}
          />
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm">
          {error}
        </div>
      )}

      <div className="p-8 bg-surface-2 border border-border rounded-xl flex flex-col items-center justify-center">
        <div className="p-4 bg-white rounded-lg shadow">
          <svg ref={svgRef}></svg>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            onClick={downloadBarcode}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Download className="w-4 h-4" /> Download SVG
          </button>
          <button
            onClick={() => onCopy(code)}
            className="px-4 py-2 bg-surface-3 text-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:bg-surface-3/80"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy Code
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- CSS Box Shadow Generator ---------------- */
function ShadowGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [x, setX] = useState(0)
  const [y, setY] = useState(10)
  const [blur, setBlur] = useState(25)
  const [spread, setSpread] = useState(-5)
  const [color, setColor] = useState('#000000')
  const [opacity, setOpacity] = useState(0.2)
  const [inset, setInset] = useState(false)

  // Convert hex + opacity to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    let r = parseInt(hex.slice(1, 3), 16) || 0
    let g = parseInt(hex.slice(3, 5), 16) || 0
    let b = parseInt(hex.slice(5, 7), 16) || 0
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }

  const shadowCss = `${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${hexToRgba(color, opacity)}`
  const fullRule = `box-shadow: ${shadowCss};`

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span>Horizontal Offset (X)</span>
            <span>{x}px</span>
          </div>
          <input type="range" min={-50} max={50} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span>Vertical Offset (Y)</span>
            <span>{y}px</span>
          </div>
          <input type="range" min={-50} max={50} value={y} onChange={(e) => setY(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span>Blur Radius</span>
            <span>{blur}px</span>
          </div>
          <input type="range" min={0} max={100} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span>Spread Radius</span>
            <span>{spread}px</span>
          </div>
          <input type="range" min={-30} max={50} value={spread} onChange={(e) => setSpread(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span>Opacity</span>
            <span>{Math.round(opacity * 100)}%</span>
          </div>
          <input type="range" min={0} max={1} step={0.01} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent" />
            <span className="text-sm font-medium">Shadow Color</span>
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="checkbox" checked={inset} onChange={(e) => setInset(e.target.checked)} className="rounded border-border text-primary focus:ring-primary" />
            <span>Inset Shadow</span>
          </label>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-8 bg-surface-2 border border-border rounded-xl">
        <div
          className="w-48 h-48 bg-surface-1 border border-border rounded-xl flex items-center justify-center font-medium text-foreground transition-all duration-150"
          style={{ boxShadow: shadowCss }}
        >
          Box Preview
        </div>

        <div className="mt-8 w-full">
          <div className="p-3 bg-surface-3 border border-border rounded-lg flex items-center justify-between font-mono text-xs">
            <span className="text-primary truncate">{fullRule}</span>
            <button onClick={() => onCopy(fullRule)} className="ml-2 p-1.5 hover:bg-surface-2 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- CSS Border Radius Generator ---------------- */
function BorderRadiusGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [tl, setTl] = useState(24)
  const [tr, setTr] = useState(24)
  const [br, setBr] = useState(24)
  const [bl, setBl] = useState(24)
  const [allLinked, setAllLinked] = useState(true)

  const handleAllChange = (val: number) => {
    setTl(val)
    setTr(val)
    setBr(val)
    setBl(val)
  }

  const radiusCss = `${tl}px ${tr}px ${br}px ${bl}px`
  const fullRule = `border-radius: ${radiusCss};`

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Link all corners</span>
          <input
            type="checkbox"
            checked={allLinked}
            onChange={(e) => setAllLinked(e.target.checked)}
            className="rounded border-border text-primary focus:ring-primary"
          />
        </div>

        {allLinked ? (
          <div>
            <div className="flex justify-between text-xs font-medium mb-1">
              <span>All Corners</span>
              <span>{tl}px</span>
            </div>
            <input type="range" min={0} max={150} value={tl} onChange={(e) => handleAllChange(Number(e.target.value))} className="w-full accent-primary" />
          </div>
        ) : (
          <>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span>Top Left</span>
                <span>{tl}px</span>
              </div>
              <input type="range" min={0} max={150} value={tl} onChange={(e) => setTl(Number(e.target.value))} className="w-full accent-primary" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span>Top Right</span>
                <span>{tr}px</span>
              </div>
              <input type="range" min={0} max={150} value={tr} onChange={(e) => setTr(Number(e.target.value))} className="w-full accent-primary" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span>Bottom Right</span>
                <span>{br}px</span>
              </div>
              <input type="range" min={0} max={150} value={br} onChange={(e) => setBr(Number(e.target.value))} className="w-full accent-primary" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span>Bottom Left</span>
                <span>{bl}px</span>
              </div>
              <input type="range" min={0} max={150} value={bl} onChange={(e) => setBl(Number(e.target.value))} className="w-full accent-primary" />
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col items-center justify-center p-8 bg-surface-2 border border-border rounded-xl">
        <div
          className="w-48 h-48 bg-primary/20 border-2 border-primary flex items-center justify-center font-medium text-foreground transition-all duration-150"
          style={{ borderRadius: radiusCss }}
        >
          Shape Preview
        </div>

        <div className="mt-8 w-full">
          <div className="p-3 bg-surface-3 border border-border rounded-lg flex items-center justify-between font-mono text-xs">
            <span className="text-primary truncate">{fullRule}</span>
            <button onClick={() => onCopy(fullRule)} className="ml-2 p-1.5 hover:bg-surface-2 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- CSS Gradient Generator ---------------- */
function GradientGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [color1, setColor1] = useState('#3b82f6')
  const [color2, setColor2] = useState('#8b5cf6')
  const [angle, setAngle] = useState(135)
  const [type, setType] = useState<'linear' | 'radial'>('linear')

  const gradientCss = type === 'linear'
    ? `linear-gradient(${angle}deg, ${color1}, ${color2})`
    : `radial-gradient(circle, ${color1}, ${color2})`

  const fullRule = `background: ${gradientCss};`

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">Color Stop 1</label>
            <div className="flex items-center gap-2">
              <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent" />
              <input type="text" value={color1} onChange={(e) => setColor1(e.target.value)} className="w-24 bg-surface-2 border border-border rounded px-2 py-1 text-xs font-mono" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Color Stop 2</label>
            <div className="flex items-center gap-2">
              <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent" />
              <input type="text" value={color2} onChange={(e) => setColor2(e.target.value)} className="w-24 bg-surface-2 border border-border rounded px-2 py-1 text-xs font-mono" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>
          </div>
          {type === 'linear' && (
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span>Angle</span>
                <span>{angle}°</span>
              </div>
              <input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-primary" />
            </div>
          )}
        </div>

        <div className="pt-2 flex flex-wrap gap-2">
          {[
            ['#ec4899', '#8b5cf6'],
            ['#06b6d4', '#3b82f6'],
            ['#f59e0b', '#ef4444'],
            ['#10b981', '#3b82f6'],
            ['#6366f1', '#a855f7']
          ].map(([c1, c2], i) => (
            <button
              key={i}
              onClick={() => { setColor1(c1); setColor2(c2) }}
              className="w-8 h-8 rounded-full border border-border shadow-sm hover:scale-110 transition-transform"
              style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-8 bg-surface-2 border border-border rounded-xl">
        <div
          className="w-full h-48 rounded-xl shadow-lg transition-all duration-200"
          style={{ background: gradientCss }}
        />

        <div className="mt-6 w-full">
          <div className="p-3 bg-surface-3 border border-border rounded-lg flex items-center justify-between font-mono text-xs">
            <span className="text-primary truncate">{fullRule}</span>
            <button onClick={() => onCopy(fullRule)} className="ml-2 p-1.5 hover:bg-surface-2 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Random Color Palette Generator ---------------- */
function ColorPaletteGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [colors, setColors] = useState<string[]>([])

  const generateRandomHex = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
  }

  const generatePalette = () => {
    setColors(Array.from({ length: 5 }, () => generateRandomHex()))
  }

  useEffect(() => {
    generatePalette()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium text-muted-foreground">5-Color Harmonious Palette</h3>
        <button
          onClick={generatePalette}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <Shuffle className="w-4 h-4" /> Generate New Palette
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {colors.map((c, i) => (
          <div key={i} className="flex flex-col rounded-xl overflow-hidden border border-border bg-surface-2 shadow-sm">
            <div className="h-32 w-full transition-colors" style={{ backgroundColor: c }} />
            <div className="p-3 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase">{c}</span>
              <button
                onClick={() => onCopy(c)}
                className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- HEX Color Generator with WCAG Contrast ---------------- */
function HexColorGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [color, setColor] = useState('#2563eb')

  const generate = () => {
    setColor('#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'))
  }

  // Calculate luminance for contrast
  const getLuminance = (hex: string) => {
    const rgb = [
      parseInt(hex.slice(1, 3), 16) / 255,
      parseInt(hex.slice(3, 5), 16) / 255,
      parseInt(hex.slice(5, 7), 16) / 255
    ].map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
  }

  const lum = getLuminance(color)
  const contrastOnWhite = (1 + 0.05) / (lum + 0.05)
  const contrastOnBlack = (lum + 0.05) / (0 + 0.05)

  return (
    <div className="space-y-6">
      <div className="flex gap-4 items-center">
        <button
          onClick={generate}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <Shuffle className="w-4 h-4" /> Random HEX
        </button>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-10 h-10 rounded border border-border cursor-pointer bg-transparent"
          />
          <span className="font-mono text-lg font-bold">{color}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="p-6 rounded-xl border border-border flex flex-col justify-between h-40"
          style={{ backgroundColor: color, color: '#ffffff' }}
        >
          <span className="font-semibold text-lg">White Text Preview</span>
          <div className="text-xs bg-black/40 px-2 py-1 rounded w-fit backdrop-blur-sm">
            Contrast Ratio: {contrastOnWhite.toFixed(2)}:1 {contrastOnWhite >= 4.5 ? '✓ Pass (AA)' : '✕ Fail'}
          </div>
        </div>

        <div
          className="p-6 rounded-xl border border-border flex flex-col justify-between h-40"
          style={{ backgroundColor: color, color: '#000000' }}
        >
          <span className="font-semibold text-lg">Black Text Preview</span>
          <div className="text-xs bg-white/60 px-2 py-1 rounded w-fit backdrop-blur-sm">
            Contrast Ratio: {contrastOnBlack.toFixed(2)}:1 {contrastOnBlack >= 4.5 ? '✓ Pass (AA)' : '✕ Fail'}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Username Generator ---------------- */
function UsernameGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [keyword, setKeyword] = useState('ninja')
  const [theme, setTheme] = useState('gaming')
  const [results, setResults] = useState<string[]>([])

  const generate = () => {
    const k = keyword.trim().toLowerCase() || 'hero'
    const prefixes = theme === 'gaming' ? ['Pro', 'Shadow', 'Apex', 'Cyber', 'Ghost', 'Vortex'] :
      theme === 'tech' ? ['Dev', 'Code', 'Byte', 'Pixel', 'Bit', 'Stack'] :
      ['The', 'Daily', 'Aesthetic', 'Urban', 'Pure', 'Vibe']
    const suffixes = theme === 'gaming' ? ['X', 'Playz', 'FPS', 'GG', 'Strike', 'Zone'] :
      theme === 'tech' ? ['HQ', 'Lab', 'IO', 'Dev', 'Craft', 'App'] :
      ['Life', 'Space', 'Mood', 'Wave', 'Club', 'World']

    const list: string[] = []
    prefixes.forEach(p => list.push(`${p}_${k}`))
    suffixes.forEach(s => list.push(`${k}${s}`))
    list.push(`${k}${Math.floor(Math.random() * 899 + 100)}`)
    list.push(`iam_${k}`)
    setResults(list)
  }

  useEffect(() => {
    generate()
  }, [theme])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Base Keyword</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="e.g. shadow, cloud, nova"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Style / Platform</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="gaming">Gaming & Twitch (Apex, GG, FPS)</option>
            <option value="tech">Developer & Tech (Dev, Stack, Byte)</option>
            <option value="social">Aesthetic & Social Media (Vibe, Life)</option>
          </select>
        </div>
      </div>

      <button
        onClick={generate}
        className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
      >
        <Sparkles className="w-4 h-4" /> Generate Usernames
      </button>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {results.map((uname, i) => (
          <div key={i} className="p-3 bg-surface-2 border border-border rounded-lg flex items-center justify-between text-sm">
            <span className="font-mono truncate">{uname}</span>
            <button onClick={() => onCopy(uname)} className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Business Name Generator ---------------- */
function BusinessNameGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [keyword, setKeyword] = useState('cloud')
  const [industry, setIndustry] = useState('tech')
  const [names, setNames] = useState<string[]>([])

  const generate = () => {
    const k = keyword.trim().charAt(0).toUpperCase() + keyword.trim().slice(1) || 'Apex'
    const techWords = ['Pulse', 'Stack', 'Scale', 'Sync', 'Flow', 'Forge', 'Works', 'Logic']
    const modernWords = ['Labs', 'Studios', 'Ventures', 'Craft', 'Solutions', 'Co', 'Collective']
    const list = [
      `${k} ${industry === 'tech' ? 'Logic' : 'Collective'}`,
      `${k}${industry === 'tech' ? 'Sync' : 'ify'}`,
      `Nova ${k}`,
      `${k} Ventures`,
      `${k} Labs`,
      `True${k}`,
      `Next${k}`,
      `${k}Works`,
      `${k} Scale`,
      `Apex ${k}`
    ]
    setNames(list)
  }

  useEffect(() => {
    generate()
  }, [industry])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Core Seed Keyword</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="e.g. Peak, Swift, Bloom"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Industry</label>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="tech">Software & Technology</option>
            <option value="agency">Creative Agency & Studio</option>
            <option value="finance">Finance & Consulting</option>
          </select>
        </div>
      </div>

      <button
        onClick={generate}
        className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
      >
        <Sparkles className="w-4 h-4" /> Generate Business Names
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {names.map((name, i) => (
          <div key={i} className="p-3 bg-surface-2 border border-border rounded-lg flex items-center justify-between font-medium text-sm">
            <span>{name}</span>
            <button onClick={() => onCopy(name)} className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Domain Name Idea Generator ---------------- */
function DomainGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [keyword, setKeyword] = useState('craft')
  const [domains, setDomains] = useState<string[]>([])

  const generate = () => {
    const k = keyword.trim().toLowerCase() || 'brand'
    const tlds = ['.com', '.io', '.ai', '.co', '.app']
    const prefixes = ['get', 'the', 'try', 'go', 'use']
    const list: string[] = []

    tlds.forEach(tld => list.push(`${k}${tld}`))
    prefixes.forEach(p => list.push(`${p}${k}.com`))
    list.push(`${k}hq.com`)
    list.push(`${k}app.io`)
    setDomains(list)
  }

  useEffect(() => {
    generate()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="flex-1 bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="Keyword e.g. swift, flux, note"
        />
        <button
          onClick={generate}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <Sparkles className="w-4 h-4" /> Generate Domains
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {domains.map((dom, i) => (
          <div key={i} className="p-3 bg-surface-2 border border-border rounded-lg flex items-center justify-between font-mono text-sm">
            <span>{dom}</span>
            <button onClick={() => onCopy(dom)} className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Team Name Generator ---------------- */
function TeamNameGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [category, setCategory] = useState('hackathon')
  const [teams, setTeams] = useState<string[]>([])

  const lists: Record<string, string[]> = {
    hackathon: ['Byte Brawlers', 'Null Pointers', 'Git Pushers', 'Syntax Sorcerers', 'Stack Overlords', 'Kernel Panic', 'Bug Hunters', 'Loop Troopers'],
    sports: ['Thunderbolts', 'Iron Falcons', 'Apex Predators', 'Shadow Wolves', 'Rogue Strikers', 'Titan Force', 'Velocity United', 'Golden Knights'],
    trivia: ['Quizly Bears', 'Smarty Pants Society', 'The Fact Checkers', 'Trivia Newton John', 'Brainiacs Unleashed', 'Masterminds']
  }

  const generate = () => {
    setTeams(lists[category] || lists.hackathon)
  }

  useEffect(() => {
    generate()
  }, [category])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="hackathon">Hackathon & Coding</option>
          <option value="sports">Sports & Athletics</option>
          <option value="trivia">Pub Trivia & Quiz</option>
        </select>
        <button
          onClick={generate}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <RefreshCw className="w-4 h-4" /> Regenerate
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {teams.map((t, i) => (
          <div key={i} className="p-3 bg-surface-2 border border-border rounded-lg flex items-center justify-between font-medium text-sm">
            <span>{t}</span>
            <button onClick={() => onCopy(t)} className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Random Name Generator ---------------- */
function RandomNameGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [gender, setGender] = useState('any')
  const [names, setNames] = useState<string[]>([])

  const firstNamesM = ['James', 'Liam', 'Noah', 'Oliver', 'Elijah', 'William', 'Benjamin', 'Lucas', 'Henry', 'Alexander']
  const firstNamesF = ['Emma', 'Olivia', 'Amelia', 'Sophia', 'Charlotte', 'Ava', 'Mia', 'Harper', 'Evelyn', 'Luna']
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez']

  const generate = () => {
    const pool = gender === 'male' ? firstNamesM : gender === 'female' ? firstNamesF : [...firstNamesM, ...firstNamesF]
    const list = Array.from({ length: 10 }, () => {
      const f = pool[Math.floor(Math.random() * pool.length)]
      const l = lastNames[Math.floor(Math.random() * lastNames.length)]
      return `${f} ${l}`
    })
    setNames(list)
  }

  useEffect(() => {
    generate()
  }, [gender])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="any">Any Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <button
          onClick={generate}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <RefreshCw className="w-4 h-4" /> Generate 10 Names
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {names.map((n, i) => (
          <div key={i} className="p-3 bg-surface-2 border border-border rounded-lg flex items-center justify-between font-medium text-sm">
            <span>{n}</span>
            <button onClick={() => onCopy(n)} className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Fake Data Generator (JSON & CSV) ---------------- */
function FakeDataGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [count, setCount] = useState(5)
  const [format, setFormat] = useState<'json' | 'csv'>('json')
  const [output, setOutput] = useState('')

  const generate = () => {
    const firsts = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason']
    const lasts = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis']
    const cities = ['New York', 'Austin', 'Seattle', 'Chicago', 'San Francisco', 'Miami']
    const states = ['NY', 'TX', 'WA', 'IL', 'CA', 'FL']

    const data = Array.from({ length: count }, (_, i) => {
      const fn = firsts[Math.floor(Math.random() * firsts.length)]
      const ln = lasts[Math.floor(Math.random() * lasts.length)]
      const cIdx = Math.floor(Math.random() * cities.length)
      return {
        id: i + 1,
        name: `${fn} ${ln}`,
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
        phone: `+1 (555) ${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
        city: cities[cIdx],
        state: states[cIdx],
        zip: `${Math.floor(10000 + Math.random() * 89999)}`
      }
    })

    if (format === 'json') {
      setOutput(JSON.stringify(data, null, 2))
    } else {
      const header = 'id,name,email,phone,city,state,zip'
      const rows = data.map(d => `${d.id},"${d.name}","${d.email}","${d.phone}","${d.city}","${d.state}","${d.zip}"`)
      setOutput([header, ...rows].join('\n'))
    }
  }

  useEffect(() => {
    generate()
  }, [count, format])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <label className="text-xs font-medium block mb-1">Row Count</label>
            <select
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="bg-surface-2 border border-border rounded-lg px-3 py-1.5 text-sm"
            >
              <option value={5}>5 Records</option>
              <option value={10}>10 Records</option>
              <option value={25}>25 Records</option>
              <option value={50}>50 Records</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium block mb-1">Format</label>
            <div className="flex rounded-lg border border-border overflow-hidden">
              <button
                onClick={() => setFormat('json')}
                className={`px-3 py-1.5 text-xs font-medium ${format === 'json' ? 'bg-primary text-primary-foreground' : 'bg-surface-2'}`}
              >
                JSON
              </button>
              <button
                onClick={() => setFormat('csv')}
                className={`px-3 py-1.5 text-xs font-medium ${format === 'csv' ? 'bg-primary text-primary-foreground' : 'bg-surface-2'}`}
              >
                CSV
              </button>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={generate}
            className="px-3 py-2 bg-surface-3 hover:bg-surface-3/80 text-foreground font-medium rounded-lg text-xs flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Re-seed
          </button>
          <button
            onClick={() => onCopy(output)}
            className="px-3 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-xs flex items-center gap-1.5 hover:opacity-90"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Output
          </button>
        </div>
      </div>

      <textarea
        readOnly
        rows={12}
        value={output}
        className="w-full bg-surface-2 border border-border rounded-lg p-3 font-mono text-xs text-foreground focus:outline-none"
      />
    </div>
  )
}

/* ---------------- Test Email Generator ---------------- */
function TestEmailGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [domain, setDomain] = useState('example.com')
  const [emails, setEmails] = useState<string[]>([])

  const generate = () => {
    const prefixes = ['test.user', 'dev.qa', 'alice', 'bob', 'customer.service', 'billing.test', 'demo.account']
    const list = prefixes.map(p => `${p}.${Math.floor(Math.random() * 899 + 100)}@${domain}`)
    setEmails(list)
  }

  useEffect(() => {
    generate()
  }, [domain])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="example.com">@example.com (RFC 2606 standard)</option>
          <option value="example.net">@example.net</option>
          <option value="example.org">@example.org</option>
          <option value="test.invalid">@test.invalid</option>
        </select>
        <button
          onClick={generate}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <RefreshCw className="w-4 h-4" /> Generate New Batch
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {emails.map((em, i) => (
          <div key={i} className="p-3 bg-surface-2 border border-border rounded-lg flex items-center justify-between font-mono text-sm">
            <span>{em}</span>
            <button onClick={() => onCopy(em)} className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Placeholder Image Generator ---------------- */
function PlaceholderImageGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [width, setWidth] = useState(600)
  const [height, setHeight] = useState(400)
  const [bg, setBg] = useState('#2563eb')
  const [fg, setFg] = useState('#ffffff')
  const [text, setText] = useState('')

  const displayText = text.trim() || `${width} × ${height}`
  const svgData = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${bg}"/>
  <text x="50%" y="50%" fill="${fg}" font-family="system-ui, sans-serif" font-size="${Math.max(16, Math.floor(Math.min(width, height) / 10))}" font-weight="bold" dominant-baseline="middle" text-anchor="middle">${displayText}</text>
</svg>`

  const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svgData)}`

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">Width (px)</label>
            <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Height (px)</label>
            <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Custom Text Label (Optional)</label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={`${width} × ${height}`} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">Background Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent" />
              <span className="font-mono text-xs">{bg}</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Text Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent" />
              <span className="font-mono text-xs">{fg}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-surface-2 border border-border rounded-xl">
        <img src={dataUri} alt="Placeholder Preview" className="max-w-full max-h-56 rounded border border-border shadow-sm" />
        <div className="mt-4 flex gap-3">
          <a
            href={dataUri}
            download={`placeholder-${width}x${height}.svg`}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Download className="w-4 h-4" /> Download SVG
          </a>
          <button
            onClick={() => onCopy(dataUri)}
            className="px-4 py-2 bg-surface-3 text-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:bg-surface-3/80"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy Data URI
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Placeholder Text Generator ---------------- */
function PlaceholderTextGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [style, setStyle] = useState('tech')
  const [paragraphs, setParagraphs] = useState(2)
  const [text, setText] = useState('')

  const generate = () => {
    const techWords = [
      'Microservices architecture optimizes latency through decentralized message queues and distributed caching layers.',
      'Container orchestration ensures resilient continuous integration and Kubernetes pod autoscaling across multi-region clusters.',
      'Serverless event-driven lambdas reduce infrastructure overhead while maintaining sub-millisecond edge response times.',
      'Zero-trust security policies enforce strict identity verification via cryptographic public-key infrastructure.'
    ]
    const hipsterWords = [
      'Artisanal direct-trade pour-over cold brew ethical hammock vinyl record aesthetic sustainable kombucha gentrify.',
      'Chambray polaroid post-ironic bespoke craft beer organic asymmetrical fingerstache tofu normcore photo booth.',
      'Raw denim crucifix brunch vaporware dreamcatcher mustache bicycle rights farm-to-table beard gastropub.'
    ]

    const pool = style === 'tech' ? techWords : hipsterWords
    const paras = Array.from({ length: paragraphs }, () => pool.join(' '))
    setText(paras.join('\n\n'))
  }

  useEffect(() => {
    generate()
  }, [style, paragraphs])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="bg-surface-2 border border-border rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="tech">Tech & Engineering Buzzwords</option>
            <option value="hipster">Modern Hipster / Coffeehouse</option>
          </select>
          <select
            value={paragraphs}
            onChange={(e) => setParagraphs(Number(e.target.value))}
            className="bg-surface-2 border border-border rounded-lg px-3 py-1.5 text-sm"
          >
            <option value={1}>1 Paragraph</option>
            <option value={2}>2 Paragraphs</option>
            <option value={4}>4 Paragraphs</option>
          </select>
        </div>
        <button
          onClick={() => onCopy(text)}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />} Copy Text
        </button>
      </div>

      <textarea
        readOnly
        rows={8}
        value={text}
        className="w-full bg-surface-2 border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none"
      />
    </div>
  )
}

/* ---------------- Random Number & Dice / Coin ---------------- */
function RandomNumberGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [count, setCount] = useState(1)
  const [unique, setUnique] = useState(true)
  const [results, setResults] = useState<number[]>([])

  const generate = () => {
    if (min >= max) return
    const nums: number[] = []
    const range = max - min + 1
    const targetCount = unique ? Math.min(count, range) : count

    while (nums.length < targetCount) {
      const val = Math.floor(Math.random() * (max - min + 1)) + min
      if (!unique || !nums.includes(val)) {
        nums.push(val)
      }
    }
    setResults(nums)
  }

  useEffect(() => {
    generate()
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Minimum</label>
          <input type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Maximum</label>
          <input type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Quantity</label>
          <input type="number" min={1} max={50} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div className="flex items-center pt-6">
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="checkbox" checked={unique} onChange={(e) => setUnique(e.target.checked)} className="rounded border-border text-primary" />
            <span>Unique only</span>
          </label>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={generate}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <Shuffle className="w-4 h-4" /> Roll Random Numbers
        </button>
        <button
          onClick={() => { setMin(1); setMax(6); setCount(1); setUnique(false); setTimeout(generate, 10) }}
          className="px-3 py-2 bg-surface-2 border border-border rounded-lg text-xs hover:bg-surface-3 transition-colors"
        >
          Roll 6-Sided Die
        </button>
        <button
          onClick={() => { setMin(1); setMax(2); setCount(1); setUnique(false); setTimeout(generate, 10) }}
          className="px-3 py-2 bg-surface-2 border border-border rounded-lg text-xs hover:bg-surface-3 transition-colors"
        >
          Flip Coin (1=Heads, 2=Tails)
        </button>
      </div>

      <div className="p-6 bg-surface-2 border border-border rounded-xl flex flex-wrap items-center gap-3">
        {results.map((r, i) => (
          <div key={i} className="px-4 py-3 bg-surface-1 border border-border rounded-xl font-mono text-xl font-bold text-primary shadow-sm">
            {r === 1 && max === 2 ? 'Heads' : r === 2 && max === 2 ? 'Tails' : r}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Random Date Generator ---------------- */
function RandomDateGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [startDate, setStartDate] = useState('2020-01-01')
  const [endDate, setEndDate] = useState('2026-12-31')
  const [count, setCount] = useState(5)
  const [dates, setDates] = useState<string[]>([])

  const generate = () => {
    const start = new Date(startDate).getTime()
    const end = new Date(endDate).getTime()
    if (isNaN(start) || isNaN(end) || start >= end) return

    const list = Array.from({ length: count }, () => {
      const randTime = start + Math.random() * (end - start)
      const d = new Date(randTime)
      return d.toISOString().split('T')[0]
    })
    setDates(list)
  }

  useEffect(() => {
    generate()
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Start Date</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">End Date</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Count</label>
          <select value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm">
            <option value={5}>5 Dates</option>
            <option value={10}>10 Dates</option>
            <option value={20}>20 Dates</option>
          </select>
        </div>
      </div>

      <button onClick={generate} className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5">
        <Sparkles className="w-4 h-4" /> Generate Random Dates
      </button>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {dates.map((d, i) => (
          <div key={i} className="p-3 bg-surface-2 border border-border rounded-lg flex items-center justify-between font-mono text-sm">
            <span>{d}</span>
            <button onClick={() => onCopy(d)} className="p-1 hover:bg-surface-3 rounded text-muted-foreground hover:text-foreground">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Lottery Number Generator (Powerball / Mega Millions) ---------------- */
function LotteryGenerator({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [game, setGame] = useState<'powerball' | 'megamillions'>('powerball')
  const [whiteBalls, setWhiteBalls] = useState<number[]>([])
  const [specialBall, setSpecialBall] = useState<number | null>(null)

  const draw = () => {
    const whiteMax = game === 'powerball' ? 69 : 70
    const specialMax = game === 'powerball' ? 26 : 25

    const drawn: number[] = []
    while (drawn.length < 5) {
      const num = Math.floor(Math.random() * whiteMax) + 1
      if (!drawn.includes(num)) drawn.push(num)
    }
    drawn.sort((a, b) => a - b)

    const special = Math.floor(Math.random() * specialMax) + 1
    setWhiteBalls(drawn)
    setSpecialBall(special)
  }

  useEffect(() => {
    draw()
  }, [game])

  const fullLine = `${game.toUpperCase()}: ${whiteBalls.join(' - ')} | Special: ${specialBall}`

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setGame('powerball')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${game === 'powerball' ? 'bg-red-600 text-white' : 'bg-surface-2 text-foreground'}`}
          >
            Powerball (5/69 + 1/26)
          </button>
          <button
            onClick={() => setGame('megamillions')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${game === 'megamillions' ? 'bg-amber-600 text-white' : 'bg-surface-2 text-foreground'}`}
          >
            Mega Millions (5/70 + 1/25)
          </button>
        </div>
        <button
          onClick={draw}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <Shuffle className="w-4 h-4" /> Quick Pick
        </button>
      </div>

      <div className="p-8 bg-surface-2 border border-border rounded-xl flex flex-col items-center justify-center">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {whiteBalls.map((n, i) => (
            <div
              key={i}
              className="w-14 h-14 rounded-full bg-white text-zinc-900 border-2 border-zinc-300 font-bold text-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform"
            >
              {n}
            </div>
          ))}
          {specialBall && (
            <div
              className={`w-14 h-14 rounded-full font-bold text-xl text-white flex items-center justify-center shadow-lg ml-2 transform hover:scale-105 transition-transform ${game === 'powerball' ? 'bg-red-600' : 'bg-amber-500'}`}
            >
              {specialBall}
            </div>
          )}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {game === 'powerball' ? '5 White Balls + 1 Red Powerball' : '5 White Balls + 1 Gold Mega Ball'}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={() => onCopy(fullLine)}
            className="px-4 py-2 bg-surface-3 hover:bg-surface-3/80 text-foreground font-medium rounded-lg text-xs flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Numbers
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Password Strength Checker ---------------- */
function PasswordStrengthTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [password, setPassword] = useState('P@ssw0rd2026!Secure')
  const [show, setShow] = useState(false)

  // Calculate entropy
  const hasLower = /[a-z]/.test(password)
  const hasUpper = /[A-Z]/.test(password)
  const hasDigit = /[0-9]/.test(password)
  const hasSpecial = /[^a-zA-Z0-9]/.test(password)

  let poolSize = 0
  if (hasLower) poolSize += 26
  if (hasUpper) poolSize += 26
  if (hasDigit) poolSize += 10
  if (hasSpecial) poolSize += 33

  const entropy = password.length > 0 ? Math.round(password.length * Math.log2(poolSize || 1)) : 0

  let strengthLabel = 'Very Weak'
  let colorClass = 'text-red-500 bg-red-500'
  if (entropy > 80) {
    strengthLabel = 'Very Strong'
    colorClass = 'text-emerald-500 bg-emerald-500'
  } else if (entropy > 60) {
    strengthLabel = 'Strong'
    colorClass = 'text-emerald-400 bg-emerald-400'
  } else if (entropy > 45) {
    strengthLabel = 'Moderate'
    colorClass = 'text-amber-500 bg-amber-500'
  } else if (entropy > 28) {
    strengthLabel = 'Weak'
    colorClass = 'text-orange-500 bg-orange-500'
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-1">Test Password</label>
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg pl-3 pr-24 py-2.5 text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Type or paste password..."
          />
          <div className="absolute right-2 top-2 flex items-center gap-1">
            <button
              onClick={() => setShow(!show)}
              className="p-1 text-muted-foreground hover:text-foreground text-xs"
            >
              {show ? 'Hide' : 'Show'}
            </button>
            <button
              onClick={() => onCopy(password)}
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 bg-surface-2 border border-border rounded-xl space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Password Strength:</span>
          <span className={`font-bold text-sm ${colorClass.split(' ')[0]}`}>{strengthLabel}</span>
        </div>

        <div className="w-full h-2 bg-surface-3 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${colorClass.split(' ')[1]}`}
            style={{ width: `${Math.min(100, (entropy / 90) * 100)}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
          <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${password.length >= 12 ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-border bg-surface-3 text-muted-foreground'}`}>
            <span>{password.length >= 12 ? '✓' : '✕'}</span> 12+ Chars ({password.length})
          </div>
          <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${hasUpper && hasLower ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-border bg-surface-3 text-muted-foreground'}`}>
            <span>{hasUpper && hasLower ? '✓' : '✕'}</span> Mixed Case
          </div>
          <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${hasDigit ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-border bg-surface-3 text-muted-foreground'}`}>
            <span>{hasDigit ? '✓' : '✕'}</span> Numbers
          </div>
          <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${hasSpecial ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-border bg-surface-3 text-muted-foreground'}`}>
            <span>{hasSpecial ? '✓' : '✕'}</span> Symbols
          </div>
        </div>

        <div className="pt-2 text-xs text-muted-foreground flex justify-between">
          <span>Entropy: <strong className="text-foreground">{entropy} bits</strong></span>
          <span>Estimated crack time: <strong className="text-foreground">{entropy > 70 ? 'Centuries' : entropy > 50 ? 'Years' : entropy > 35 ? 'Hours' : 'Seconds'}</strong></span>
        </div>
      </div>
    </div>
  )
}

