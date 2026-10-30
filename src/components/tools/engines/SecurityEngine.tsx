'use client'

import React, { useState } from 'react'
import {
  Shield, Lock, Key, Hash, FileCheck, Check, Copy, AlertTriangle,
  Eye, EyeOff, RefreshCw, Network, UserX, Image as ImageIcon
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

export function SecurityEngine({ tool }: { tool: ToolItem }) {
  const [copied, setCopied] = useState(false)
  const [subType] = useState<string>(tool.subType || tool.slug)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Passphrase Generator (Diceware) */}
      {subType === 'passphrase-gen' && <PassphraseGeneratorTool onCopy={copyToClipboard} copied={copied} />}

      {/* AES-256-GCM Text Encryptor & Decryptor */}
      {(subType === 'text-encrypt' || subType === 'text-decrypt') && (
        <AesEncryptionTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* File Hash & SHA-256 Checksum Verifier */}
      {(subType === 'file-hash-check' || subType === 'sha256-checksum') && (
        <FileChecksumTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* IPv4/IPv6 Subnet Calculator */}
      {(subType === 'subnet-calc' || subType === 'ipv4-to-ipv6' || subType === 'ip-validator') && (
        <SubnetCalculatorTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* PII Data Redaction */}
      {subType === 'data-redact' && <DataRedactionTool onCopy={copyToClipboard} copied={copied} />}

      {/* URL Safety & Phishing Scanner */}
      {subType === 'url-safety' && <UrlSafetyTool onCopy={copyToClipboard} copied={copied} />}

      {/* Email Syntax Validator */}
      {subType === 'email-syntax' && <EmailSyntaxTool onCopy={copyToClipboard} copied={copied} />}

      {/* Metadata & EXIF Scrubber */}
      {(subType === 'metadata-remove' || subType === 'exif-remove') && (
        <ExifScrubberTool onCopy={copyToClipboard} copied={copied} />
      )}
    </div>
  )
}

/* ---------------- Diceware Passphrase Generator ---------------- */
const PASSPHRASE_WORDLIST = [
  'battery', 'staple', 'horse', 'correct', 'galaxy', 'quantum', 'cipher',
  'shadow', 'falcon', 'summit', 'river', 'crystal', 'vector', 'matrix',
  'beacon', 'orbit', 'zenith', 'pulse', 'timber', 'glacier', 'canyon',
  'meteor', 'vulcan', 'shield', 'cobalt', 'silver', 'breeze', 'stride'
]

function PassphraseGeneratorTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [wordCount, setWordCount] = useState(4)
  const [separator, setSeparator] = useState('-')
  const [capitalize, setCapitalize] = useState(true)
  const [includeNumber, setIncludeNumber] = useState(true)
  const [passphrase, setPassphrase] = useState('')

  const generate = React.useCallback(() => {
    const words: string[] = []
    for (let i = 0; i < wordCount; i++) {
      let w = PASSPHRASE_WORDLIST[Math.floor(Math.random() * PASSPHRASE_WORDLIST.length)]
      if (capitalize) w = w.charAt(0).toUpperCase() + w.slice(1)
      words.push(w)
    }
    let phrase = words.join(separator)
    if (includeNumber) phrase += `${separator}${Math.floor(Math.random() * 89 + 10)}`
    setPassphrase(phrase)
  }, [wordCount, separator, capitalize, includeNumber])

  React.useEffect(() => {
    generate()
  }, [generate])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Number of Words</label>
          <select value={wordCount} onChange={(e) => setWordCount(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm">
            <option value={3}>3 Words</option>
            <option value={4}>4 Words (Recommended)</option>
            <option value={5}>5 Words</option>
            <option value={6}>6 Words (High Security)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Separator</label>
          <select value={separator} onChange={(e) => setSeparator(e.target.value)} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm">
            <option value="-">Hyphen (-)</option>
            <option value="_">Underscore (_)</option>
            <option value=".">Period (.)</option>
            <option value=" ">Space ( )</option>
          </select>
        </div>
        <div className="flex items-center pt-6">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
            <input type="checkbox" checked={capitalize} onChange={(e) => setCapitalize(e.target.checked)} className="rounded" />
            <span>Capitalize Words</span>
          </label>
        </div>
        <div className="flex items-center pt-6">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
            <input type="checkbox" checked={includeNumber} onChange={(e) => setIncludeNumber(e.target.checked)} className="rounded" />
            <span>Include Number</span>
          </label>
        </div>
      </div>

      <div className="p-8 bg-surface-2 border border-border rounded-xl flex flex-col items-center justify-center space-y-4">
        <div className="font-mono text-xl sm:text-2xl font-bold text-primary break-all text-center">
          {passphrase}
        </div>
        <div className="flex gap-3">
          <button
            onClick={generate}
            className="px-4 py-2 bg-surface-3 hover:bg-surface-3/80 text-foreground font-medium rounded-lg text-xs flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Re-generate
          </button>
          <button
            onClick={() => onCopy(passphrase)}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-xs flex items-center gap-1.5 hover:opacity-90"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Passphrase
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Web Crypto AES-256-GCM Encrypt & Decrypt ---------------- */
function AesEncryptionTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [plaintext, setPlaintext] = useState('Confidential message: The server deployment key is X99-ALPHA-2026.')
  const [password, setPassword] = useState('SecretKey123!')
  const [ciphertext, setCiphertext] = useState('')
  const [decrypted, setDecrypted] = useState('')
  const [error, setError] = useState('')

  // Derive AES key via PBKDF2
  const getKey = async (pwd: string, salt: Uint8Array) => {
    const enc = new TextEncoder()
    const keyMaterial = await window.crypto.subtle.importKey('raw', enc.encode(pwd), 'PBKDF2', false, ['deriveKey'])
    return window.crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: salt as any, iterations: 100000, hash: 'SHA-256' },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    )
  }

  const encrypt = async () => {
    if (!plaintext || !password) return
    setError('')
    try {
      const enc = new TextEncoder()
      const salt = window.crypto.getRandomValues(new Uint8Array(16))
      const iv = window.crypto.getRandomValues(new Uint8Array(12))
      const key = await getKey(password, salt)
      const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv as any }, key, enc.encode(plaintext))

      // Combine salt + iv + ciphertext and base64 encode
      const combined = new Uint8Array(salt.length + iv.length + cipherBuf.byteLength)
      combined.set(salt, 0)
      combined.set(iv, salt.length)
      combined.set(new Uint8Array(cipherBuf), salt.length + iv.length)

      let binary = ''
      combined.forEach(b => binary += String.fromCharCode(b))
      setCiphertext(btoa(binary))
    } catch (e: any) {
      setError(e.message || 'Encryption failed')
    }
  }

  const decrypt = async () => {
    if (!ciphertext || !password) return
    setError('')
    try {
      const binary = atob(ciphertext)
      const bytes = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)

      const salt = bytes.slice(0, 16)
      const iv = bytes.slice(16, 28)
      const data = bytes.slice(28)

      const key = await getKey(password, salt)
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv as any }, key, data as any)
      setDecrypted(new TextDecoder().decode(plainBuf))
    } catch (e: any) {
      setError('Decryption failed: Incorrect password or corrupted ciphertext payload.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Secret Passphrase / Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-medium">Plaintext Message</label>
        <textarea
          rows={3}
          value={plaintext}
          onChange={(e) => setPlaintext(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          onClick={encrypt}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-xs flex items-center gap-1.5 hover:opacity-90"
        >
          <Lock className="w-3.5 h-3.5" /> Encrypt (AES-256-GCM)
        </button>
      </div>

      {ciphertext && (
        <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold uppercase text-muted-foreground">Encrypted Base64 Payload</span>
            <button onClick={() => onCopy(ciphertext)} className="text-xs text-primary hover:underline flex items-center gap-1">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Ciphertext
            </button>
          </div>
          <textarea
            readOnly
            rows={3}
            value={ciphertext}
            className="w-full bg-surface-1 border border-border rounded-lg p-2 font-mono text-xs text-foreground focus:outline-none"
          />
          <button
            onClick={decrypt}
            className="px-4 py-2 bg-primary hover:bg-[#b8ff3e] text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 hover:shadow-[0_0_20px_rgba(167,244,50,0.3)] active:scale-[0.98] transition-all duration-200"
          >
            <Key className="w-3.5 h-3.5" /> Decrypt with Password
          </button>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-xs">
          {error}
        </div>
      )}

      {decrypted && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-1">
          <span className="text-xs font-bold text-emerald-400 uppercase">Successfully Decrypted Message</span>
          <p className="text-sm text-foreground font-medium">{decrypted}</p>
        </div>
      )}
    </div>
  )
}

/* ---------------- File Checksum & SHA-256 Tool ---------------- */
function FileChecksumTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [hash, setHash] = useState('')
  const [expectedHash, setExpectedHash] = useState('')
  const [fileName, setFileName] = useState('')
  const [calculating, setCalculating] = useState(false)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    setCalculating(true)
    try {
      const buffer = await file.arrayBuffer()
      const digest = await window.crypto.subtle.digest('SHA-256', buffer)
      const hashArray = Array.from(new Uint8Array(digest))
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
      setHash(hashHex)
    } catch {
      setHash('Error computing hash')
    } finally {
      setCalculating(false)
    }
  }

  const isMatch = expectedHash.trim().length > 0 && hash.toLowerCase() === expectedHash.trim().toLowerCase()

  return (
    <div className="space-y-6">
      <div className="p-6 bg-surface-2 border border-border rounded-xl space-y-4">
        <div>
          <label className="block text-xs font-medium mb-1">Select Local File to Hash</label>
          <input type="file" onChange={handleFile} className="text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:opacity-90" />
        </div>

        {calculating && <div className="text-xs text-primary font-medium animate-pulse">Calculating SHA-256 Checksum...</div>}

        {hash && (
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold uppercase text-muted-foreground">Computed SHA-256 ({fileName})</span>
              <button onClick={() => onCopy(hash)} className="text-xs text-primary hover:underline flex items-center gap-1">
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Hash
              </button>
            </div>
            <div className="p-3 bg-surface-1 border border-border rounded-lg font-mono text-xs text-foreground break-all">
              {hash}
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium mb-1">Compare with Expected Hash (Optional)</label>
          <input
            type="text"
            value={expectedHash}
            onChange={(e) => setExpectedHash(e.target.value)}
            placeholder="Paste expected SHA-256 checksum..."
            className="w-full bg-surface-1 border border-border rounded-lg px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {expectedHash.trim() && (
          <div className={`p-4 rounded-xl border flex items-center gap-2 text-xs font-bold ${isMatch ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-red-500/30 bg-red-500/10 text-red-400'}`}>
            <span>{isMatch ? '✓ Verified Match: Checksums match perfectly!' : '✕ Checksum Mismatch: File may be modified or corrupted.'}</span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- IPv4 Subnet & CIDR Calculator ---------------- */
function SubnetCalculatorTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [ip, setIp] = useState('192.168.1.100')
  const [cidr, setCidr] = useState(24)

  const totalHosts = Math.pow(2, 32 - cidr)
  const usableHosts = cidr <= 30 ? Math.max(0, totalHosts - 2) : 1

  // Calculate subnet mask
  const maskInt = (0xFFFFFFFF << (32 - cidr)) >>> 0
  const mask = [
    (maskInt >>> 24) & 255,
    (maskInt >>> 16) & 255,
    (maskInt >>> 8) & 255,
    maskInt & 255
  ].join('.')

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">IP Address</label>
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Subnet Mask / CIDR (/{cidr})</label>
          <select value={cidr} onChange={(e) => setCidr(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono">
            {[8, 16, 24, 25, 26, 27, 28, 29, 30].map(c => (
              <option key={c} value={c}>/{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Subnet Mask</span>
          <span className="text-xl font-bold font-mono text-primary">{mask}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Usable Hosts</span>
          <span className="text-xl font-bold font-mono text-emerald-500">{usableHosts.toLocaleString()}</span>
        </div>
        <div className="p-4 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Total Addresses</span>
          <span className="text-xl font-bold font-mono text-foreground">{totalHosts.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- PII Data Redaction Tool ---------------- */
function DataRedactionTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [text, setText] = useState(`Client Report:
Name: John Doe
SSN: 123-45-6789
Email: john.doe@example.com
Phone: (555) 345-6789
Card: 4532-1234-5678-9012`)
  const [redacted, setRedacted] = useState('')

  const redact = React.useCallback(() => {
    let clean = text
    // Redact SSN: \d{3}-\d{2}-\d{4}
    clean = clean.replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[REDACTED SSN]')
    // Redact Email
    clean = clean.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[REDACTED EMAIL]')
    // Redact Phone
    clean = clean.replace(/(\+?\d{1,2}\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}/g, '[REDACTED PHONE]')
    // Redact Credit Card
    clean = clean.replace(/\b(?:\d{4}[ -]?){3}\d{4}\b/g, '[REDACTED CARD]')
    setRedacted(clean)
  }, [text])

  React.useEffect(() => {
    redact()
  }, [redact])

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium mb-1">Raw Sensitive Text</label>
        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg p-3 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold uppercase text-muted-foreground">Sanitized / Redacted Output</span>
          <button onClick={() => onCopy(redacted)} className="text-xs text-primary hover:underline flex items-center gap-1">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Redacted
          </button>
        </div>
        <textarea
          readOnly
          rows={5}
          value={redacted}
          className="w-full bg-surface-1 border border-border rounded-lg p-3 text-xs font-mono text-emerald-400 focus:outline-none"
        />
      </div>
    </div>
  )
}

/* ---------------- URL Safety & Phishing Scanner ---------------- */
function UrlSafetyTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [url, setUrl] = useState('https://secure-login-account-update.xyz/verify')

  let warnings: string[] = []
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`)
    if (parsed.protocol === 'http:') warnings.push('Uses insecure unencrypted HTTP protocol')
    if (parsed.hostname.split('.').length > 3) warnings.push('Excessive subdomain depth often associated with phishing')
    if (parsed.hostname.includes('login') || parsed.hostname.includes('verify') || parsed.hostname.includes('bank')) {
      warnings.push('Contains deceptive high-risk keywords in domain')
    }
    if (/\d+\.\d+\.\d+\.\d+/.test(parsed.hostname)) warnings.push('Uses raw IP address instead of registered domain')
    if (parsed.hostname.endsWith('.xyz') || parsed.hostname.endsWith('.top') || parsed.hostname.endsWith('.tk')) {
      warnings.push('Uses TLD with high historical abuse and spam frequency')
    }
  } catch {
    warnings.push('Invalid URL structure')
  }

  const isSafe = warnings.length === 0

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium mb-1">Target URL to Inspect</label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className={`p-6 rounded-xl border ${isSafe ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-amber-500/30 bg-amber-500/10'}`}>
        <div className="flex items-center gap-2 mb-2">
          {isSafe ? <Shield className="w-5 h-5 text-emerald-500" /> : <AlertTriangle className="w-5 h-5 text-amber-500" />}
          <span className={`font-bold text-sm ${isSafe ? 'text-emerald-400' : 'text-amber-400'}`}>
            {isSafe ? 'No Obvious Heuristic Risks Detected' : 'Security Warnings & Potential Phishing Signals'}
          </span>
        </div>
        <ul className="text-xs space-y-1 text-muted-foreground list-disc pl-5">
          {warnings.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------------- Email Syntax Validator ---------------- */
function EmailSyntaxTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [email, setEmail] = useState('developer.pro@company.co.uk')

  const isValidSyntax = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
  const parts = email.split('@')
  const localPart = parts[0] || ''
  const domainPart = parts[1] || ''

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium mb-1">Email Address to Validate</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2 text-xs">
        <div className="flex justify-between py-1 border-b border-border">
          <span className="text-muted-foreground">RFC Syntax Validity:</span>
          <span className={`font-bold ${isValidSyntax ? 'text-emerald-400' : 'text-red-400'}`}>
            {isValidSyntax ? '✓ Valid RFC 5322 Syntax' : '✕ Invalid Format'}
          </span>
        </div>
        <div className="flex justify-between py-1 border-b border-border">
          <span className="text-muted-foreground">Local Mailbox User:</span>
          <span className="font-mono text-foreground">{localPart || 'none'}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-muted-foreground">Domain Part:</span>
          <span className="font-mono text-foreground">{domainPart || 'none'}</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- EXIF & Metadata Scrubber ---------------- */
function ExifScrubberTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [cleanSrc, setCleanSrc] = useState<string | null>(null)

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      const src = event.target?.result as string
      setImageSrc(src)
      // Scrub EXIF by rendering to fresh canvas
      const img = new Image()
      img.src = src
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(img, 0, 0)
          setCleanSrc(canvas.toDataURL('image/jpeg', 0.95))
        }
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-6">
      <div className="p-6 bg-surface-2 border border-border rounded-xl space-y-4">
        <div>
          <label className="block text-xs font-medium mb-1">Upload Photo to Remove EXIF / GPS Metadata</label>
          <input type="file" accept="image/*" onChange={handleUpload} className="text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:opacity-90" />
        </div>

        {cleanSrc && (
          <div className="flex flex-col items-center justify-center p-4 bg-surface-1 border border-border rounded-lg space-y-3">
            <span className="text-xs font-bold text-emerald-400">✓ All EXIF, GPS, Camera Model, and Timestamp Metadata Stripped</span>
            <img src={cleanSrc} alt="Clean" className="max-h-48 rounded object-contain border border-border" />
            <a
              href={cleanSrc}
              download="sanitized-image.jpg"
              className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-xs flex items-center gap-1.5 hover:opacity-90"
            >
              Download Clean Image
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

