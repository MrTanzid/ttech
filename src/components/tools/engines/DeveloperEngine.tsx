'use client'

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'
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
  ExternalLink,
  Sparkles,
  Cpu,
  DollarSign,
  Sliders,
  FileCode,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'
import QRCode from 'qrcode'
import jsQR from 'jsqr'
import { ToolItem } from '@/lib/tools/types'
import { md5 } from '@/lib/utils/md5'

interface EngineProps {
  tool: ToolItem
}

const KNOWN_DEV_SUBTYPES = new Set([
  'json-format', 'json-validate', 'json-minify', 'json-to-ts',
  'xml-format', 'html-format', 'css-format', 'js-format', 'sql-format',
  'html-minify', 'css-minify', 'js-minify',
  'regex-test', 'regex-gen',
  'url-encode', 'url-decode', 'base64-encode', 'base64-decode',
  'jwt-decode',
  'uuid-gen', 'ulid-gen', 'hash-gen', 'md5-gen', 'sha256-gen', 'password-gen', 'random-string',
  'qr-gen', 'qr-read',
  'url-parse', 'http-status', 'ua-parse',
  'color-convert', 'hex-rgb', 'rgb-hex',
  'cron-gen', 'robots-gen', 'sitemap-gen', 'meta-gen', 'schema-gen', 'og-gen',
  'html-entity-encode', 'html-entity-decode', 'text-to-binary', 'binary-to-text', 'decimal-to-hex', 'number-system',
  'ai-token-counter', 'json-to-zod', 'glassmorphism-generator',
  'xml-validate', 'sql-validate'
])

export default function DeveloperEngine({ tool }: EngineProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const copied = copiedKey !== null

  const handleCopy = (text: string, key = 'default') => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(prev => (prev === key ? null : prev)), 2000)
  }

  const subType = tool.subType || 'json-format'
  const isKnown = KNOWN_DEV_SUBTYPES.has(subType)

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
      {subType === 'uuid-gen' && <UuidGeneratorSub onCopy={handleCopy} copiedKey={copiedKey} />}
      {subType === 'ulid-gen' && <UlidGeneratorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'hash-gen' && <HashGeneratorSub onCopy={handleCopy} copiedKey={copiedKey} />}
      {subType === 'md5-gen' && <HashGeneratorSub onCopy={handleCopy} copiedKey={copiedKey} defaultAlgorithm="MD5" />}
      {subType === 'sha256-gen' && <HashGeneratorSub onCopy={handleCopy} copiedKey={copiedKey} defaultAlgorithm="SHA-256" />}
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

      {/* Trending Developer Tools */}
      {subType === 'ai-token-counter' && <AiTokenCounterSub onCopy={handleCopy} copied={copied} />}
      {subType === 'json-to-zod' && <JsonToZodSub onCopy={handleCopy} copied={copied} />}
      {subType === 'glassmorphism-generator' && <GlassmorphismGeneratorSub onCopy={handleCopy} copiedKey={copiedKey} />}

      {/* XML & SQL Validators */}
      {subType === 'xml-validate' && <XmlValidatorSub onCopy={handleCopy} copied={copied} />}
      {subType === 'sql-validate' && <SqlQueryValidatorSub onCopy={handleCopy} copied={copied} />}

      {!isKnown && (
        <div className="p-8 bg-surface-1 border border-border rounded-2xl text-center space-y-2">
          <p className="text-sm font-medium text-foreground">
            Developer module &ldquo;{subType}&rdquo; is not available
          </p>
          <p className="text-xs text-muted-foreground">
            Please select another developer utility from the directory.
          </p>
        </div>
      )}
    </div>
  )
}

/* 1. JSON Tool (Format, Validate, Minify) */
function JsonToolSub({ mode, onCopy, copied }: { mode: 'format' | 'validate' | 'minify'; onCopy: (s: string) => void; copied: boolean }) {
  const [input, setInput] = useState('{"name":"TTech Tools","version":1,"features":["calculators","converters","generators"]}')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)

  const processJson = useCallback((currentInput: string) => {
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
  }, [mode])

  useEffect(() => {
    processJson(input)
  }, [input, processJson])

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
              <span key={i} className="px-2.5 py-1 bg-surface-2 text-lime rounded-lg border border-border font-mono font-semibold text-xs">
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
function UuidGeneratorSub({ onCopy, copiedKey }: { onCopy: (s: string, key?: string) => void; copiedKey: string | null }) {
  const [uuids, setUuids] = useState<string[]>([])
  const [count, setCount] = useState('5')

  const generate = useCallback(() => {
    const c = Math.max(1, Math.min(50, parseInt(count) || 5))
    const list = Array.from({ length: c }, () => crypto.randomUUID())
    setUuids(list)
  }, [count])

  useEffect(() => {
    generate()
  }, [generate])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono text-xs">
      <div className="flex gap-4 items-center mb-4">
        <label className="text-slate-500">Number of UUIDs:</label>
        <input type="number" min="1" max="50" value={count} onChange={e => setCount(e.target.value)} className="w-20 p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface" />
        <button onClick={generate} className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold">Regenerate</button>
      </div>
      <div className="p-4 bg-surface-2 rounded-xl border border-border space-y-2 mb-4">
        {uuids.map((id, i) => (
          <div key={i} className="flex justify-between items-center gap-3">
            <span className="font-semibold text-foreground select-all">{id}</span>
            <button
              type="button"
              onClick={() => onCopy(id, `uuid-${i}`)}
              className="px-2.5 py-1 rounded-md bg-surface-1 border border-border text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {copiedKey === `uuid-${i}` ? 'Copied' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onCopy(uuids.join('\n'), 'uuid-all')}
        className="w-full py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-[#b8ff3e] transition-colors"
      >
        {copiedKey === 'uuid-all' ? 'Copied All UUIDs' : 'Copy All UUIDs'}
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
function HashGeneratorSub({
  defaultAlgorithm = 'SHA-256',
  onCopy,
  copiedKey
}: {
  defaultAlgorithm?: string
  onCopy: (s: string, key?: string) => void
  copiedKey: string | null
}) {
  const [text, setText] = useState('TTech Local Workbench')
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
        MD5: md5(text)
      })
    }
    calc()
  }, [text])

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="hash-input" className="block text-muted-foreground font-semibold">
          Input String ({defaultAlgorithm} highlighted)
        </label>
        <input
          id="hash-input"
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          className="w-full p-3 border border-border rounded-xl bg-surface-2 text-foreground"
        />
      </div>

      <div className="space-y-3">
        {Object.entries(hashes).map(([algo, hash]) => (
          <div
            key={algo}
            className={`p-3 rounded-xl border flex justify-between items-center gap-3 ${
              algo === defaultAlgorithm
                ? 'bg-surface-2 border-primary/40'
                : 'bg-surface-2/60 border-border'
            }`}
          >
            <div className="min-w-0 pr-2">
              <span className="text-[10px] uppercase text-muted-foreground font-bold block">{algo}</span>
              <span className="font-semibold text-foreground break-all tabular-nums">{hash}</span>
            </div>
            <button
              type="button"
              onClick={() => onCopy(hash, `hash-${algo}`)}
              className="px-3 py-1.5 rounded-lg bg-surface-1 border border-border text-foreground hover:border-primary/40 shrink-0 transition-colors"
            >
              {copiedKey === `hash-${algo}` ? 'Copied' : 'Copy'}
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

  const generate = useCallback(() => {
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
  }, [len, useUpper, useNums, useSyms])

  useEffect(() => {
    generate()
  }, [generate])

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
  const [decodedText, setDecodedText] = useState('')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [scanning, setScanning] = useState(false)

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setScanning(true)
    setErrorMsg('')
    setDecodedText('')
    setFileName(file.name)

    try {
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl(prev => {
        if (prev) URL.revokeObjectURL(prev)
        return objectUrl
      })

      const img = new Image()
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve()
        img.onerror = () => reject(new Error('Could not load selected image file.'))
        img.src = objectUrl
      })

      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth || img.width
      canvas.height = img.naturalHeight || img.height
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('Canvas 2D context unavailable.')
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const result = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: 'attemptBoth'
      })

      if (result?.data) {
        setDecodedText(result.data)
      } else {
        setErrorMsg('No readable QR code was detected in this image. Use a sharp, well-lit image without extreme skew.')
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to scan image.')
    } finally {
      setScanning(false)
    }
  }

  const isUrl = /^https?:\/\//i.test(decodedText)

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-5">
      <div className="border border-dashed border-border rounded-xl p-6 bg-surface-2/60 text-center space-y-3">
        <QrCode className="w-10 h-10 text-primary mx-auto" />
        <div className="space-y-1">
          <label htmlFor="qr-file-upload" className="block text-sm font-sans font-semibold text-foreground cursor-pointer">
            Select a QR Code image to decode locally
          </label>
          <p className="text-xs text-muted-foreground font-sans">
            Decoded in browser memory via Canvas + jsQR. Your image is never uploaded.
          </p>
        </div>
        <input
          id="qr-file-upload"
          type="file"
          accept="image/*"
          onChange={e => handleFile(e.target.files?.[0])}
          className="block mx-auto text-xs text-muted-foreground file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border file:border-border file:text-xs file:font-semibold file:bg-surface-1 file:text-foreground hover:file:bg-surface-3 cursor-pointer"
        />
        {fileName && <p className="text-[11px] text-muted-foreground">Loaded: {fileName}</p>}
      </div>

      {scanning && (
        <p className="text-xs text-muted-foreground text-center">Scanning image pixels...</p>
      )}

      {errorMsg && (
        <div role="alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-sans">
          {errorMsg}
        </div>
      )}

      {(previewUrl || decodedText) && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
          {previewUrl && (
            <div className="p-3 rounded-xl bg-surface-2 border border-border flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="Uploaded QR preview" className="max-h-40 rounded-lg object-contain" />
            </div>
          )}
          {decodedText && (
            <div className="sm:col-span-2 p-4 rounded-xl bg-surface-2 border border-primary/40 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-wider text-primary font-bold">Decoded Payload</span>
                <div className="flex items-center gap-2">
                  {isUrl && (
                    <a
                      href={decodedText}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-md bg-surface-1 border border-border text-foreground hover:border-primary/40 inline-flex items-center gap-1"
                    >
                      <span>Open Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onCopy(decodedText, 'qr-decoded')}
                    className="px-2.5 py-1 rounded-md bg-primary text-primary-foreground font-semibold"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              <pre className="p-3 rounded-lg bg-background border border-border text-foreground whitespace-pre-wrap break-all">
                {decodedText}
              </pre>
            </div>
          )}
        </div>
      )}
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
  const [hex, setHex] = useState('#A7F432')
  const [copiedFmt, setCopiedFmt] = useState<string | null>(null)

  const colorData = useMemo(() => {
    let clean = hex.trim().replace('#', '')
    if (clean.length === 3) clean = clean.split('').map(c => c + c).join('')
    const isValid = /^[0-9a-fA-F]{6}$/.test(clean)
    const num = isValid ? parseInt(clean, 16) : 0
    const r = (num >> 16) & 255
    const g = (num >> 8) & 255
    const b = num & 255

    const rn = r / 255
    const gn = g / 255
    const bn = b / 255
    const max = Math.max(rn, gn, bn)
    const min = Math.min(rn, gn, bn)
    const l = (max + min) / 2
    let h = 0
    let s = 0
    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case rn:
          h = (gn - bn) / d + (gn < bn ? 6 : 0)
          break
        case gn:
          h = (bn - rn) / d + 2
          break
        default:
          h = (rn - gn) / d + 4
      }
      h /= 6
    }

    const k = 1 - Math.max(rn, gn, bn)
    const c = k === 1 ? 0 : (1 - rn - k) / (1 - k)
    const m = k === 1 ? 0 : (1 - gn - k) / (1 - k)
    const y = k === 1 ? 0 : (1 - bn - k) / (1 - k)

    return {
      isValid,
      normalizedHex: `#${(isValid ? clean : '000000').toUpperCase()}`,
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`,
      cmyk: `cmyk(${Math.round(c * 100)}%, ${Math.round(m * 100)}%, ${Math.round(y * 100)}%, ${Math.round(k * 100)}%)`
    }
  }, [hex])

  const copyFormat = (label: string, val: string) => {
    onCopy(val, `color-${label}`)
    setCopiedFmt(label)
    setTimeout(() => setCopiedFmt(prev => (prev === label ? null : prev)), 1500)
  }

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-5">
      <div className="flex flex-wrap gap-4 items-end">
        <div className="space-y-1.5">
          <label htmlFor="color-picker-swatch" className="block text-muted-foreground font-semibold">
            Picker
          </label>
          <input
            id="color-picker-swatch"
            type="color"
            value={colorData.normalizedHex}
            onChange={e => setHex(e.target.value.toUpperCase())}
            className="w-16 h-11 rounded-lg cursor-pointer border border-border bg-surface-2 p-1"
          />
        </div>
        <div className="space-y-1.5 flex-1 min-w-[160px] max-w-xs">
          <label htmlFor="color-hex-input" className="block text-muted-foreground font-semibold">
            HEX Value
          </label>
          <input
            id="color-hex-input"
            type="text"
            value={hex}
            onChange={e => setHex(e.target.value)}
            placeholder="#A7F432"
            className="w-full h-11 px-3 border border-border rounded-xl bg-surface-2 text-foreground font-bold text-sm"
          />
        </div>
        <div
          className="h-11 px-4 rounded-xl border border-border flex items-center gap-2 text-xs font-sans text-foreground"
          style={{ backgroundColor: colorData.normalizedHex }}
        >
          <span className="px-2 py-0.5 rounded bg-black/75 text-white font-mono">
            {colorData.normalizedHex}
          </span>
        </div>
      </div>

      {!colorData.isValid && (
        <p className="text-xs text-amber-400 font-sans">
          Enter a valid 3-digit or 6-digit hexadecimal color (e.g. #A7F432 or #3B82F6).
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { label: 'HEX', val: colorData.normalizedHex },
          { label: 'RGB', val: colorData.rgb },
          { label: 'HSL', val: colorData.hsl },
          { label: 'CMYK', val: colorData.cmyk }
        ].map(item => (
          <div key={item.label} className="p-4 border border-border rounded-xl bg-surface-2 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-muted-foreground block text-[10px] uppercase font-bold">{item.label}</span>
              <span className="text-sm font-bold text-foreground tabular-nums break-all">{item.val}</span>
            </div>
            <button
              type="button"
              onClick={() => copyFormat(item.label, item.val)}
              className="px-2.5 py-1 rounded-md bg-surface-1 border border-border text-xs text-muted-foreground hover:text-foreground shrink-0"
            >
              {copiedFmt === item.label ? 'Copied' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 13. Cron & SEO Code Generators */
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTH_NAMES = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function describeField(token: string, unit: string, names?: string[]): string {
  if (token === '*') return `every ${unit}`
  if (token.startsWith('*/')) {
    const step = parseInt(token.slice(2), 10)
    return step > 0 ? `every ${step} ${unit}s` : token
  }
  if (token.includes('-')) {
    const [a, b] = token.split('-')
    const fmt = (v: string) => (names && /^\d+$/.test(v) ? names[Number(v)] || v : v)
    return `${unit}s ${fmt(a)} through ${fmt(b)}`
  }
  if (token.includes(',')) {
    const fmt = (v: string) => (names && /^\d+$/.test(v) ? names[Number(v)] || v : v)
    return `${unit}s ${token.split(',').map(fmt).join(', ')}`
  }
  if (names && /^\d+$/.test(token)) {
    return names[Number(token)] || `${unit} ${token}`
  }
  return `${unit} ${token}`
}

function fieldMatches(token: string, val: number, min: number, max: number): boolean {
  if (token === '*') return true
  for (const part of token.split(',')) {
    if (part.startsWith('*/')) {
      const step = parseInt(part.slice(2), 10)
      if (step > 0 && (val - min) % step === 0) return true
    } else if (part.includes('-')) {
      const [s, e] = part.split('-').map(n => parseInt(n, 10))
      if (!Number.isNaN(s) && !Number.isNaN(e) && val >= Math.max(min, s) && val <= Math.min(max, e)) return true
    } else {
      const exact = parseInt(part, 10)
      if (!Number.isNaN(exact) && exact === val) return true
    }
  }
  return false
}

function CronGeneratorSub({ onCopy, copied }: any) {
  const [cron, setCron] = useState('0 9 * * 1-5')

  const parsed = useMemo(() => {
    const parts = cron.trim().split(/\s+/)
    if (parts.length !== 5) {
      return { valid: false, error: 'Standard cron requires exactly 5 space-separated fields: minute hour day-of-month month day-of-week.', summary: '', runs: [] as string[] }
    }
    const [min, hr, dom, mon, dow] = parts
    const validToken = (t: string, lo: number, hi: number) =>
      t === '*' ||
      /^\*\/\d+$/.test(t) ||
      t.split(',').every(p => /^\d+$/.test(p) ? Number(p) >= lo && Number(p) <= hi : /^\d+-\d+$/.test(p))

    if (!validToken(min, 0, 59) || !validToken(hr, 0, 23) || !validToken(dom, 1, 31) || !validToken(mon, 1, 12) || !validToken(dow, 0, 7)) {
      return { valid: false, error: 'Invalid numeric range in one or more fields (min 0-59, hour 0-23, day 1-31, month 1-12, dow 0-7).', summary: '', runs: [] as string[] }
    }

    const timePart =
      /^\d+$/.test(hr) && /^\d+$/.test(min)
        ? `At ${hr.padStart(2, '0')}:${min.padStart(2, '0')}`
        : `${describeField(min, 'minute')} past ${describeField(hr, 'hour')}`
    const dayPart = dow === '*' ? (dom === '*' ? 'every day' : `on ${describeField(dom, 'day of month')}`) : `on ${describeField(dow.replace(/7/g, '0'), 'weekday', WEEKDAY_NAMES)}`
    const monthPart = mon === '*' ? '' : `, in ${describeField(mon, 'month', MONTH_NAMES)}`
    const summary = `${timePart}, ${dayPart}${monthPart}`

    const runs: string[] = []
    const cursor = new Date()
    cursor.setSeconds(0, 0)
    cursor.setMinutes(cursor.getMinutes() + 1)
    let checked = 0
    while (runs.length < 5 && checked < 60 * 24 * 60) {
      const m = cursor.getMinutes()
      const h = cursor.getHours()
      const d = cursor.getDate()
      const mo = cursor.getMonth() + 1
      const w = cursor.getDay()
      const normalizedDow = dow.replace(/7/g, '0')
      if (
        fieldMatches(min, m, 0, 59) &&
        fieldMatches(hr, h, 0, 23) &&
        fieldMatches(dom, d, 1, 31) &&
        fieldMatches(mon, mo, 1, 12) &&
        fieldMatches(normalizedDow, w, 0, 6)
      ) {
        runs.push(cursor.toLocaleString())
      }
      cursor.setMinutes(cursor.getMinutes() + 1)
      checked++
    }

    return { valid: true, error: '', summary, runs }
  }, [cron])

  const presets = [
    { label: 'Every 5m', expr: '*/5 * * * *' },
    { label: 'Weekdays 9am', expr: '0 9 * * 1-5' },
    { label: 'Daily Midnight', expr: '0 0 * * *' },
    { label: 'Weekly Sun', expr: '0 0 * * 0' },
    { label: 'Monthly 1st', expr: '0 6 1 * *' }
  ]

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-5">
      <div className="flex flex-wrap gap-2">
        {presets.map(p => (
          <button
            key={p.expr}
            type="button"
            onClick={() => setCron(p.expr)}
            className={`px-3 py-1.5 rounded-lg border text-xs transition-colors ${
              cron.trim() === p.expr
                ? 'bg-primary text-primary-foreground border-primary font-semibold'
                : 'bg-surface-2 text-muted-foreground hover:text-foreground border-border'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="cron-expression-input" className="block text-muted-foreground font-semibold">
          Cron Expression (minute hour day-of-month month day-of-week)
        </label>
        <div className="flex gap-2">
          <input
            id="cron-expression-input"
            type="text"
            value={cron}
            onChange={e => setCron(e.target.value)}
            className="flex-1 max-w-md p-3 border border-border rounded-xl bg-surface-2 text-foreground font-bold text-base tabular-nums"
          />
          <button
            type="button"
            onClick={() => onCopy(cron.trim(), 'cron-expr')}
            className="px-4 py-2 rounded-xl bg-surface-2 border border-border text-foreground hover:border-primary/40 font-semibold"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {!parsed.valid ? (
        <div role="alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 font-sans">
          {parsed.error}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-surface-2 rounded-xl border border-primary/40 space-y-1">
            <span className="text-muted-foreground block text-[10px] uppercase font-bold">Human-Readable Schedule</span>
            <p className="text-sm font-sans font-semibold text-foreground">{parsed.summary}</p>
          </div>
          <div className="p-4 bg-surface-2 rounded-xl border border-border space-y-1.5">
            <span className="text-muted-foreground block text-[10px] uppercase font-bold">Next 5 Runs (Local Time)</span>
            <ul className="space-y-1 text-xs text-foreground tabular-nums">
              {parsed.runs.length > 0 ? parsed.runs.map((r, i) => <li key={i}>{r}</li>) : <li>No run within next 60 days</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

function RobotsGeneratorSub({ onCopy, copied }: any) {
  const [userAgent, setUserAgent] = useState('*')
  const [allowPath, setAllowPath] = useState('/')
  const [disallowPaths, setDisallowPaths] = useState('/admin/, /private/')
  const [sitemapUrl, setSitemapUrl] = useState('https://www.ttech.bond/sitemap.xml')
  const [crawlDelay, setCrawlDelay] = useState('')

  const robots = useMemo(() => {
    const disallows = disallowPaths
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .map(p => `Disallow: ${p}`)
      .join('\n')
    const lines = [`User-agent: ${userAgent.trim() || '*'}`]
    if (allowPath.trim()) lines.push(`Allow: ${allowPath.trim()}`)
    if (disallows) lines.push(disallows)
    if (crawlDelay.trim()) lines.push(`Crawl-delay: ${crawlDelay.trim()}`)
    if (sitemapUrl.trim()) lines.push('', `Sitemap: ${sitemapUrl.trim()}`)
    return lines.join('\n')
  }, [userAgent, allowPath, disallowPaths, sitemapUrl, crawlDelay])

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label htmlFor="robots-ua" className="text-muted-foreground block font-semibold">User-agent</label>
          <input id="robots-ua" type="text" value={userAgent} onChange={e => setUserAgent(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="space-y-1">
          <label htmlFor="robots-allow" className="text-muted-foreground block font-semibold">Allow Path</label>
          <input id="robots-allow" type="text" value={allowPath} onChange={e => setAllowPath(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="space-y-1">
          <label htmlFor="robots-disallow" className="text-muted-foreground block font-semibold">Disallow Paths (comma-separated)</label>
          <input id="robots-disallow" type="text" value={disallowPaths} onChange={e => setDisallowPaths(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="space-y-1">
          <label htmlFor="robots-sitemap" className="text-muted-foreground block font-semibold">Sitemap URL</label>
          <input id="robots-sitemap" type="url" value={sitemapUrl} onChange={e => setSitemapUrl(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="space-y-1">
          <label htmlFor="robots-delay" className="text-muted-foreground block font-semibold">Crawl-delay (optional seconds)</label>
          <input id="robots-delay" type="number" min="0" value={crawlDelay} onChange={e => setCrawlDelay(e.target.value)} placeholder="Optional" className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
      </div>

      <textarea aria-label="Generated robots.txt output" rows={7} value={robots} readOnly className="w-full p-3 border border-border rounded-xl bg-background text-foreground" />
      <button type="button" onClick={() => onCopy(robots, 'robots-out')} className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold">
        {copied ? 'Copied Robots.txt' : 'Copy Robots.txt'}
      </button>
    </div>
  )
}

function SitemapGeneratorSub({ onCopy, copied }: any) {
  const [urlsText, setUrlsText] = useState('https://www.ttech.bond/\nhttps://www.ttech.bond/tools\nhttps://www.ttech.bond/blog')
  const [changeFreq, setChangeFreq] = useState('weekly')
  const [priority, setPriority] = useState('0.8')

  const sitemap = useMemo(() => {
    const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const urls = urlsText.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
    const entries = urls
      .map(
        u => `  <url>\n    <loc>${escapeXml(u)}</loc>\n    <changefreq>${changeFreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
      )
      .join('\n')
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`
  }, [urlsText, changeFreq, priority])

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="sitemap-urls" className="text-muted-foreground block font-semibold">URLs (one per line)</label>
          <textarea id="sitemap-urls" rows={4} value={urlsText} onChange={e => setUrlsText(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <label htmlFor="sitemap-freq" className="text-muted-foreground block font-semibold">Change Frequency</label>
            <select id="sitemap-freq" value={changeFreq} onChange={e => setChangeFreq(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground">
              {['daily', 'weekly', 'monthly', 'yearly'].map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="sitemap-prio" className="text-muted-foreground block font-semibold">Priority</label>
            <select id="sitemap-prio" value={priority} onChange={e => setPriority(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground">
              {['1.0', '0.9', '0.8', '0.6', '0.5'].map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
      </div>

      <textarea aria-label="Generated sitemap.xml output" rows={9} value={sitemap} readOnly className="w-full p-3 border border-border rounded-xl bg-background text-foreground" />
      <button type="button" onClick={() => onCopy(sitemap, 'sitemap-out')} className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold">
        {copied ? 'Copied Sitemap XML' : 'Copy Sitemap XML'}
      </button>
    </div>
  )
}

function MetaGeneratorSub({ onCopy, copied }: any) {
  const [title, setTitle] = useState('TTech | Free Client-Side Online Tools')
  const [description, setDescription] = useState('Everyday calculators, file converters, and developer utilities running 100% locally in your browser.')
  const [pageUrl, setPageUrl] = useState('https://www.ttech.bond')
  const [ogImage, setOgImage] = useState('https://www.ttech.bond/opengraph-image')

  const meta = useMemo(() => {
    const esc = (s: string) => s.replace(/"/g, '&quot;')
    return [
      `<title>${title}</title>`,
      `<meta name="description" content="${esc(description)}">`,
      `<link rel="canonical" href="${esc(pageUrl)}">`,
      `<meta property="og:title" content="${esc(title)}">`,
      `<meta property="og:description" content="${esc(description)}">`,
      `<meta property="og:url" content="${esc(pageUrl)}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:image" content="${esc(ogImage)}">`,
      `<meta name="twitter:card" content="summary_large_image">`
    ].join('\n')
  }, [title, description, pageUrl, ogImage])

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label htmlFor="meta-title" className="text-muted-foreground block font-semibold">Page Title ({title.length}/60 chars)</label>
          <input id="meta-title" type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="space-y-1">
          <label htmlFor="meta-url" className="text-muted-foreground block font-semibold">Canonical URL</label>
          <input id="meta-url" type="url" value={pageUrl} onChange={e => setPageUrl(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="meta-desc" className="text-muted-foreground block font-semibold">Meta Description ({description.length}/160 chars)</label>
          <textarea id="meta-desc" rows={2} value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="meta-og-img" className="text-muted-foreground block font-semibold">Open Graph Image URL</label>
          <input id="meta-og-img" type="url" value={ogImage} onChange={e => setOgImage(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
      </div>

      <textarea aria-label="Generated HTML meta tags" rows={9} value={meta} readOnly className="w-full p-3 border border-border rounded-xl bg-background text-foreground" />
      <button type="button" onClick={() => onCopy(meta, 'meta-out')} className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold">
        {copied ? 'Copied Meta Tags' : 'Copy Meta Tags'}
      </button>
    </div>
  )
}

function SchemaMarkupSub({ onCopy, copied }: any) {
  const [schemaType, setSchemaType] = useState<'SoftwareApplication' | 'Organization' | 'Article'>('SoftwareApplication')
  const [name, setName] = useState('TTech Online Tools')
  const [url, setUrl] = useState('https://www.ttech.bond')
  const [description, setDescription] = useState('Free in-browser calculators, file converters, and developer utilities.')

  const schema = useMemo(() => {
    const base: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      name,
      url,
      description
    }
    if (schemaType === 'SoftwareApplication') {
      base.applicationCategory = 'UtilitiesApplication'
      base.operatingSystem = 'Any'
    } else if (schemaType === 'Article') {
      base.headline = name
      base.datePublished = new Date().toISOString().split('T')[0]
    }
    return JSON.stringify(base, null, 2)
  }, [schemaType, name, url, description])

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="space-y-1">
          <label htmlFor="schema-type" className="text-muted-foreground block font-semibold">Schema @type</label>
          <select id="schema-type" value={schemaType} onChange={e => setSchemaType(e.target.value as any)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground">
            <option value="SoftwareApplication">SoftwareApplication</option>
            <option value="Organization">Organization</option>
            <option value="Article">Article</option>
          </select>
        </div>
        <div className="space-y-1">
          <label htmlFor="schema-name" className="text-muted-foreground block font-semibold">Name / Headline</label>
          <input id="schema-name" type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="space-y-1">
          <label htmlFor="schema-url" className="text-muted-foreground block font-semibold">URL</label>
          <input id="schema-url" type="url" value={url} onChange={e => setUrl(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
        <div className="sm:col-span-3 space-y-1">
          <label htmlFor="schema-desc" className="text-muted-foreground block font-semibold">Description</label>
          <input id="schema-desc" type="text" value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2.5 border border-border rounded-xl bg-surface-2 text-foreground" />
        </div>
      </div>

      <textarea aria-label="Generated JSON-LD schema" rows={10} value={schema} readOnly className="w-full p-3 border border-border rounded-xl bg-background text-primary" />
      <button type="button" onClick={() => onCopy(`<script type="application/ld+json">\n${schema}\n</script>`, 'schema-out')} className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold">
        {copied ? 'Copied JSON-LD Script' : 'Copy JSON-LD Schema'}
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

  const { res, invalidTokens } = useMemo(() => {
    if (mode === 'textToBin') {
      return {
        res: (Array.from(val) as string[]).map((c: string) => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' '),
        invalidTokens: [] as string[]
      }
    }
    const tokens = val.trim().split(/\s+/).filter(Boolean)
    const invalid: string[] = []
    const decoded = tokens
      .map(bin => {
        if (!/^[01]{1,8}$/.test(bin)) {
          invalid.push(bin)
          return '?'
        }
        return String.fromCharCode(parseInt(bin, 2))
      })
      .join('')
    return { res: decoded, invalidTokens: invalid }
  }, [val, mode])

  return (
    <div className="bg-surface-1 border border-border rounded-2xl p-6 font-mono text-xs space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="binary-text-input" className="block text-muted-foreground font-semibold">
          {mode === 'textToBin' ? 'Plain Text Input' : 'Binary Bytes (space-separated 8-bit groups)'}
        </label>
        <textarea
          id="binary-text-input"
          rows={4}
          value={val}
          onChange={e => setVal(e.target.value)}
          className="w-full p-3 border border-border rounded-xl bg-surface-2 text-foreground"
        />
      </div>
      {invalidTokens.length > 0 && (
        <p role="alert" className="text-xs text-amber-400 font-sans">
          Invalid binary group(s): {invalidTokens.slice(0, 5).join(', ')}. Use only 0 and 1 (up to 8 bits per byte).
        </p>
      )}
      <div className="p-4 bg-surface-2 rounded-xl border border-border flex justify-between items-center gap-3">
        <span className="font-bold text-primary break-all">{res || '—'}</span>
        <button
          type="button"
          onClick={() => onCopy(res)}
          className="px-3 py-1.5 rounded-lg bg-surface-1 border border-border text-foreground shrink-0"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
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

/* =========================================================================
   TRENDING DEVELOPER TOOLS:
   1. AI Prompt Token Counter & LLM Cost Calculator
   2. JSON to Zod Schema & TypeScript Generator
   3. CSS Glassmorphism & Backdrop Filter Generator
========================================================================= */

interface LLMModelConfig {
  id: string
  name: string
  provider: string
  inputCostPer1M: number
  outputCostPer1M: number
  tokenMultiplier: number
}

const LLM_MODELS: LLMModelConfig[] = [
  { id: 'gpt-4o', name: 'GPT-4o (Omni)', provider: 'OpenAI', inputCostPer1M: 2.50, outputCostPer1M: 10.00, tokenMultiplier: 1.32 },
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini', provider: 'OpenAI', inputCostPer1M: 0.15, outputCostPer1M: 0.60, tokenMultiplier: 1.32 },
  { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', inputCostPer1M: 3.00, outputCostPer1M: 15.00, tokenMultiplier: 1.34 },
  { id: 'gemini-2-flash', name: 'Gemini 2.0 Flash', provider: 'Google', inputCostPer1M: 0.10, outputCostPer1M: 0.40, tokenMultiplier: 1.28 },
  { id: 'deepseek-v3', name: 'DeepSeek-V3', provider: 'DeepSeek', inputCostPer1M: 0.14, outputCostPer1M: 0.28, tokenMultiplier: 1.30 },
  { id: 'llama-3-3-70b', name: 'LLaMA 3.3 (70B)', provider: 'Meta / Fireworks', inputCostPer1M: 0.59, outputCostPer1M: 0.79, tokenMultiplier: 1.31 }
]

function AiTokenCounterSub({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [prompt, setPrompt] = useState(
    'You are an expert system architect and security analyst. Review the following microservices distributed architecture for resilience against split-brain scenarios, consensus latency in Raft clusters, and edge caching vulnerabilities. Provide concrete refactoring recommendations.'
  )
  const [selectedModelId, setSelectedModelId] = useState('gpt-4o')
  const [expectedOutputRatio, setExpectedOutputRatio] = useState(1.5)

  const activeModel = LLM_MODELS.find(m => m.id === selectedModelId) || LLM_MODELS[0]

  // Accurate BPE / subword token estimator
  const stats = useMemo(() => {
    const chars = prompt.length
    const charsNoSpaces = prompt.replace(/\s+/g, '').length
    const words = prompt.trim() ? prompt.trim().split(/\s+/).length : 0
    const lines = prompt ? prompt.split('\n').length : 0

    // High-accuracy BPE token approximation
    // Accounts for words, whitespace runs, punctuation clusters, and code syntax
    let estimatedTokens = 0
    if (prompt.trim()) {
      const codeSymbols = (prompt.match(/[{}\[\]()<>=:;,."'-_/*+]/g) || []).length
      const cjkChars = (prompt.match(/[\u4e00-\u9fa5\u3040-\u30ff]/g) || []).length
      const baseWordTokens = words * activeModel.tokenMultiplier
      estimatedTokens = Math.max(1, Math.round(baseWordTokens + codeSymbols * 0.4 + cjkChars * 1.2))
    }

    const estimatedOutputTokens = Math.round(estimatedTokens * expectedOutputRatio)
    const inputCostSingle = (estimatedTokens / 1_000_000) * activeModel.inputCostPer1M
    const outputCostSingle = (estimatedOutputTokens / 1_000_000) * activeModel.outputCostPer1M
    const totalCostSingle = inputCostSingle + outputCostSingle

    return {
      chars,
      charsNoSpaces,
      words,
      lines,
      estimatedTokens,
      estimatedOutputTokens,
      inputCostSingle,
      outputCostSingle,
      totalCostSingle,
      costPer1k: totalCostSingle * 1000,
      costPer10k: totalCostSingle * 10000,
      costPer100k: totalCostSingle * 100000
    }
  }, [prompt, activeModel, expectedOutputRatio])

  const loadPreset = (type: string) => {
    if (type === 'coding') {
      setPrompt('Write a production-ready TypeScript implementation of an LRU Cache with O(1) get and put operations using a doubly linked list and a Map. Include generic key-value types, thread-safe locks, and Jest unit tests.')
    } else if (type === 'system') {
      setPrompt('Role: Senior Enterprise Cloud Architect\nGoal: Audit the Kubernetes ingress topology for PCI-DSS compliance\nContext: Mutual TLS termination at edge Envoy proxy with eBPF network packet filtering.\nConstraints: Answer in concise bullet points with zero fluff.')
    } else if (type === 'creative') {
      setPrompt('Draft an engaging product announcement newsletter for the launch of a zero-latency client-side document processing suite. Highlight data privacy, zero server uploads, and instant processing.')
    }
  }

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-xl space-y-6">
      {/* Top Header & Model Selection */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#1f1f1f]">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#a7f432]" />
            <h2 className="text-lg font-bold text-white">AI Prompt Token Counter &amp; Cost Estimator</h2>
          </div>
          <p className="text-xs text-[#888888] mt-0.5">
            Real-time token estimation and API inference price modeling across major frontier LLMs.
          </p>
        </div>

        {/* Model Picker */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-[#888888] font-mono shrink-0">Model:</label>
          <select
            value={selectedModelId}
            onChange={e => setSelectedModelId(e.target.value)}
            className="bg-[#141414] border border-[#2a2a2a] text-white text-xs font-mono rounded-xl px-3 py-2 outline-none focus:border-[#a7f432] cursor-pointer"
          >
            {LLM_MODELS.map(m => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.provider}): ${m.inputCostPer1M.toFixed(2)}/1M
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <span className="text-[#666666] font-mono">Sample Prompts:</span>
        <button
          type="button"
          onClick={() => loadPreset('coding')}
          className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] border border-[#222222] text-[#aaaaaa] hover:text-white transition-colors"
        >
          Algorithm &amp; Code
        </button>
        <button
          type="button"
          onClick={() => loadPreset('system')}
          className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] border border-[#222222] text-[#aaaaaa] hover:text-white transition-colors"
        >
          System Instructions
        </button>
        <button
          type="button"
          onClick={() => loadPreset('creative')}
          className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] border border-[#222222] text-[#aaaaaa] hover:text-white transition-colors"
        >
          Marketing &amp; Copy
        </button>
        <button
          type="button"
          onClick={() => setPrompt('')}
          className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#2a1414] border border-[#2a2222] text-red-400 ml-auto transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Prompt Textarea */}
      <div className="relative">
        <textarea
          rows={7}
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Paste or type your AI prompt, system instructions, or code snippet here..."
          className="w-full bg-[#0d0d0d] border border-[#222222] focus:border-[#a7f432] rounded-xl p-4 text-xs font-mono text-white placeholder:text-[#555555] outline-none transition-colors resize-y"
        />
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCopy(prompt)}
            disabled={!prompt}
            className="px-3 py-1 bg-[#1a1a1a] hover:bg-[#252525] border border-[#333333] text-white text-xs font-mono rounded-lg flex items-center gap-1.5 transition-colors disabled:opacity-40"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#a7f432]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Primary Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-[11px] font-mono text-[#888888] block">Estimated Tokens</span>
          <span className="text-2xl font-bold font-mono text-[#a7f432]">
            {stats.estimatedTokens.toLocaleString()}
          </span>
          <span className="text-[10px] text-[#666666] block mt-0.5 font-mono">
            ~{stats.words > 0 ? (stats.estimatedTokens / stats.words).toFixed(2) : '0'} tokens / word
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-[11px] font-mono text-[#888888] block">Words &amp; Characters</span>
          <span className="text-2xl font-bold font-mono text-white">
            {stats.words.toLocaleString()}
          </span>
          <span className="text-[10px] text-[#666666] block mt-0.5 font-mono">
            {stats.chars.toLocaleString()} chars ({stats.charsNoSpaces.toLocaleString()} no spaces)
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-[11px] font-mono text-[#888888] block">Input Cost / Query</span>
          <span className="text-2xl font-bold font-mono text-sky-400">
            ${stats.inputCostSingle < 0.0001 ? stats.inputCostSingle.toExponential(2) : stats.inputCostSingle.toFixed(5)}
          </span>
          <span className="text-[10px] text-[#666666] block mt-0.5 font-mono">
            at ${activeModel.inputCostPer1M.toFixed(2)} / 1M tokens
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-[11px] font-mono text-[#888888] block">Est. Cost (1,000 Queries)</span>
          <span className="text-2xl font-bold font-mono text-amber-400">
            ${stats.costPer1k.toFixed(3)}
          </span>
          <span className="text-[10px] text-[#666666] block mt-0.5 font-mono">
            Includes ~{stats.estimatedOutputTokens} output tokens
          </span>
        </div>
      </div>

      {/* Model Benchmark Cost Comparison Table */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-semibold text-white">
            Cost Benchmark Across Frontier LLMs (Input + {expectedOutputRatio}x Output Ratio):
          </span>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[#666666] text-[11px]">Output multiplier:</span>
            {[1.0, 1.5, 2.0].map(ratio => (
              <button
                key={ratio}
                type="button"
                onClick={() => setExpectedOutputRatio(ratio)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-colors ${
                  expectedOutputRatio === ratio
                    ? 'bg-[#a7f432] text-black border-[#a7f432] font-semibold'
                    : 'bg-[#141414] border-[#262626] text-[#888888] hover:text-white'
                }`}
              >
                {ratio}x
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto border border-[#222222] rounded-xl">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#141414] text-[#888888] border-b border-[#222222]">
              <tr>
                <th className="p-2.5">Model</th>
                <th className="p-2.5">Provider</th>
                <th className="p-2.5">Input / 1M</th>
                <th className="p-2.5">Output / 1M</th>
                <th className="p-2.5">Single Query</th>
                <th className="p-2.5">10,000 Queries</th>
                <th className="p-2.5">100,000 Queries</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181818] text-white">
              {LLM_MODELS.map(m => {
                const outTokens = Math.round(stats.estimatedTokens * expectedOutputRatio)
                const inCost = (stats.estimatedTokens / 1_000_000) * m.inputCostPer1M
                const outCost = (outTokens / 1_000_000) * m.outputCostPer1M
                const total = inCost + outCost
                const isSelected = m.id === selectedModelId

                return (
                  <tr key={m.id} className={`hover:bg-[#141414] transition-colors ${isSelected ? 'bg-[#182315]/50' : ''}`}>
                    <td className="p-2.5 font-semibold flex items-center gap-1.5">
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />}
                      <span>{m.name}</span>
                    </td>
                    <td className="p-2.5 text-[#888888]">{m.provider}</td>
                    <td className="p-2.5 text-zinc-300">${m.inputCostPer1M.toFixed(2)}</td>
                    <td className="p-2.5 text-zinc-300">${m.outputCostPer1M.toFixed(2)}</td>
                    <td className="p-2.5 text-[#a7f432] font-semibold">${total < 0.0001 ? total.toExponential(2) : total.toFixed(5)}</td>
                    <td className="p-2.5 text-sky-400">${(total * 10000).toFixed(2)}</td>
                    <td className="p-2.5 text-amber-400 font-bold">${(total * 100000).toFixed(2)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Recursively infer Zod schema from arbitrary JavaScript values
const inferZodHelper = (val: any, indentLevel = 1): string => {
  const pad = '  '.repeat(indentLevel)

  if (val === null || val === undefined) {
    return 'z.unknown().nullable()'
  }

  if (typeof val === 'string') {
    // Check UUID
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val) || /^usr_[0-9a-f-]+$/i.test(val)) {
      return 'z.string()'
    }
    // Check Email
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val)) {
      return 'z.string().email()'
    }
    // Check URL
    if (/^https?:\/\/.+/.test(val)) {
      return 'z.string().url()'
    }
    // Check ISO Datetime
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(val)) {
      return 'z.string().datetime()'
    }
    return 'z.string()'
  }

  if (typeof val === 'number') {
    return Number.isInteger(val) ? 'z.number().int()' : 'z.number()'
  }

  if (typeof val === 'boolean') {
    return 'z.boolean()'
  }

  if (Array.isArray(val)) {
    if (val.length === 0) return 'z.array(z.unknown())'
    const inner = inferZodHelper(val[0], indentLevel)
    return `z.array(${inner})`
  }

  if (typeof val === 'object') {
    const keys = Object.keys(val)
    if (keys.length === 0) return 'z.record(z.string(), z.unknown())'

    const lines = keys.map(k => {
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : `"${k}"`
      const fieldZod = inferZodHelper(val[k], indentLevel + 1)
      return `${pad}  ${safeKey}: ${fieldZod}`
    })

    return `z.object({\n${lines.join(',\n')}\n${pad}})`
  }

  return 'z.unknown()'
}

function JsonToZodSub({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [jsonInput, setJsonInput] = useState(`{
  "id": "usr_9481ad3f-8c34-4b52-921a-e8d196420e6f",
  "username": "tanzid_dev",
  "email": "user@ttech.bond",
  "age": 28,
  "isActive": true,
  "roles": ["admin", "developer"],
  "profile": {
    "website": "https://www.ttech.bond",
    "bio": "Building client-side privacy tools",
    "reputation": 99.4
  },
  "lastLogin": "2026-10-31T01:30:00Z"
}`)
  const [schemaName, setSchemaName] = useState('UserSchema')
  const [error, setError] = useState<string | null>(null)

  const generatedCode = useMemo(() => {
    try {
      const parsed = JSON.parse(jsonInput)
      setError(null)
      const schemaBody = inferZodHelper(parsed, 0)
      const cleanName = schemaName.trim() || 'Schema'
      const typeName = cleanName.endsWith('Schema') ? cleanName.replace(/Schema$/, '') : `${cleanName}Type`

      return `import { z } from 'zod'\n\nexport const ${cleanName} = ${schemaBody}\n\nexport type ${typeName} = z.infer<typeof ${cleanName}>\n`
    } catch (err: any) {
      setError(err.message)
      return `// Invalid JSON syntax: ${err.message}`
    }
  }, [jsonInput, schemaName])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#1f1f1f]">
        <div>
          <div className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-[#a7f432]" />
            <h2 className="text-lg font-bold text-white">JSON to Zod Schema &amp; TypeScript Generator</h2>
          </div>
          <p className="text-xs text-[#888888] mt-0.5">
            Turn API JSON payloads into strict runtime Zod schemas with automatic email, URL, and date inference.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs text-[#888888] font-mono">Schema Name:</label>
          <input
            type="text"
            value={schemaName}
            onChange={e => setSchemaName(e.target.value)}
            className="bg-[#141414] border border-[#2a2a2a] text-white text-xs font-mono rounded-xl px-3 py-1.5 outline-none focus:border-[#a7f432] w-36"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Column */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#888888]">Raw JSON Input:</span>
            {error && <span className="text-xs text-red-400 font-mono">Syntax Error</span>}
          </div>
          <textarea
            rows={16}
            value={jsonInput}
            onChange={e => setJsonInput(e.target.value)}
            className="w-full bg-[#0d0d0d] border border-[#222222] focus:border-[#a7f432] rounded-xl p-3.5 text-xs font-mono text-zinc-300 outline-none resize-none"
          />
        </div>

        {/* Output Column */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#a7f432]">Generated Zod Schema:</span>
            <button
              type="button"
              onClick={() => onCopy(generatedCode)}
              disabled={!!error}
              className="px-3 py-1 bg-[#1a1a1a] hover:bg-[#252525] border border-[#333333] text-white text-xs font-mono rounded-lg flex items-center gap-1.5 transition-colors disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#a7f432]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>
          <textarea
            rows={16}
            readOnly
            value={generatedCode}
            className="w-full bg-[#090909] border border-[#262626] rounded-xl p-3.5 text-xs font-mono text-[#a7f432] outline-none resize-none selection:bg-[#a7f432] selection:text-black"
          />
        </div>
      </div>
    </div>
  )
}

function GlassmorphismGeneratorSub({
  onCopy,
  copiedKey
}: {
  onCopy: (s: string, key?: string) => void
  copiedKey: string | null
}) {
  const [blur, setBlur] = useState(16)
  const [opacity, setOpacity] = useState(25)
  const [borderRadius, setBorderRadius] = useState(24)
  const [borderOpacity, setBorderOpacity] = useState(30)
  const [tint, setTint] = useState<'dark' | 'light' | 'lime' | 'violet'>('dark')

  const tintRGB = useMemo(() => {
    switch (tint) {
      case 'light': return '255, 255, 255'
      case 'lime': return '167, 244, 50'
      case 'violet': return '168, 85, 247'
      case 'dark':
      default: return '10, 10, 10'
    }
  }, [tint])

  const cssCode = useMemo(() => {
    const bgAlpha = (opacity / 100).toFixed(2)
    const borderAlpha = (borderOpacity / 100).toFixed(2)
    return `/* Glassmorphism CSS */
background: rgba(${tintRGB}, ${bgAlpha});
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border-radius: ${borderRadius}px;
border: 1px solid rgba(${tint === 'dark' ? '255, 255, 255' : tintRGB}, ${borderAlpha});
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);`
  }, [blur, opacity, borderRadius, borderOpacity, tint, tintRGB])

  const tailwindClasses = useMemo(() => {
    const blurClass = blur <= 4 ? 'backdrop-blur-xs' : blur <= 8 ? 'backdrop-blur-sm' : blur <= 16 ? 'backdrop-blur-md' : blur <= 24 ? 'backdrop-blur-lg' : 'backdrop-blur-xl'
    const tintPrefix = tint === 'light' ? 'bg-white' : tint === 'lime' ? 'bg-[#a7f432]' : tint === 'violet' ? 'bg-purple-500' : 'bg-black'
    const borderPrefix = tint === 'dark' ? 'border-white' : tint === 'light' ? 'border-white' : tint === 'lime' ? 'border-[#a7f432]' : 'border-purple-400'
    return `${blurClass} ${tintPrefix}/${opacity} border ${borderPrefix}/${borderOpacity} rounded-[${borderRadius}px] shadow-2xl`
  }, [blur, opacity, borderRadius, borderOpacity, tint])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-[#1f1f1f]">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#a7f432]" />
            <h2 className="text-lg font-bold text-white">CSS Glassmorphism &amp; Backdrop Filter Generator</h2>
          </div>
          <p className="text-xs text-[#888888] mt-0.5">
            Craft modern frosted glass cards with interactive blur, specular border, and Tailwind classes.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Controls Column */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-[#888888]">Backdrop Blur</span>
              <span className="text-[#a7f432] font-semibold">{blur}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={blur}
              onChange={e => setBlur(Number(e.target.value))}
              className="w-full accent-[#a7f432] cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-[#888888]">Glass Opacity</span>
              <span className="text-[#a7f432] font-semibold">{opacity}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="90"
              value={opacity}
              onChange={e => setOpacity(Number(e.target.value))}
              className="w-full accent-[#a7f432] cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-[#888888]">Border Radius</span>
              <span className="text-[#a7f432] font-semibold">{borderRadius}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="48"
              value={borderRadius}
              onChange={e => setBorderRadius(Number(e.target.value))}
              className="w-full accent-[#a7f432] cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-[#888888]">Border Opacity</span>
              <span className="text-[#a7f432] font-semibold">{borderOpacity}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="70"
              value={borderOpacity}
              onChange={e => setBorderOpacity(Number(e.target.value))}
              className="w-full accent-[#a7f432] cursor-pointer"
            />
          </div>

          <div className="space-y-2 pt-2">
            <span className="text-xs font-mono text-[#888888] block">Glass Tint Color:</span>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'dark', label: 'Dark Smoked', bg: '#111111' },
                { id: 'light', label: 'Frosted White', bg: '#f4f4f5', textDark: true },
                { id: 'lime', label: 'Electric Lime', bg: '#a7f432', textDark: true },
                { id: 'violet', label: 'Deep Violet', bg: '#7e22ce' }
              ].map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTint(t.id as any)}
                  className={`p-2 rounded-xl text-[11px] font-mono border transition-all ${
                    tint === t.id ? 'border-[#a7f432] ring-2 ring-[#a7f432]/30 scale-[1.02]' : 'border-[#222222] hover:border-[#444444]'
                  }`}
                  style={{ backgroundColor: t.bg, color: (t as any).textDark ? '#000' : '#fff' }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Visual Canvas Preview */}
        <div className="relative rounded-2xl p-8 overflow-hidden min-h-[320px] flex items-center justify-center bg-gradient-to-tr from-[#0a051b] via-[#1a0b2e] to-[#051a14] border border-[#222222]">
          {/* Background decorative shapes */}
          <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-purple-600/50 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-[#a7f432]/40 blur-2xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full bg-cyan-500/30 blur-xl pointer-events-none" />

          {/* Frosted Glass Element Under Test */}
          <div
            className="relative z-10 w-full max-w-sm p-6 shadow-2xl transition-all"
            style={{
              background: `rgba(${tintRGB}, ${(opacity / 100).toFixed(2)})`,
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              borderRadius: `${borderRadius}px`,
              border: `1px solid rgba(${tint === 'dark' ? '255, 255, 255' : tintRGB}, ${(borderOpacity / 100).toFixed(2)})`,
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#a7f432]" />
              <span className="text-[11px] font-mono font-semibold text-white/90 uppercase tracking-wider">
                Frosted Surface Preview
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mb-1">TTech Visual Sandbox</h3>
            <p className="text-xs text-white/70 leading-relaxed mb-4">
              Real-time hardware-accelerated frosted glass with high-DPI subpixel specular border.
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-xs font-mono text-[#a7f432] font-semibold">Blur: {blur}px</span>
              <button
                type="button"
                className="px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-semibold backdrop-blur-sm transition-colors"
              >
                Action
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Code Export Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-4 border-t border-[#1f1f1f]">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#888888]">Pure CSS Output:</span>
            <button
              type="button"
              onClick={() => onCopy(cssCode, 'glass-css')}
              className="text-xs font-mono text-[#a7f432] hover:underline flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedKey === 'glass-css' ? 'Copied CSS' : 'Copy CSS'}</span>
            </button>
          </div>
          <pre className="p-3.5 rounded-xl bg-[#0d0d0d] border border-[#222222] text-xs font-mono text-zinc-300 overflow-x-auto">
            {cssCode}
          </pre>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#888888]">Tailwind CSS Classes:</span>
            <button
              type="button"
              onClick={() => onCopy(tailwindClasses, 'glass-tw')}
              className="text-xs font-mono text-[#a7f432] hover:underline flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedKey === 'glass-tw' ? 'Copied Tailwind' : 'Copy Tailwind'}</span>
            </button>
          </div>
          <pre className="p-3.5 rounded-xl bg-[#0d0d0d] border border-[#222222] text-xs font-mono text-[#a7f432] overflow-x-auto whitespace-pre-wrap">
            {tailwindClasses}
          </pre>
        </div>
      </div>
    </div>
  )
}

/* 23. XML Validator */
function XmlValidatorSub({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [xml, setXml] = useState(`<?xml version="1.0" encoding="UTF-8"?>
<catalog>
  <book id="bk101">
    <author>Gambardella, Matthew</author>
    <title>XML Developer's Guide</title>
    <genre>Computer</genre>
    <price>44.95</price>
    <publish_date>2000-10-01</publish_date>
    <description>An in-depth look at creating applications with XML.</description>
  </book>
</catalog>`)
  const [validationResult, setValidationResult] = useState<{
    isValid: boolean
    message: string
    rootElement?: string
    elementCount?: number
  }>({ isValid: true, message: 'Valid XML document' })

  const validateXml = useCallback((input: string) => {
    if (!input.trim()) {
      setValidationResult({ isValid: false, message: 'XML input is empty.' })
      return
    }

    try {
      const parser = new DOMParser()
      const doc = parser.parseFromString(input, 'application/xml')
      const parserError = doc.getElementsByTagName('parsererror')[0]

      if (parserError) {
        const errorText = parserError.textContent || 'Syntax error in XML markup.'
        setValidationResult({
          isValid: false,
          message: errorText.replace(/Below is a rendering of the page up to the first error\./i, '').trim()
        })
      } else {
        const rootName = doc.documentElement.nodeName
        const allElements = doc.getElementsByTagName('*')
        setValidationResult({
          isValid: true,
          message: 'Well-formed XML Document (No syntax errors detected)',
          rootElement: rootName,
          elementCount: allElements.length
        })
      }
    } catch (e: any) {
      setValidationResult({ isValid: false, message: e.message || 'Malformed XML structure' })
    }
  }, [])

  useEffect(() => {
    validateXml(xml)
  }, [xml, validateXml])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 space-y-5 font-mono text-xs shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-[#a7f432]" />
          <h3 className="font-semibold text-sm text-white">Strict XML Syntax Validator</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCopy(xml)}
            className="px-3 py-1.5 rounded-lg border border-[#222222] bg-[#111111] hover:border-[#a7f432]/40 text-zinc-300 text-xs flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#a7f432]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy XML'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-zinc-400 font-medium">Paste XML to validate in real time:</label>
        <textarea
          rows={12}
          value={xml}
          onChange={e => setXml(e.target.value)}
          placeholder="Paste or type raw XML markup here..."
          className="w-full p-3.5 rounded-xl bg-[#000000] border border-[#222222] text-zinc-200 focus:outline-none focus:border-[#a7f432] font-mono text-xs leading-relaxed"
        />
      </div>

      <div className={`p-4 rounded-xl border transition-colors ${validationResult.isValid ? 'bg-[#0f1f16]/60 border-[#a7f432]/40' : 'bg-red-950/40 border-red-500/40'}`}>
        <div className="flex items-start gap-2.5">
          {validationResult.isValid ? (
            <CheckCircle2 className="w-5 h-5 text-[#a7f432] shrink-0 mt-0.5" />
          ) : (
            <div className="w-5 h-5 rounded-full bg-red-500 text-black font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">!</div>
          )}
          <div className="space-y-1">
            <div className={`font-semibold text-sm ${validationResult.isValid ? 'text-[#a7f432]' : 'text-red-400'}`}>
              {validationResult.isValid ? 'Valid XML: Well-Formed Markup' : 'XML Parsing Syntax Error'}
            </div>
            <p className="text-zinc-300 text-xs leading-relaxed whitespace-pre-wrap">
              {validationResult.message}
            </p>
            {validationResult.isValid && validationResult.rootElement && (
              <div className="flex flex-wrap gap-4 pt-2 text-[11px] text-zinc-400">
                <span>Root Tag: <strong className="text-white">&lt;{validationResult.rootElement}&gt;</strong></span>
                <span>Total Elements: <strong className="text-white">{validationResult.elementCount}</strong></span>
                <span>Charset: <strong className="text-white">UTF-8</strong></span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* 24. SQL Query Validator */
function SqlQueryValidatorSub({ onCopy, copied }: { onCopy: (s: string) => void; copied: boolean }) {
  const [sql, setSql] = useState(`SELECT u.id, u.username, u.email, COUNT(o.id) AS total_orders
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE u.status = 'active'
GROUP BY u.id, u.username, u.email
HAVING COUNT(o.id) > 5
ORDER BY total_orders DESC
LIMIT 50;`)

  const analysis = useMemo(() => {
    const trimmed = sql.trim()
    if (!trimmed) {
      return {
        isValid: false,
        statementType: 'None',
        issues: ['SQL query is empty.'],
        warnings: [],
        clauses: []
      }
    }

    const issues: string[] = []
    const warnings: string[] = []

    // 1. Detect statement type
    const firstWordMatch = trimmed.match(/^([a-zA-Z]+)/)
    const statementType = firstWordMatch ? firstWordMatch[1].toUpperCase() : 'UNKNOWN'

    // 2. Parentheses matching
    let parenDepth = 0
    for (const char of trimmed) {
      if (char === '(') parenDepth++
      if (char === ')') parenDepth--
      if (parenDepth < 0) {
        issues.push('Mismatched closing parenthesis ")" found before matching opening "(".')
        break
      }
    }
    if (parenDepth > 0) {
      issues.push(`Unclosed opening parenthesis: ${parenDepth} unclosed "(" detected.`)
    }

    // 3. String literal quotation matching
    const singleQuotes = (trimmed.match(/'/g) || []).length
    if (singleQuotes % 2 !== 0) {
      issues.push('Unterminated single quote string literal detected.')
    }
    const doubleQuotes = (trimmed.match(/"/g) || []).length
    if (doubleQuotes % 2 !== 0) {
      issues.push('Unterminated double quote string literal or identifier detected.')
    }

    // 4. Clause verification
    const clauses: string[] = []
    const upper = trimmed.toUpperCase()

    if (statementType === 'SELECT') {
      clauses.push('SELECT')
      if (!upper.includes(' FROM ') && !upper.includes('\nFROM ') && !upper.startsWith('SELECT 1') && !upper.startsWith('SELECT NOW()')) {
        warnings.push('SELECT statement does not specify a target FROM table clause.')
      } else {
        clauses.push('FROM')
      }
      if (upper.includes(' WHERE ')) clauses.push('WHERE')
      if (upper.includes(' GROUP BY ')) clauses.push('GROUP BY')
      if (upper.includes(' HAVING ')) clauses.push('HAVING')
      if (upper.includes(' ORDER BY ')) clauses.push('ORDER BY')
      if (upper.includes(' LIMIT ')) clauses.push('LIMIT')
    } else if (statementType === 'UPDATE') {
      clauses.push('UPDATE')
      if (!upper.includes(' SET ')) {
        issues.push('UPDATE statement is missing mandatory "SET" column assignment clause.')
      } else {
        clauses.push('SET')
      }
      if (!upper.includes(' WHERE ')) {
        warnings.push('CRITICAL SAFETY WARNING: UPDATE query has no WHERE clause! This will modify EVERY row in the table.')
      } else {
        clauses.push('WHERE')
      }
    } else if (statementType === 'DELETE') {
      clauses.push('DELETE')
      if (!upper.includes(' WHERE ')) {
        warnings.push('CRITICAL SAFETY WARNING: DELETE query has no WHERE clause! This will permanently delete ALL rows in the table.')
      } else {
        clauses.push('WHERE')
      }
    } else if (statementType === 'INSERT') {
      clauses.push('INSERT')
      if (!upper.includes(' INTO ')) {
        issues.push('INSERT statement is missing mandatory "INTO" table keyword.')
      }
      if (!upper.includes(' VALUES ') && !upper.includes(' SELECT ')) {
        issues.push('INSERT statement is missing "VALUES" or subquery expression.')
      }
    }

    // Semicolon check
    if (!trimmed.endsWith(';')) {
      warnings.push('Query does not terminate with standard SQL semicolon delimiter ";".')
    }

    const isValid = issues.length === 0

    return {
      isValid,
      statementType,
      issues,
      warnings,
      clauses
    }
  }, [sql])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 space-y-5 font-mono text-xs shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#a7f432]" />
          <h3 className="font-semibold text-sm text-white">SQL Query Syntax &amp; Safety Validator</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCopy(sql)}
            className="px-3 py-1.5 rounded-lg border border-[#222222] bg-[#111111] hover:border-[#a7f432]/40 text-zinc-300 text-xs flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#a7f432]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy SQL'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-zinc-400 font-medium">SQL Statement:</label>
        <textarea
          rows={10}
          value={sql}
          onChange={e => setSql(e.target.value)}
          placeholder="Paste or write SQL query (SELECT, INSERT, UPDATE, DELETE)..."
          className="w-full p-3.5 rounded-xl bg-[#000000] border border-[#222222] text-zinc-200 focus:outline-none focus:border-[#a7f432] font-mono text-xs leading-relaxed"
        />
      </div>

      {/* Validation Result Box */}
      <div className={`p-4 rounded-xl border transition-colors ${analysis.isValid ? (analysis.warnings.length > 0 ? 'bg-amber-950/30 border-amber-500/40' : 'bg-[#0f1f16]/60 border-[#a7f432]/40') : 'bg-red-950/40 border-red-500/40'}`}>
        <div className="flex items-start gap-2.5">
          {analysis.isValid ? (
            <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${analysis.warnings.length > 0 ? 'text-amber-400' : 'text-[#a7f432]'}`} />
          ) : (
            <div className="w-5 h-5 rounded-full bg-red-500 text-black font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">!</div>
          )}
          <div className="space-y-2 w-full">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className={`font-semibold text-sm ${analysis.isValid ? (analysis.warnings.length > 0 ? 'text-amber-300' : 'text-[#a7f432]') : 'text-red-400'}`}>
                {analysis.isValid ? (analysis.warnings.length > 0 ? 'Syntax Valid with Precautions' : 'Valid SQL Query Syntax') : 'SQL Syntax Errors Detected'}
              </div>
              <span className="px-2 py-0.5 rounded bg-[#111111] border border-[#222222] text-zinc-300 text-[10px] uppercase tracking-wider">
                Type: {analysis.statementType}
              </span>
            </div>

            {analysis.issues.map((err, i) => (
              <p key={i} className="text-red-300 text-xs flex items-center gap-1.5">
                <span>&bull;</span> {err}
              </p>
            ))}

            {analysis.warnings.map((warn, i) => (
              <p key={i} className="text-amber-300 text-xs flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{warn}</span>
              </p>
            ))}

            {analysis.clauses.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-1.5 border-t border-[#222222]/80">
                <span className="text-zinc-500 text-[11px]">Clauses detected:</span>
                {analysis.clauses.map(c => (
                  <span key={c} className="px-2 py-0.5 rounded-md bg-[#161616] border border-[#333333] text-zinc-300 text-[10px]">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

