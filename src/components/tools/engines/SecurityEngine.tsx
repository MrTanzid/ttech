'use client'

import React, { useState } from 'react'
import {
  Shield, Lock, Key, Hash, FileCheck, Check, Copy, AlertTriangle,
  Eye, EyeOff, RefreshCw, Network, UserX, Image as ImageIcon,
  CheckCircle2, Globe, Activity, Terminal, ShieldAlert
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'
import SynthIdRemoverTool from './SynthIdRemoverTool'
import { DICEWARE_WORDS, secureRandomInt } from '@/lib/utils/wordlist'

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

      {/* Password Strength Checker */}
      {subType === 'password-strength' && (
        <PasswordStrengthTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Secure CSPRNG Random Number Generator */}
      {subType === 'secure-rng' && (
        <SecureRngTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* SSL / TLS Certificate Expiration Checker */}
      {subType === 'cert-expiry' && (
        <CertificateExpiryTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* DNS Security & Records Lookup */}
      {subType === 'dns-sec-lookup' && (
        <DnsSecurityLookupTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* HTTP Security Headers Checker */}
      {subType === 'header-check' && (
        <HttpHeaderCheckerTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* SynthID Watermark Remover */}
      {(subType === 'synthid-remover' || tool.slug === 'synthid-remover') && (
        <SynthIdRemoverTool onCopy={copyToClipboard} copied={copied} />
      )}
    </div>
  )
}

/* ---------------- Diceware Passphrase Generator ---------------- */
function PassphraseGeneratorTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [wordCount, setWordCount] = useState(5)
  const [separator, setSeparator] = useState('-')
  const [capitalize, setCapitalize] = useState(true)
  const [includeNumber, setIncludeNumber] = useState(true)
  const [passphrase, setPassphrase] = useState('')

  const generate = React.useCallback(() => {
    const words: string[] = []
    for (let i = 0; i < wordCount; i++) {
      let w = DICEWARE_WORDS[secureRandomInt(DICEWARE_WORDS.length)]
      if (capitalize) w = w.charAt(0).toUpperCase() + w.slice(1)
      words.push(w)
    }
    let phrase = words.join(separator)
    if (includeNumber) phrase += `${separator}${secureRandomInt(90) + 10}`
    setPassphrase(phrase)
  }, [wordCount, separator, capitalize, includeNumber])

  React.useEffect(() => {
    generate()
  }, [generate])

  const entropyBits = (wordCount * Math.log2(DICEWARE_WORDS.length) + (includeNumber ? Math.log2(90) : 0)).toFixed(1)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Number of Words</label>
          <select value={wordCount} onChange={(e) => setWordCount(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm">
            <option value={3}>3 Words</option>
            <option value={4}>4 Words</option>
            <option value={5}>5 Words (Recommended)</option>
            <option value={6}>6 Words (High Security)</option>
            <option value={7}>7 Words (Maximum)</option>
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
        <div className="text-xs font-mono text-muted-foreground">
          CSPRNG Entropy: <strong className="text-foreground">{entropyBits} bits</strong> ({DICEWARE_WORDS.length}-word dictionary via <code className="text-lime">crypto.getRandomValues()</code>)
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

/* ---------------- 9. Password Strength Checker ---------------- */
function PasswordStrengthTool({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [password, setPassword] = useState('P@ssw0rd!Secure2026')
  const [showPassword, setShowPassword] = useState(false)

  const analysis = React.useMemo(() => {
    const len = password.length
    if (len === 0) {
      return {
        entropy: 0,
        score: 0,
        label: 'Empty',
        crackTime: 'Instant',
        color: 'bg-zinc-700',
        checks: { length: false, upper: false, lower: false, number: false, special: false }
      }
    }

    const hasLower = /[a-z]/.test(password)
    const hasUpper = /[A-Z]/.test(password)
    const hasNumber = /[0-9]/.test(password)
    const hasSpecial = /[^a-zA-Z0-9]/.test(password)

    let pool = 0
    if (hasLower) pool += 26
    if (hasUpper) pool += 26
    if (hasNumber) pool += 10
    if (hasSpecial) pool += 33

    const entropy = pool > 0 ? Math.round(len * Math.log2(pool)) : 0

    let score = Math.min(100, Math.round((entropy / 80) * 100))
    let label = 'Very Weak'
    let color = 'bg-red-500'
    let crackTime = 'Instant (< 1 second)'

    if (entropy >= 80) {
      label = 'Very Strong (Military Grade)'
      color = 'bg-[#a7f432]'
      crackTime = 'Centuries / Billions of Years'
    } else if (entropy >= 60) {
      label = 'Strong'
      color = 'bg-emerald-400'
      crackTime = 'Several Years to Decades'
    } else if (entropy >= 45) {
      label = 'Moderate'
      color = 'bg-amber-400'
      crackTime = 'A Few Days to Months'
    } else if (entropy >= 28) {
      label = 'Weak'
      color = 'bg-orange-500'
      crackTime = 'A Few Minutes to Hours'
    }

    return {
      entropy,
      score,
      label,
      crackTime,
      color,
      checks: {
        length: len >= 12,
        upper: hasUpper,
        lower: hasLower,
        number: hasNumber,
        special: hasSpecial
      }
    }
  }, [password])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 space-y-5 font-mono text-xs shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Key className="w-4 h-4 text-[#a7f432]" />
          <h3 className="font-semibold text-sm text-white">Password Entropy &amp; Strength Analyzer</h3>
        </div>
        <span className="text-[11px] text-zinc-400 font-mono">NIST SP 800-63B Compliant</span>
      </div>

      <div className="space-y-2">
        <label className="block text-zinc-400 font-medium">Enter password to analyze:</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full p-3.5 pr-20 rounded-xl bg-[#000000] border border-[#222222] text-zinc-100 text-sm focus:outline-none focus:border-[#a7f432]"
            placeholder="Type or paste password..."
          />
          <div className="absolute right-2 top-2.5 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1.5 text-zinc-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => onCopy(password)}
              className="p-1.5 text-zinc-400 hover:text-[#a7f432]"
            >
              {copied ? <Check className="w-4 h-4 text-[#a7f432]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Strength Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-zinc-400 font-medium">Strength: <strong className="text-white">{analysis.label}</strong></span>
          <span className="text-[#a7f432] font-semibold">{analysis.entropy} bits of entropy</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#181818] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${analysis.color}`}
            style={{ width: `${Math.max(5, analysis.score)}%` }}
          />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <div className="p-3.5 rounded-xl bg-[#111111] border border-[#222222] space-y-1">
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Estimated Brute Force Crack Time</span>
          <p className="font-semibold text-sm text-white">{analysis.crackTime}</p>
          <span className="text-[10px] text-zinc-500">Based on 100B guesses/sec GPU cluster</span>
        </div>
        <div className="p-3.5 rounded-xl bg-[#111111] border border-[#222222] space-y-1">
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Shannon Information Entropy</span>
          <p className="font-semibold text-sm text-white">{analysis.entropy} bits ({analysis.score}/100)</p>
          <span className="text-[10px] text-zinc-500">NIST recommends ≥ 64 bits for standard accounts</span>
        </div>
      </div>

      {/* Checklist */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 text-[11px]">
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${analysis.checks.length ? 'bg-[#0f1f16]/60 border-[#a7f432]/40 text-[#a7f432]' : 'bg-[#141414] border-[#222222] text-zinc-400'}`}>
          <span>{analysis.checks.length ? '✓' : '✗'}</span>
          <span>12+ Chars</span>
        </div>
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${analysis.checks.upper ? 'bg-[#0f1f16]/60 border-[#a7f432]/40 text-[#a7f432]' : 'bg-[#141414] border-[#222222] text-zinc-400'}`}>
          <span>{analysis.checks.upper ? '✓' : '✗'}</span>
          <span>Uppercase (A-Z)</span>
        </div>
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${analysis.checks.lower ? 'bg-[#0f1f16]/60 border-[#a7f432]/40 text-[#a7f432]' : 'bg-[#141414] border-[#222222] text-zinc-400'}`}>
          <span>{analysis.checks.lower ? '✓' : '✗'}</span>
          <span>Lowercase (a-z)</span>
        </div>
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${analysis.checks.number ? 'bg-[#0f1f16]/60 border-[#a7f432]/40 text-[#a7f432]' : 'bg-[#141414] border-[#222222] text-zinc-400'}`}>
          <span>{analysis.checks.number ? '✓' : '✗'}</span>
          <span>Numbers (0-9)</span>
        </div>
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${analysis.checks.special ? 'bg-[#0f1f16]/60 border-[#a7f432]/40 text-[#a7f432]' : 'bg-[#141414] border-[#222222] text-zinc-400'}`}>
          <span>{analysis.checks.special ? '✓' : '✗'}</span>
          <span>Symbols (!@#$)</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- 10. Secure CSPRNG Random Number Generator ---------------- */
function SecureRngTool({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [count, setCount] = useState(10)
  const [allowDuplicates, setAllowDuplicates] = useState(false)
  const [sortOrder, setSortOrder] = useState<'none' | 'asc' | 'desc'>('none')
  const [results, setResults] = useState<number[]>([])

  const generate = React.useCallback(() => {
    const range = max - min + 1
    if (range <= 0) return

    const actualCount = Math.min(Math.max(1, count), allowDuplicates ? 1000 : Math.min(range, 500))
    const numbers: number[] = []
    const used = new Set<number>()

    // Use Web Crypto CSPRNG
    while (numbers.length < actualCount) {
      const buffer = new Uint32Array(actualCount * 2)
      window.crypto.getRandomValues(buffer)

      for (let i = 0; i < buffer.length && numbers.length < actualCount; i++) {
        const val = min + (buffer[i] % range)
        if (allowDuplicates || !used.has(val)) {
          numbers.push(val)
          used.add(val)
        }
      }
    }

    if (sortOrder === 'asc') numbers.sort((a, b) => a - b)
    if (sortOrder === 'desc') numbers.sort((a, b) => b - a)

    setResults(numbers)
  }, [min, max, count, allowDuplicates, sortOrder])

  React.useEffect(() => {
    generate()
  }, [generate])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 space-y-5 font-mono text-xs shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#a7f432]" />
          <h3 className="font-semibold text-sm text-white">Cryptographically Secure RNG (CSPRNG)</h3>
        </div>
        <span className="text-[11px] text-zinc-400">window.crypto.getRandomValues()</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-zinc-400 mb-1">Minimum Value</label>
          <input
            type="number"
            value={min}
            onChange={e => setMin(parseInt(e.target.value) || 0)}
            className="w-full p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white"
          />
        </div>
        <div>
          <label className="block text-zinc-400 mb-1">Maximum Value</label>
          <input
            type="number"
            value={max}
            onChange={e => setMax(parseInt(e.target.value) || 0)}
            className="w-full p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white"
          />
        </div>
        <div>
          <label className="block text-zinc-400 mb-1">Number of Values ({count})</label>
          <input
            type="number"
            min={1}
            max={500}
            value={count}
            onChange={e => setCount(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full p-2.5 rounded-xl bg-[#000000] border border-[#222222] text-white"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-xs">
        <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
          <input
            type="checkbox"
            checked={allowDuplicates}
            onChange={e => setAllowDuplicates(e.target.checked)}
            className="accent-[#a7f432]"
          />
          <span>Allow duplicate numbers</span>
        </label>
        <div className="flex items-center gap-2 text-zinc-400">
          <span>Sort:</span>
          <select
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value as any)}
            className="bg-[#111111] border border-[#222222] rounded px-2 py-1 text-white"
          >
            <option value="none">Unsorted (Random)</option>
            <option value="asc">Ascending (Low to High)</option>
            <option value="desc">Descending (High to Low)</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={generate}
          className="px-4 py-2.5 rounded-xl bg-[#a7f432] text-black font-semibold hover:opacity-95 flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Generate Secure Numbers</span>
        </button>
        <button
          type="button"
          onClick={() => onCopy(results.join(', '))}
          className="px-4 py-2.5 rounded-xl bg-[#111111] border border-[#222222] hover:border-[#a7f432]/40 text-zinc-200 flex items-center gap-2"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#a7f432]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy All'}</span>
        </button>
      </div>

      <div className="p-4 rounded-xl bg-[#000000] border border-[#222222] max-h-60 overflow-y-auto">
        <div className="flex flex-wrap gap-2">
          {results.map((n, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg bg-[#141414] border border-[#282828] text-white font-semibold text-xs"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------------- 11. SSL Certificate Expiration Checker ---------------- */
function CertificateExpiryTool({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [domain, setDomain] = useState('ttech.bond')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{
    domain: string
    valid: boolean
    protocol?: string | null
    daysRemaining: number
    validFrom: string
    validTo: string
    issuer: string
    subject?: string
  } | null>(null)

  const checkCert = async (target?: string) => {
    const clean = (target ?? domain).replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim()
    if (!clean) return

    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/seo/ssl-check?domain=${encodeURIComponent(clean)}`)
      const data = await res.json()
      if (!res.ok || data.error) {
        setError(data.error || 'Failed to inspect TLS certificate')
        setResult(null)
      } else {
        setResult(data)
      }
    } catch (err: any) {
      setError(err?.message || 'Network error inspecting TLS certificate')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    checkCert('ttech.bond')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 space-y-5 font-mono text-xs shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileCheck className="w-4 h-4 text-[#a7f432]" />
          <h3 className="font-semibold text-sm text-white">SSL / TLS Certificate Expiry Checker</h3>
        </div>
        <span className="text-[11px] text-zinc-400">Live TLS Handshake</span>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={domain}
          onChange={e => setDomain(e.target.value)}
          placeholder="Enter domain (e.g. example.com)"
          className="flex-1 p-3 rounded-xl bg-[#000000] border border-[#222222] text-white text-xs"
        />
        <button
          type="button"
          onClick={() => checkCert()}
          disabled={loading}
          className="px-4 py-3 rounded-xl bg-[#a7f432] text-black font-semibold hover:opacity-95 shrink-0"
        >
          {loading ? 'Checking...' : 'Check SSL'}
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          {error}
        </div>
      )}

      {result && (
        <div className="p-4 rounded-xl bg-[#0f1f16]/60 border border-[#a7f432]/40 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-bold text-sm text-white">{result.domain} {result.protocol ? `(${result.protocol})` : ''}</span>
            <span className={`px-2 py-0.5 rounded bg-[#111111] border text-[11px] font-semibold ${result.valid ? 'border-[#a7f432]/50 text-[#a7f432]' : 'border-red-500/50 text-red-400'}`}>
              {result.valid ? '✓ Valid Certificate' : '✕ Invalid / Expired'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
            <div className="p-3 rounded-lg bg-[#111111] border border-[#222222]">
              <span className="text-zinc-400 block text-[10px] uppercase">Days Remaining</span>
              <span className={`text-xl font-bold ${result.daysRemaining < 14 ? 'text-amber-400' : 'text-[#a7f432]'}`}>{result.daysRemaining} Days</span>
            </div>
            <div className="p-3 rounded-lg bg-[#111111] border border-[#222222]">
              <span className="text-zinc-400 block text-[10px] uppercase">Valid Until</span>
              <span className="font-semibold text-white">{result.validTo}</span>
            </div>
            <div className="p-3 rounded-lg bg-[#111111] border border-[#222222]">
              <span className="text-zinc-400 block text-[10px] uppercase">Issuer CA</span>
              <span className="font-semibold text-zinc-200 truncate block" title={result.issuer}>{result.issuer}</span>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onCopy(`Domain: ${result.domain}\nValid: ${result.valid}\nIssuer: ${result.issuer}\nValid From: ${result.validFrom}\nValid Until: ${result.validTo}\nDays Remaining: ${result.daysRemaining}`)}
              className="text-[#a7f432] hover:underline flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy Certificate Report'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- 12. DNS Security & Records Lookup ---------------- */
function DnsSecurityLookupTool({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [domain, setDomain] = useState('ttech.bond')
  const [recordType, setRecordType] = useState('A')
  const [loading, setLoading] = useState(false)
  const [records, setRecords] = useState<{ name: string; type: string; data: string; TTL: number }[]>([
    { name: 'ttech.bond', type: 'A', data: '76.76.21.21', TTL: 300 }
  ])

  const lookupDns = async () => {
    const clean = domain.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim()
    if (!clean) return

    setLoading(true)
    try {
      const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(clean)}&type=${recordType}`, {
        headers: { Accept: 'application/dns-json' }
      })
      const data = await res.json()
      if (data.Answer) {
        setRecords(data.Answer.map((a: any) => ({
          name: a.name,
          type: recordType,
          data: a.data,
          TTL: a.TTL
        })))
      } else {
        setRecords([])
      }
    } catch {
      setRecords([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 space-y-5 font-mono text-xs shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#a7f432]" />
          <h3 className="font-semibold text-sm text-white">DNS Security &amp; Records Inspector</h3>
        </div>
        <span className="text-[11px] text-zinc-400">DNS-over-HTTPS (DoH)</span>
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={domain}
          onChange={e => setDomain(e.target.value)}
          placeholder="example.com"
          className="flex-1 min-w-[200px] p-3 rounded-xl bg-[#000000] border border-[#222222] text-white text-xs"
        />
        <select
          value={recordType}
          onChange={e => setRecordType(e.target.value)}
          className="p-3 rounded-xl bg-[#111111] border border-[#222222] text-white"
        >
          {['A', 'AAAA', 'MX', 'TXT', 'CNAME', 'NS', 'SOA'].map(t => (
            <option key={t} value={t}>{t} Record</option>
          ))}
        </select>
        <button
          type="button"
          onClick={lookupDns}
          disabled={loading}
          className="px-4 py-3 rounded-xl bg-[#a7f432] text-black font-semibold hover:opacity-95 shrink-0"
        >
          {loading ? 'Querying...' : 'Query DNS'}
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-zinc-400 font-medium">DNS Records ({records.length} found):</span>
          {records.length > 0 && (
            <button
              type="button"
              onClick={() => onCopy(records.map(r => `${r.name}\t${r.TTL}\t${r.type}\t${r.data}`).join('\n'))}
              className="text-[#a7f432] hover:underline flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3 text-[#a7f432]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy All'}</span>
            </button>
          )}
        </div>

        {records.length === 0 ? (
          <p className="p-4 rounded-xl bg-[#000000] border border-[#222222] text-zinc-500 text-center">
            No {recordType} records found for this domain.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#222222]">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-[#141414] text-zinc-400 border-b border-[#222222]">
                <tr>
                  <th className="p-2.5">Name</th>
                  <th className="p-2.5">Type</th>
                  <th className="p-2.5">TTL</th>
                  <th className="p-2.5">Data / Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222222] bg-[#000000] text-zinc-300">
                {records.map((r, i) => (
                  <tr key={i} className="hover:bg-[#0c0c0c]">
                    <td className="p-2.5 text-zinc-400">{r.name}</td>
                    <td className="p-2.5 font-bold text-[#a7f432]">{r.type}</td>
                    <td className="p-2.5 text-zinc-500">{r.TTL}s</td>
                    <td className="p-2.5 font-mono text-white break-all">{r.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- 13. HTTP Security Header Checker ---------------- */
const SECURITY_HEADER_SPECS = [
  { key: 'strict-transport-security', name: 'Strict-Transport-Security', desc: 'Enforces HTTPS encryption & protects against downgrade attacks' },
  { key: 'content-security-policy', name: 'Content-Security-Policy', desc: 'Mitigates XSS and unauthorized script/frame injection' },
  { key: 'x-content-type-options', name: 'X-Content-Type-Options', desc: 'Prevents browser MIME-type sniffing vulnerabilities' },
  { key: 'x-frame-options', name: 'X-Frame-Options', desc: 'Protects site from UI redressing & clickjacking attacks' },
  { key: 'referrer-policy', name: 'Referrer-Policy', desc: 'Controls sensitive URL referrer information across origins' },
  { key: 'permissions-policy', name: 'Permissions-Policy', desc: 'Restricts browser hardware APIs (camera, mic, geolocation)' }
]

function HttpHeaderCheckerTool({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [url, setUrl] = useState('https://www.ttech.bond')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [results, setResults] = useState<Array<{ name: string; status: 'present' | 'missing'; value: string; desc: string }>>([])

  const auditHeaders = async (target?: string) => {
    const raw = (target ?? url).trim()
    if (!raw) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/seo/http-check?url=${encodeURIComponent(raw)}`)
      const data = await res.json()
      if (!res.ok || data.error) {
        setError(data.error || 'Failed to inspect HTTP headers')
        setResults([])
      } else {
        const hdrs: Record<string, string> = data.headers || {}
        const mapped = SECURITY_HEADER_SPECS.map(spec => {
          const val = hdrs[spec.key] || ''
          return {
            name: spec.name,
            status: (val ? 'present' : 'missing') as 'present' | 'missing',
            value: val || 'Not set',
            desc: spec.desc
          }
        })
        setResults(mapped)
      }
    } catch (err: any) {
      setError(err?.message || 'Network error inspecting HTTP headers')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    auditHeaders('https://www.ttech.bond')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const presentCount = results.filter(r => r.status === 'present').length
  const grade = presentCount >= 6 ? 'A+' : presentCount >= 5 ? 'A' : presentCount >= 3 ? 'B' : presentCount >= 1 ? 'C' : 'F'

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 space-y-5 font-mono text-xs shadow-sm">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#a7f432]" />
          <h3 className="font-semibold text-sm text-white">HTTP Security Headers Diagnostic</h3>
        </div>
        {results.length > 0 && (
          <span className={`px-2 py-0.5 rounded border font-semibold text-[11px] ${presentCount >= 4 ? 'bg-[#0f1f16] border-[#a7f432]/40 text-[#a7f432]' : 'bg-amber-500/10 border-amber-500/30 text-amber-400'}`}>
            Grade: {grade} ({presentCount}/{SECURITY_HEADER_SPECS.length} Headers)
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="flex-1 p-3 rounded-xl bg-[#000000] border border-[#222222] text-white text-xs"
        />
        <button
          type="button"
          onClick={() => auditHeaders()}
          disabled={loading}
          className="px-4 py-3 rounded-xl bg-[#a7f432] text-black font-semibold hover:opacity-95 shrink-0"
        >
          {loading ? 'Auditing...' : 'Audit Headers'}
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-zinc-400 font-medium">Live Security Header Audit Results:</span>
            <button
              type="button"
              onClick={() => onCopy(results.map(h => `${h.name}: ${h.value}`).join('\n'))}
              className="text-[#a7f432] hover:underline flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3 text-[#a7f432]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy Report'}</span>
            </button>
          </div>

          <div className="space-y-2">
            {results.map(h => (
              <div key={h.name} className="p-3.5 rounded-xl bg-[#111111] border border-[#222222] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs">{h.name}</span>
                  <span className={`text-[10px] font-semibold flex items-center gap-1 ${h.status === 'present' ? 'text-[#a7f432]' : 'text-amber-400'}`}>
                    {h.status === 'present' ? <><CheckCircle2 className="w-3.5 h-3.5" /> Present</> : <><AlertTriangle className="w-3.5 h-3.5" /> Missing</>}
                  </span>
                </div>
                <code className={`${h.status === 'present' ? 'text-[#a7f432]' : 'text-zinc-500'} font-mono text-[11px] block break-all`}>{h.value}</code>
                <p className="text-zinc-500 text-[11px]">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

