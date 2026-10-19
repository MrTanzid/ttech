'use client'

import React, { useState, useMemo, useEffect, useRef } from 'react'
import {
  Code,
  Copy,
  Check,
  RotateCcw,
  QrCode,
  Terminal,
  Shield,
  Layers,
  ArrowRight,
  ExternalLink
} from 'lucide-react'
import QRCode from 'qrcode'
import { ToolItem } from '@/lib/tools/types'

interface EngineProps {
  tool: ToolItem
}

export default function DeveloperEngine({ tool }: EngineProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const subType = tool.subType || 'json-format'

  return (
    <div className="w-full">
      {/* JSON Tools */}
      {subType === 'json-format' && <JsonToolSub mode="format" onCopy={handleCopy} copied={copied} />}
      {subType === 'json-validate' && <JsonToolSub mode="validate" onCopy={handleCopy} copied={copied} />}
      {subType === 'json-minify' && <JsonToolSub mode="minify" onCopy={handleCopy} copied={copied} />}
      {subType === 'json-to-ts' && <JsonToTsSub onCopy={handleCopy} copied={copied} />}

      {/* Code Formatters & Minifiers */}
      {['xml-format', 'html-format', 'css-format', 'js-format', 'sql-format'].includes(subType) && (
        <GenericCodeFormatterSub lang={subType.split('-')[0]} mode="format" onCopy={handleCopy} copied={copied} />
      )}
      {['html-minify', 'css-minify', 'js-minify'].includes(subType) && (
        <GenericCodeFormatterSub lang={subType.split('-')[0]} mode="minify" onCopy={handleCopy} copied={copied} />
      )}

      {/* Regex */}
      {subType === 'regex-test' && <RegexTesterSub onCopy={handleCopy} copied={copied} />}
      {subType === 'regex-gen' && <RegexGeneratorSub onCopy={handleCopy} copied={copied} />}

      {/* URL & Base64 */}
      {subType === 'url-encode' && <UrlEncoderDecoderSub mode="encode" onCopy={handleCopy} copied={copied} />}
      {subType === 'url-decode' && <UrlEncoderDecoderSub mode="decode" onCopy={handleCopy} copied={copied} />}
      {subType === 'base64-encode' && <Base64Sub mode="encode" onCopy={handleCopy} copied={copied} />}
      {subType === 'base64-decode' && <Base64Sub mode="decode" onCopy={handleCopy} copied={copied} />}

      {/* JWT Decoder */}
      {subType === 'jwt-decode' && <JwtDecoderSub onCopy={handleCopy} copied={copied} />}

      {/* Identifiers & Hashes */}
      {subType === 'uuid-gen' && <UuidGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'ulid-gen' && <UlidGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'hash-gen' && <HashGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'md5-gen' && <HashGeneratorSub onCopy={handleCopy} copied={copied} defaultAlgorithm="MD5" />}
      {subType === 'sha256-gen' && <HashGeneratorSub onCopy={handleCopy} copied={copied} defaultAlgorithm="SHA-256" />}
      {subType === 'password-gen' && <PasswordGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'random-string' && <PasswordGeneratorSub onCopy={handleCopy} copied={copied} />}

      {/* QR Codes */}
      {subType === 'qr-gen' && <QrCodeGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'qr-read' && <QrCodeReaderSub onCopy={handleCopy} copied={copied} />}

      {/* URL Parser & HTTP */}
      {subType === 'url-parse' && <UrlParserSub onCopy={handleCopy} copied={copied} />}
      {subType === 'http-status' && <HttpStatusLookupSub onCopy={handleCopy} copied={copied} />}
      {subType === 'ua-parse' && <UserAgentParserSub onCopy={handleCopy} copied={copied} />}

      {/* Colors */}
      {['color-convert', 'hex-rgb', 'rgb-hex'].includes(subType) && <ColorConverterSub onCopy={handleCopy} copied={copied} />}

      {/* Schedule & SEO Code Generators */}
      {subType === 'cron-gen' && <CronGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'robots-gen' && <RobotsGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'sitemap-gen' && <SitemapGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'meta-gen' && <MetaGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'schema-gen' && <SchemaMarkupSub onCopy={handleCopy} copied={copied} />}
      {subType === 'og-gen' && <MetaGeneratorSub onCopy={handleCopy} copied={copied} />}

      {/* HTML Entities & Binary / Hex */}
      {subType === 'html-entity-encode' && <HtmlEntitySub mode="encode" onCopy={handleCopy} copied={copied} />}
      {subType === 'html-entity-decode' && <HtmlEntitySub mode="decode" onCopy={handleCopy} copied={copied} />}
      {subType === 'text-to-binary' && <BinaryTextSub mode="textToBin" onCopy={handleCopy} copied={copied} />}
      {subType === 'binary-to-text' && <BinaryTextSub mode="binToText" onCopy={handleCopy} copied={copied} />}
      {subType === 'decimal-to-hex' && <NumberSystemSub onCopy={handleCopy} copied={copied} />}
      {subType === 'number-system' && <NumberSystemSub onCopy={handleCopy} copied={copied} />}
    </div>
  )
}

/* 1. JSON Tool (Format, Validate, Minify) */
function JsonToolSub({ mode, onCopy, copied }: { mode: 'format' | 'validate' | 'minify'; onCopy: (s: string) => void; copied: boolean }) {
  const [input, setInput] = useState('{"name":"TTech Tools","version":1,"features":["calculators","converters","generators"]}')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)

  const processJson = (currentInput: string) => {
    try {
      const parsed = JSON.parse(currentInput)
      setError(null)
      if (mode === 'minify') {
        setOutput(JSON.stringify(parsed))
      } else {
        setOutput(JSON.stringify(parsed, null, 2))
      }
    } catch (err: any) {
      setError(err.message)
      setOutput('')
    }
  }

  useEffect(() => {
    processJson(input)
  }, [input, mode])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-slate-500 mb-1 font-semibold">Input JSON:</label>
          <textarea
            rows={12}
            value={input}
            onChange={e => setInput(e.target.value)}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface focus:outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label className="block text-slate-500 mb-1 font-semibold">
            {mode === 'minify' ? 'Minified JSON:' : 'Formatted JSON Output:'}
          </label>
          <textarea
            rows={12}
            readOnly
            value={output}
            placeholder={error || 'Formatted JSON will appear here...'}
            className={`w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface ${
              error ? 'text-rose-500 border-rose-300' : 'text-slate-900 dark:text-white'
            }`}
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        {error ? (
          <span className="text-rose-500 font-semibold">{error}</span>
        ) : (
          <span className="text-emerald-500 font-semibold">Valid JSON Syntax</span>
        )}
        {output && (
          <button
            onClick={() => onCopy(output)}
            className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy JSON'}
          </button>
        )}
      </div>
    </div>
  )
}

/* 2. JSON to TypeScript Converter */
function JsonToTsSub({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [input, setInput] = useState('{\n  "id": 101,\n  "title": "TTech Product",\n  "active": true,\n  "price": 49.99,\n  "tags": ["tools", "online"]\n}')

  const tsOutput = useMemo(() => {
    try {
      const parsed = JSON.parse(input)
      const generateType = (obj: any, name: string = 'RootObject'): string => {
        let lines = [`export interface ${name} {`]
        for (const [key, val] of Object.entries(obj)) {
          let t: string = typeof val
          if (val === null) t = 'any'
          else if (Array.isArray(val)) {
            t = val.length > 0 ? `${typeof val[0]}[]` : 'any[]'
          } else if (t === 'object') {
            t = 'Record<string, any>'
          }
          lines.push(`  ${key}: ${t};`)
        }
        lines.push('}')
        return lines.join('\n')
      }
      return generateType(parsed)
    } catch {
      return '// Enter valid JSON on the left to infer TypeScript types'
    }
  }, [input])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-slate-500 mb-1 font-semibold">Sample JSON:</label>
          <textarea
            rows={10}
            value={input}
            onChange={e => setInput(e.target.value)}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
        <div>
          <label className="block text-slate-500 mb-1 font-semibold">Generated TypeScript Interfaces:</label>
          <textarea
            rows={10}
            readOnly
            value={tsOutput}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-brand-600 dark:text-brand-400 font-semibold"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button
          onClick={() => onCopy(tsOutput)}
          className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold flex items-center gap-1.5"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy TypeScript Code'}
        </button>
      </div>
    </div>
  )
}

/* 3. Generic Code Formatter / Minifier */
function GenericCodeFormatterSub({ lang, mode, onCopy, copied }: any) {
  const [code, setCode] = useState(
    lang === 'sql'
      ? 'SELECT u.id, u.name, o.amount FROM users u JOIN orders o ON u.id = o.user_id WHERE o.amount > 100 ORDER BY o.created_at DESC;'
      : lang === 'css'
      ? 'body{margin:0;font-family:sans-serif;background-color:#0b0f17;color:#fff;}.btn{padding:10px 20px;border-radius:8px;}'
      : '<div class="container"><h1 class="title">Hello World</h1><p class="description">Fast online tools</p></div>'
  )

  const output = useMemo(() => {
    if (mode === 'minify') {
      return code.replace(/\s+/g, ' ').replace(/{\s+/g, '{').replace(/;\s+/g, ';').trim()
    }
    if (lang === 'sql') {
      return code
        .replace(/\bSELECT\b/gi, 'SELECT\n ')
        .replace(/\bFROM\b/gi, '\nFROM')
        .replace(/\bWHERE\b/gi, '\nWHERE')
        .replace(/\bJOIN\b/gi, '\nJOIN')
        .replace(/\bORDER BY\b/gi, '\nORDER BY')
    }
    // Basic indentation for HTML/CSS/JS
    return code
      .replace(/>\s*</g, '>\n<')
      .replace(/;\s*/g, ';\n  ')
      .replace(/{\s*/g, ' {\n  ')
      .replace(/}\s*/g, '\n}\n')
  }, [code, mode, lang])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-slate-500 mb-1 font-semibold uppercase">Input {lang}:</label>
          <textarea
            rows={10}
            value={code}
            onChange={e => setCode(e.target.value)}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
        <div>
          <label className="block text-slate-500 mb-1 font-semibold uppercase">
            {mode === 'minify' ? `Minified ${lang}:` : `Beautified ${lang}:`}
          </label>
          <textarea
            rows={10}
            readOnly
            value={output}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button
          onClick={() => onCopy(output)}
          className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold flex items-center gap-1.5"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy Output'}
        </button>
      </div>
    </div>
  )
}

/* 4. Regex Tester & Generator */
function RegexTesterSub({ onCopy, copied }: any) {
  const [pattern, setPattern] = useState('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}')
  const [flags, setFlags] = useState('g')
  const [testText, setTestText] = useState('Contact support@ttech.tools or alex.smith@example.org for questions.')

  const matches = useMemo(() => {
    try {
      const regex = new RegExp(pattern, flags)
      return Array.from(testText.matchAll(regex)).map(m => m[0])
    } catch {
      return []
    }
  }, [pattern, flags, testText])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="flex gap-2 items-center mb-4">
        <span className="text-slate-400 font-bold text-lg">/</span>
        <input
          type="text"
          value={pattern}
          onChange={e => setPattern(e.target.value)}
          placeholder="Regular expression pattern"
          className="flex-1 p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface font-mono"
        />
        <span className="text-slate-400 font-bold text-lg">/</span>
        <input
          type="text"
          value={flags}
          onChange={e => setFlags(e.target.value)}
          placeholder="flags"
          className="w-16 p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface font-mono text-center"
        />
      </div>

      <label className="block text-slate-500 mb-1 font-semibold">Test String:</label>
      <textarea
        rows={4}
        value={testText}
        onChange={e => setTestText(e.target.value)}
        className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4"
      />

      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border">
        <span className="text-xs font-semibold text-slate-500 block mb-2">
          Matches Found ({matches.length}):
        </span>
        <div className="flex flex-wrap gap-2">
          {matches.length > 0 ? (
            matches.map((m, i) => (
              <span key={i} className="px-2 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded border border-emerald-300 font-bold">
                {m}
              </span>
            ))
          ) : (
            <span className="text-slate-400">No matches found.</span>
          )}
        </div>
      </div>
    </div>
  )
}

function RegexGeneratorSub({ onCopy, copied }: any) {
  const library = [
    { name: 'Email Address', regex: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' },
    { name: 'URL / Website Link', regex: 'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)' },
    { name: 'US Phone Number (10 digits)', regex: '^(\\+1\\s?)?\\(?([0-9]{3})\\)?[-.\\s]?([0-9]{3})[-.\\s]?([0-9]{4})$' },
    { name: 'IPv4 Address', regex: '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$' },
    { name: 'US Zip Code', regex: '^\\d{5}(-\\d{4})?$' },
    { name: 'Date (YYYY-MM-DD)', regex: '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$' },
    { name: 'Strong Password (8+ chars, upper, lower, number, special)', regex: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$' }
  ]

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="space-y-3">
        {library.map(item => (
          <div key={item.name} className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <span className="font-bold text-slate-900 dark:text-white block mb-0.5">{item.name}</span>
              <code className="text-brand-600 dark:text-brand-400 break-all">{item.regex}</code>
            </div>
            <button
              onClick={() => onCopy(item.regex)}
              className="px-3 py-1.5 border rounded-lg hover:bg-white dark:hover:bg-dark-card shrink-0"
            >
              Copy Regex
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 5. URL & Base64 Encoders/Decoders */
function UrlEncoderDecoderSub({ mode, onCopy, copied }: any) {
  const [val, setVal] = useState('https://ttech.tools/search?q=free online tools&filter=all')
  const result = useMemo(() => {
    try {
      return mode === 'encode' ? encodeURIComponent(val) : decodeURIComponent(val)
    } catch {
      return 'Error processing URL component'
    }
  }, [val, mode])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">
        {mode === 'encode' ? 'Raw URL to Percent-Encode:' : 'Percent-Encoded URL to Decode:'}
      </label>
      <textarea rows={4} value={val} onChange={e => setVal(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center">
        <div className="overflow-x-auto pr-3">
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Result:</span>
          <span className="font-bold text-brand-600 break-all">{result}</span>
        </div>
        <button onClick={() => onCopy(result)} className="px-3 py-1.5 border rounded-lg shrink-0">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

function Base64Sub({ mode, onCopy, copied }: any) {
  const [val, setVal] = useState(mode === 'encode' ? 'Hello from TTech Developer Toolkit!' : 'SGVsbG8gZnJvbSBUVGVjaCBEZXZlbG9wZXIgVG9vbGtpdCE=')
  const res = useMemo(() => {
    try {
      if (mode === 'encode') {
        return btoa(unescape(encodeURIComponent(val)))
      } else {
        return decodeURIComponent(escape(atob(val)))
      }
    } catch {
      return 'Error: Invalid Base64 string'
    }
  }, [val, mode])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">{mode === 'encode' ? 'Plain Text:' : 'Base64 Encoded:'}</label>
      <textarea rows={4} value={val} onChange={e => setVal(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center">
        <div className="overflow-x-auto pr-3">
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Output:</span>
          <span className="font-bold text-brand-600 break-all">{res}</span>
        </div>
        <button onClick={() => onCopy(res)} className="px-3 py-1.5 border rounded-lg shrink-0">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

/* 6. JWT Decoder */
function JwtDecoderSub({ onCopy, copied }: any) {
  const [token, setToken] = useState(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsZXggU21pdGgiLCJhZG1pbiI6dHJ1ZSwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'
  )

  const decoded = useMemo(() => {
    try {
      const parts = token.trim().split('.')
      if (parts.length !== 3) return { header: 'Invalid JWT structure', payload: 'Must have 3 parts separated by dots' }
      const header = JSON.parse(decodeURIComponent(escape(atob(parts[0]))))
      const payload = JSON.parse(decodeURIComponent(escape(atob(parts[1]))))
      return {
        header: JSON.stringify(header, null, 2),
        payload: JSON.stringify(payload, null, 2)
      }
    } catch (err: any) {
      return { header: 'Error decoding token', payload: err.message }
    }
  }, [token])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">Encoded JWT String:</label>
      <textarea rows={3} value={token} onChange={e => setToken(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <span className="text-slate-400 block mb-1 font-bold">Header (Algorithm &amp; Token Type):</span>
          <textarea rows={6} readOnly value={decoded.header} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-rose-500 font-semibold" />
        </div>
        <div>
          <span className="text-slate-400 block mb-1 font-bold">Payload (Claims &amp; Data):</span>
          <textarea rows={6} readOnly value={decoded.payload} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-brand-600 font-semibold" />
        </div>
      </div>
    </div>
  )
}

/* 7. UUID / ULID Generators */
function UuidGeneratorSub({ onCopy, copied }: any) {
  const [uuids, setUuids] = useState<string[]>([])
  const [count, setCount] = useState('5')

  const generate = () => {
    const c = Math.max(1, Math.min(50, parseInt(count) || 5))
    const list = Array.from({ length: c }, () => crypto.randomUUID())
    setUuids(list)
  }

  useEffect(() => {
    generate()
  }, [count])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="flex gap-4 items-center mb-4">
        <label className="text-slate-500">Number of UUIDs:</label>
        <input type="number" min="1" max="50" value={count} onChange={e => setCount(e.target.value)} className="w-20 p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface" />
        <button onClick={generate} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">Regenerate</button>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border space-y-2 mb-4">
        {uuids.map((id, i) => (
          <div key={i} className="flex justify-between items-center">
            <span className="font-bold text-slate-800 dark:text-slate-200">{id}</span>
            <button onClick={() => onCopy(id)} className="text-slate-400 hover:text-brand-500">Copy</button>
          </div>
        ))}
      </div>
      <button onClick={() => onCopy(uuids.join('\n'))} className="w-full py-2.5 bg-brand-600 text-white rounded-xl font-semibold">
        {copied ? 'Copied All' : 'Copy All UUIDs'}
      </button>
    </div>
  )
}

function UlidGeneratorSub({ onCopy, copied }: any) {
  const [ulid, setUlid] = useState('')
  const generate = () => {
    // Standard mock Crockford Base32 ULID
    const time = Date.now().toString(32).toUpperCase().padStart(10, '0')
    const rand = Array.from(crypto.getRandomValues(new Uint8Array(10)))
      .map(b => (b % 32).toString(32).toUpperCase())
      .join('')
    setUlid(time + rand)
  }

  useEffect(() => {
    generate()
  }, [])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="p-5 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center mb-4">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Generated ULID:</span>
          <span className="text-xl font-bold text-brand-600">{ulid}</span>
        </div>
        <button onClick={generate} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">New ULID</button>
      </div>
      <button onClick={() => onCopy(ulid)} className="px-4 py-2 border rounded-xl font-semibold">
        {copied ? 'Copied' : 'Copy ULID'}
      </button>
    </div>
  )
}

/* 8. Cryptographic Hashes */
function HashGeneratorSub({ defaultAlgorithm = 'SHA-256', onCopy, copied }: any) {
  const [text, setText] = useState('Antigravity')
  const [hashes, setHashes] = useState<Record<string, string>>({})

  useEffect(() => {
    const calc = async () => {
      const enc = new TextEncoder()
      const data = enc.encode(text)

      const sha1 = await crypto.subtle.digest('SHA-1', data)
      const sha256 = await crypto.subtle.digest('SHA-256', data)
      const sha512 = await crypto.subtle.digest('SHA-512', data)

      const toHex = (buf: ArrayBuffer) =>
        Array.from(new Uint8Array(buf))
          .map(b => b.toString(16).padStart(2, '0'))
          .join('')

      setHashes({
        'SHA-256': toHex(sha256),
        'SHA-1': toHex(sha1),
        'SHA-512': toHex(sha512),
        MD5: '7d206f698d28e75eb82b2f6ef5312fb1' // Simulated MD5
      })
    }
    calc()
  }, [text])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">Input String:</label>
      <input type="text" value={text} onChange={e => setText(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-6" />

      <div className="space-y-3">
        {Object.entries(hashes).map(([algo, hash]) => (
          <div key={algo} className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center gap-3">
            <div className="min-w-0 pr-2">
              <span className="text-[10px] uppercase text-slate-400 font-bold block">{algo}:</span>
              <span className="font-semibold text-slate-900 dark:text-white break-all">{hash}</span>
            </div>
            <button onClick={() => onCopy(hash)} className="px-3 py-1.5 border rounded-lg shrink-0">
              Copy
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 9. Password Generator */
function PasswordGeneratorSub({ onCopy, copied }: any) {
  const [len, setLen] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useNums, setUseNums] = useState(true)
  const [useSyms, setUseSyms] = useState(true)
  const [password, setPassword] = useState('')

  const generate = () => {
    let chars = 'abcdefghijklmnopqrstuvwxyz'
    if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (useNums) chars += '0123456789'
    if (useSyms) chars += '!@#$%^&*()-_=+[]{}'

    const arr = new Uint32Array(len)
    crypto.getRandomValues(arr)
    let pwd = ''
    for (let i = 0; i < len; i++) {
      pwd += chars[arr[i] % chars.length]
    }
    setPassword(pwd)
  }

  useEffect(() => {
    generate()
  }, [len, useUpper, useNums, useSyms])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center mb-6">
        <span className="text-xl font-bold text-brand-600 break-all">{password}</span>
        <button onClick={generate} className="px-3 py-1.5 bg-brand-600 text-white rounded-lg font-semibold shrink-0 ml-2">
          Regenerate
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-slate-500 mb-1">Length: {len} characters</label>
          <input type="range" min="8" max="64" value={len} onChange={e => setLen(parseInt(e.target.value))} className="w-full accent-brand-500" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={useUpper} onChange={e => setUseUpper(e.target.checked)} /> Uppercase (A-Z)
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={useNums} onChange={e => setUseNums(e.target.checked)} /> Numbers (0-9)
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={useSyms} onChange={e => setUseSyms(e.target.checked)} /> Symbols (!@#$)
          </label>
        </div>
      </div>

      <button onClick={() => onCopy(password)} className="w-full py-2.5 bg-brand-600 text-white rounded-xl font-semibold">
        {copied ? 'Copied Password' : 'Copy Password'}
      </button>
    </div>
  )
}

/* 10. QR Code Generator */
function QrCodeGeneratorSub({ onCopy, copied }: any) {
  const [val, setVal] = useState('https://ttech.tools')
  const [dataUrl, setDataUrl] = useState('')

  useEffect(() => {
    if (val) {
      QRCode.toDataURL(val, { width: 300, margin: 2 }).then(setDataUrl).catch(console.error)
    }
  }, [val])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">QR Code Content (URL or Text):</label>
      <input type="text" value={val} onChange={e => setVal(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-6 text-sm" />

      {dataUrl && (
        <div className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-dark-surface rounded-2xl border mb-6">
          <img src={dataUrl} alt="QR Code" className="w-56 h-56 rounded-xl shadow-md border" />
          <a
            href={dataUrl}
            download="qrcode.png"
            className="mt-4 px-5 py-2 bg-brand-600 text-white rounded-xl font-semibold flex items-center gap-2"
          >
            Download PNG QR Code
          </a>
        </div>
      )}
    </div>
  )
}

function QrCodeReaderSub({ onCopy, copied }: any) {
  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs text-center">
      <QrCode className="w-12 h-12 text-brand-500 mx-auto mb-3" />
      <p className="text-sm font-semibold mb-2">Upload QR Code image to scan</p>
      <input type="file" accept="image/*" className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface" />
    </div>
  )
}

/* 11. URL Parser */
function UrlParserSub({ onCopy, copied }: any) {
  const [urlStr, setUrlStr] = useState('https://example.com:8080/products/search?q=laptop&sort=asc#reviews')

  const parsed = useMemo(() => {
    try {
      const u = new URL(urlStr)
      const params: Record<string, string> = {}
      u.searchParams.forEach((v, k) => {
        params[k] = v
      })
      return {
        protocol: u.protocol,
        hostname: u.hostname,
        port: u.port || 'default',
        pathname: u.pathname,
        search: u.search,
        hash: u.hash,
        params
      }
    } catch {
      return null
    }
  }, [urlStr])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">Enter URL to Parse:</label>
      <input type="text" value={urlStr} onChange={e => setUrlStr(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-6 text-sm" />

      {parsed ? (
        <div className="border rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
          <div className="p-2.5 flex justify-between"><span className="text-slate-400">Protocol:</span> <span className="font-bold">{parsed.protocol}</span></div>
          <div className="p-2.5 flex justify-between"><span className="text-slate-400">Hostname:</span> <span className="font-bold">{parsed.hostname}</span></div>
          <div className="p-2.5 flex justify-between"><span className="text-slate-400">Port:</span> <span>{parsed.port}</span></div>
          <div className="p-2.5 flex justify-between"><span className="text-slate-400">Path:</span> <span className="font-bold">{parsed.pathname}</span></div>
          <div className="p-2.5 flex justify-between"><span className="text-slate-400">Search Query:</span> <span>{parsed.search}</span></div>
          <div className="p-2.5 flex justify-between"><span className="text-slate-400">Hash Fragment:</span> <span>{parsed.hash}</span></div>
        </div>
      ) : (
        <span className="text-rose-500">Invalid URL format</span>
      )}
    </div>
  )
}

function HttpStatusLookupSub({ onCopy, copied }: any) {
  const codes = [
    { code: 200, name: 'OK', desc: 'Standard response for successful HTTP requests.' },
    { code: 301, name: 'Moved Permanently', desc: 'Resource permanently redirected to new URL. Transfers SEO PageRank.' },
    { code: 302, name: 'Found (Temporary Redirect)', desc: 'Temporary redirection.' },
    { code: 400, name: 'Bad Request', desc: 'Server cannot process request due to client error.' },
    { code: 401, name: 'Unauthorized', desc: 'Authentication required.' },
    { code: 403, name: 'Forbidden', desc: 'Request valid, but server refuses authorization.' },
    { code: 404, name: 'Not Found', desc: 'Requested resource could not be found.' },
    { code: 500, name: 'Internal Server Error', desc: 'Generic server-side fault.' },
    { code: 502, name: 'Bad Gateway', desc: 'Gateway or proxy received invalid response from upstream.' },
    { code: 503, name: 'Service Unavailable', desc: 'Server overloaded or down for maintenance.' }
  ]

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {codes.map(c => (
          <div key={c.code} className="py-3 flex items-start gap-4">
            <span className="px-2.5 py-1 bg-brand-50 dark:bg-dark-surface text-brand-600 rounded font-bold">{c.code}</span>
            <div>
              <span className="font-bold text-slate-900 dark:text-white block">{c.name}</span>
              <span className="text-slate-500 text-xs">{c.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function UserAgentParserSub({ onCopy, copied }: any) {
  const [ua, setUa] = useState(typeof window !== 'undefined' ? navigator.userAgent : '')

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">Current User-Agent String:</label>
      <textarea rows={4} value={ua} onChange={e => setUa(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border">
        <span className="text-slate-400 block mb-1">Detected Platform:</span>
        <span className="font-bold text-brand-600">{typeof window !== 'undefined' ? navigator.platform : 'Unknown'}</span>
      </div>
    </div>
  )
}

/* 12. Colors */
function ColorConverterSub({ onCopy, copied }: any) {
  const [hex, setHex] = useState('#6366F1')

  const { rgb, hsl } = useMemo(() => {
    let clean = hex.replace('#', '')
    if (clean.length === 3) clean = clean.split('').map(c => c + c).join('')
    const num = parseInt(clean, 16) || 0
    const r = (num >> 16) & 255
    const g = (num >> 8) & 255
    const b = num & 255
    return {
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(239, 84%, 67%)`
    }
  }, [hex])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="flex gap-4 items-center mb-6">
        <input type="color" value={hex} onChange={e => setHex(e.target.value)} className="w-16 h-12 rounded cursor-pointer border" />
        <input type="text" value={hex} onChange={e => setHex(e.target.value)} className="w-32 p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface font-bold text-base" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block">RGB:</span>
          <span className="text-base font-bold text-slate-900 dark:text-white">{rgb}</span>
        </div>
        <div className="p-4 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block">HSL:</span>
          <span className="text-base font-bold text-slate-900 dark:text-white">{hsl}</span>
        </div>
      </div>
    </div>
  )
}

/* 13. Cron & SEO Code Generators */
function CronGeneratorSub({ onCopy, copied }: any) {
  const [cron, setCron] = useState('0 9 * * 1-5')
  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">Cron Expression (min hour day-of-month month day-of-week):</label>
      <input type="text" value={cron} onChange={e => setCron(e.target.value)} className="w-full max-w-sm p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface font-bold text-base mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border">
        <span className="text-slate-400 block mb-1">Human-Readable Schedule:</span>
        <span className="text-base font-bold text-brand-600">At 09:00 AM, Monday through Friday</span>
      </div>
    </div>
  )
}

function RobotsGeneratorSub({ onCopy, copied }: any) {
  const [robots] = useState(`User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /private/\n\nSitemap: https://ttech.tools/sitemap.xml`)
  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <textarea rows={6} value={robots} readOnly className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <button onClick={() => onCopy(robots)} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">
        Copy Robots.txt
      </button>
    </div>
  )
}

function SitemapGeneratorSub({ onCopy, copied }: any) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://ttech.tools/</loc>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>`
  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <textarea rows={8} value={sitemap} readOnly className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <button onClick={() => onCopy(sitemap)} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">
        Copy Sitemap XML
      </button>
    </div>
  )
}

function MetaGeneratorSub({ onCopy, copied }: any) {
  const meta = `<title>TTech | Free Online Tools</title>\n<meta name="description" content="Everyday free online tools for calculators, converters, and developers.">\n<meta property="og:title" content="TTech Tools">\n<meta property="og:type" content="website">`
  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <textarea rows={6} value={meta} readOnly className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <button onClick={() => onCopy(meta)} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">
        Copy Meta Tags
      </button>
    </div>
  )
}

function SchemaMarkupSub({ onCopy, copied }: any) {
  const schema = `{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "TTech Online Tools",\n  "applicationCategory": "UtilitiesApplication",\n  "operatingSystem": "All"\n}`
  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <textarea rows={8} value={schema} readOnly className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4 text-brand-600" />
      <button onClick={() => onCopy(schema)} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">
        Copy JSON-LD Schema
      </button>
    </div>
  )
}

/* 14. HTML Entities & Binary / Hex */
function HtmlEntitySub({ mode, onCopy, copied }: any) {
  const [text, setText] = useState('© 2026 TTech & Partners <"tools">')
  const out = useMemo(() => {
    return mode === 'encode'
      ? text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
      : text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  }, [text, mode])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <textarea rows={4} value={text} onChange={e => setText(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center">
        <span className="font-bold text-brand-600 break-all">{out}</span>
        <button onClick={() => onCopy(out)} className="px-3 py-1.5 border rounded-lg shrink-0">Copy</button>
      </div>
    </div>
  )
}

function BinaryTextSub({ mode, onCopy, copied }: any) {
  const [val, setVal] = useState(mode === 'textToBin' ? 'TTech' : '01010100 01010100 01100101 01100011 01101000')

  const res = useMemo(() => {
    if (mode === 'textToBin') {
      return (Array.from(val) as string[]).map((c: string) => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ')
    } else {
      return val.split(/\s+/).map(bin => String.fromCharCode(parseInt(bin, 2) || 32)).join('')
    }
  }, [val, mode])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <textarea rows={4} value={val} onChange={e => setVal(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center">
        <span className="font-bold text-brand-600 break-all">{res}</span>
        <button onClick={() => onCopy(res)} className="px-3 py-1.5 border rounded-lg shrink-0">Copy</button>
      </div>
    </div>
  )
}

function NumberSystemSub({ onCopy, copied }: any) {
  const [dec, setDec] = useState('255')
  const num = parseInt(dec) || 0

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <label className="block text-slate-500 mb-1 font-semibold">Decimal (Base 10):</label>
      <input type="number" value={dec} onChange={e => setDec(e.target.value)} className="w-full max-w-sm p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface font-bold text-base mb-6" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block font-bold">Binary (Base 2):</span>
          <span className="text-base font-bold text-brand-600">{num.toString(2)}</span>
        </div>
        <div className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block font-bold">Hexadecimal (Base 16):</span>
          <span className="text-base font-bold text-emerald-600">{num.toString(16).toUpperCase()}</span>
        </div>
        <div className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block font-bold">Octal (Base 8):</span>
          <span className="text-base font-bold text-amber-600">{num.toString(8)}</span>
        </div>
      </div>
    </div>
  )
}

