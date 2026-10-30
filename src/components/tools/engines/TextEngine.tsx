'use client'

import React, { useState, useMemo } from 'react'
import {
  FileText,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Trash2,
  Sliders
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'
import { slugify } from '@/lib/utils'

interface EngineProps {
  tool: ToolItem
}

export default function TextEngine({ tool }: EngineProps) {
  const [text, setText] = useState(
    'The quick brown fox jumps over the lazy dog. Online tools make everyday digital tasks fast, reliable, and accessible for everyone.'
  )
  const [copied, setCopied] = useState(false)

  const handleCopy = (contentToCopy?: string) => {
    navigator.clipboard.writeText(contentToCopy || text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const subType = tool.subType || 'word-count'

  return (
    <div className="w-full">
      {/* Dynamic Sub-Component */}
      {subType === 'word-count' && <WordCountSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'character-count' && <CharacterCountSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'sentence-count' && <WordCountSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'paragraph-count' && <WordCountSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'reading-time' && <ReadingTimeSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'case-convert' && <CaseConverterSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'uppercase' && <CaseConverterSub text={text} setText={setText} onCopy={handleCopy} copied={copied} initialCase="upper" />}
      {subType === 'lowercase' && <CaseConverterSub text={text} setText={setText} onCopy={handleCopy} copied={copied} initialCase="lower" />}
      {subType === 'titlecase' && <CaseConverterSub text={text} setText={setText} onCopy={handleCopy} copied={copied} initialCase="title" />}
      {subType === 'remove-spaces' && <TextCleanSub text={text} setText={setText} onCopy={handleCopy} copied={copied} mode="spaces" />}
      {subType === 'remove-duplicates' && <LineToolSub text={text} setText={setText} onCopy={handleCopy} copied={copied} mode="dedupe" />}
      {subType === 'sort-lines' && <LineToolSub text={text} setText={setText} onCopy={handleCopy} copied={copied} mode="sort" />}
      {subType === 'find-replace' && <FindReplaceSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'reverse-text' && <TextReverserSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'diff-checker' && <DiffCheckerSub onCopy={handleCopy} copied={copied} />}
      {subType === 'slug-convert' && <SlugConverterSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'lorem-ipsum' && <LoremIpsumSub onCopy={handleCopy} copied={copied} />}
      {subType === 'random-text' && <LoremIpsumSub onCopy={handleCopy} copied={copied} />}
      {subType === 'word-frequency' && <WordFrequencySub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'alphabetical-sort' && <LineToolSub text={text} setText={setText} onCopy={handleCopy} copied={copied} mode="sort" />}
      {subType === 'remove-linebreaks' && <TextCleanSub text={text} setText={setText} onCopy={handleCopy} copied={copied} mode="linebreaks" />}
      {subType === 'text-cleaner' && <TextCleanSub text={text} setText={setText} onCopy={handleCopy} copied={copied} mode="all" />}
      {subType === 'unicode-inspect' && <UnicodeInspectorSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'emoji-count' && <EmojiCounterSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
      {subType === 'social-char-count' && <SocialCharCountSub text={text} setText={setText} onCopy={handleCopy} copied={copied} />}
    </div>
  )
}

/* 1. Word & Character Counter */
function WordCountSub({ text, setText, onCopy, copied }: { text: string; setText: (s: string) => void; onCopy: () => void; copied: boolean }) {
  const stats = useMemo(() => {
    const charsWithSpaces = text.length
    const charsNoSpaces = text.replace(/\s+/g, '').length
    const words = text.trim() ? text.trim().split(/\s+/).length : 0
    const sentences = text.trim() ? (text.match(/[^.!?]+[.!?]+(\s|$)/g) || []).length || 1 : 0
    const paragraphs = text.trim() ? text.split(/\n+/).filter(p => p.trim().length > 0).length : 0
    const readingTimeMins = Math.ceil(words / 225)
    const speakingTimeMins = Math.ceil(words / 130)

    return {
      words,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingTime: `${readingTimeMins} min`,
      speakingTime: `${speakingTimeMins} min`
    }
  }, [text])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Words</span>
          <div className="text-2xl font-bold font-mono text-brand-600 dark:text-brand-400 mt-0.5">{stats.words}</div>
        </div>
        <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Characters</span>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-0.5">{stats.charsWithSpaces}</div>
        </div>
        <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">No Spaces</span>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-0.5">{stats.charsNoSpaces}</div>
        </div>
        <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Sentences</span>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-0.5">{stats.sentences}</div>
        </div>
        <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Paragraphs</span>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-0.5">{stats.paragraphs}</div>
        </div>
        <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Read Time</span>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">{stats.readingTime}</div>
        </div>
      </div>

      <textarea
        rows={8}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type or paste your text here..."
        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-slate-900 dark:text-white font-sans text-sm focus:outline-none focus:border-brand-500 leading-relaxed mb-4"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <span className="text-slate-400">Speaking time: ~{stats.speakingTime}</span>
        <div className="flex gap-2">
          <button
            onClick={() => setText('')}
            className="px-3 py-1.5 border rounded-lg hover:bg-slate-100 dark:hover:bg-dark-surface flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-500" /> Clear
          </button>
          <button
            onClick={onCopy}
            className="px-3 py-1.5 bg-brand-600 text-white rounded-lg hover:bg-brand-500 flex items-center gap-1 font-semibold"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Text'}
          </button>
        </div>
      </div>
    </div>
  )
}

function CharacterCountSub(props: any) {
  return <WordCountSub {...props} />
}

function ReadingTimeSub(props: any) {
  return <WordCountSub {...props} />
}

/* 2. Case Converter */
function CaseConverterSub({
  text,
  setText,
  onCopy,
  copied,
  initialCase
}: {
  text: string
  setText: (s: string) => void
  onCopy: () => void
  copied: boolean
  initialCase?: string
}) {
  const transform = (type: string) => {
    switch (type) {
      case 'upper':
        setText(text.toUpperCase())
        break
      case 'lower':
        setText(text.toLowerCase())
        break
      case 'title':
        setText(
          text.replace(
            /\w\S*/g,
            w => w.charAt(0).toUpperCase() + w.substr(1).toLowerCase()
          )
        )
        break
      case 'sentence':
        setText(
          text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase())
        )
        break
      case 'camel':
        setText(
          text
            .replace(/(?:^\w|[A-Z]|\b\w)/g, (w, index) =>
              index === 0 ? w.toLowerCase() : w.toUpperCase()
            )
            .replace(/\s+/g, '')
        )
        break
      case 'snake':
        setText(
          text
            .trim()
            .toLowerCase()
            .replace(/[\s\W-]+/g, '_')
        )
        break
      case 'kebab':
        setText(slugify(text))
        break
    }
  }

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { label: 'UPPERCASE', type: 'upper' },
          { label: 'lowercase', type: 'lower' },
          { label: 'Title Case', type: 'title' },
          { label: 'Sentence case', type: 'sentence' },
          { label: 'camelCase', type: 'camel' },
          { label: 'snake_case', type: 'snake' },
          { label: 'kebab-case', type: 'kebab' }
        ].map(b => (
          <button
            key={b.type}
            onClick={() => transform(b.type)}
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-surface hover:border-brand-500 text-xs font-mono font-semibold transition-colors"
          >
            {b.label}
          </button>
        ))}
      </div>

      <textarea
        rows={7}
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface font-sans text-sm focus:outline-none focus:border-brand-500 mb-4"
      />

      <div className="flex justify-end gap-2">
        <button
          onClick={onCopy}
          className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy Converted Text'}
        </button>
      </div>
    </div>
  )
}

/* 3. Line Tools (Sort, Deduplicate) */
function LineToolSub({
  text,
  setText,
  onCopy,
  copied,
  mode
}: {
  text: string
  setText: (s: string) => void
  onCopy: () => void
  copied: boolean
  mode: 'sort' | 'dedupe'
}) {
  const process = (action: string) => {
    const lines = text.split('\n')
    if (action === 'dedupe') {
      const unique = Array.from(new Set(lines))
      setText(unique.join('\n'))
    } else if (action === 'sort-az') {
      const sorted = [...lines].sort((a, b) => a.localeCompare(b))
      setText(sorted.join('\n'))
    } else if (action === 'sort-za') {
      const sorted = [...lines].sort((a, b) => b.localeCompare(a))
      setText(sorted.join('\n'))
    } else if (action === 'sort-len') {
      const sorted = [...lines].sort((a, b) => a.length - b.length)
      setText(sorted.join('\n'))
    }
  }

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => process('dedupe')}
          className="px-3.5 py-1.5 rounded-xl border bg-slate-50 dark:bg-dark-surface text-xs font-semibold"
        >
          Remove Duplicate Lines
        </button>
        <button
          onClick={() => process('sort-az')}
          className="px-3.5 py-1.5 rounded-xl border bg-slate-50 dark:bg-dark-surface text-xs font-semibold"
        >
          Sort A &rarr; Z
        </button>
        <button
          onClick={() => process('sort-za')}
          className="px-3.5 py-1.5 rounded-xl border bg-slate-50 dark:bg-dark-surface text-xs font-semibold"
        >
          Sort Z &rarr; A
        </button>
        <button
          onClick={() => process('sort-len')}
          className="px-3.5 py-1.5 rounded-xl border bg-slate-50 dark:bg-dark-surface text-xs font-semibold"
        >
          Sort by Length
        </button>
      </div>

      <textarea
        rows={8}
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-dark-surface text-sm mb-4"
        placeholder="Enter lines to sort or deduplicate..."
      />

      <div className="flex justify-between items-center text-xs text-slate-500">
        <span>Lines: {text.split('\n').length}</span>
        <button onClick={onCopy} className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5">
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy Result'}
        </button>
      </div>
    </div>
  )
}

/* 4. Find and Replace */
function FindReplaceSub({ text, setText, onCopy, copied }: any) {
  const [find, setFind] = useState('')
  const [replace, setReplace] = useState('')
  const [caseSensitive, setCaseSensitive] = useState(false)

  const handleReplace = () => {
    if (!find) return
    const flags = caseSensitive ? 'g' : 'gi'
    const regex = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags)
    setText(text.replace(regex, replace))
  }

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Find text</label>
          <input
            type="text"
            value={find}
            onChange={e => setFind(e.target.value)}
            className="w-full p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Replace with</label>
          <input
            type="text"
            value={replace}
            onChange={e => setReplace(e.target.value)}
            className="w-full p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface"
          />
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={e => setCaseSensitive(e.target.checked)}
          />
          Case Sensitive
        </label>
        <button
          onClick={handleReplace}
          className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold"
        >
          Replace All
        </button>
      </div>

      <textarea
        rows={6}
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm"
      />
    </div>
  )
}

/* 5. Text Reverser */
function TextReverserSub({ text, setText, onCopy, copied }: any) {
  const reverseChars = () => setText(text.split('').reverse().join(''))
  const reverseWords = () => setText(text.split(/\s+/).reverse().join(' '))
  const reverseLines = () => setText(text.split('\n').reverse().join('\n'))

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={reverseChars} className="px-3 py-1.5 border rounded-xl bg-slate-50 dark:bg-dark-surface text-xs font-semibold">
          Reverse Letters
        </button>
        <button onClick={reverseWords} className="px-3 py-1.5 border rounded-xl bg-slate-50 dark:bg-dark-surface text-xs font-semibold">
          Reverse Words
        </button>
        <button onClick={reverseLines} className="px-3 py-1.5 border rounded-xl bg-slate-50 dark:bg-dark-surface text-xs font-semibold">
          Reverse Lines
        </button>
      </div>
      <textarea
        rows={6}
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-4"
      />
      <div className="flex justify-end">
        <button onClick={onCopy} className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

/* 6. Text Diff Checker */
function DiffCheckerSub({ onCopy, copied }: any) {
  const [original, setOriginal] = useState('Online tools should be fast and simple.')
  const [modified, setModified] = useState('Online tools must be fast, modern, and simple.')

  const diffWords = useMemo(() => {
    const origWords = original.split(/\s+/)
    const modWords = modified.split(/\s+/)
    return { origWords, modWords }
  }, [original, modified])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 font-mono">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Original Draft</label>
          <textarea
            rows={5}
            value={original}
            onChange={e => setOriginal(e.target.value)}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-xs"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Modified Draft</label>
          <textarea
            rows={5}
            value={modified}
            onChange={e => setModified(e.target.value)}
            className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-xs"
          />
        </div>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border">
        <span className="text-xs font-semibold text-slate-500 mb-2 block font-mono">Diff Comparison</span>
        <div className="text-sm leading-relaxed">
          {diffWords.modWords.map((word, i) => {
            const isAdded = !diffWords.origWords.includes(word)
            return (
              <span
                key={i}
                className={isAdded ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-semibold px-1 rounded mx-0.5' : 'mx-0.5'}
              >
                {word}{' '}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* 7. Slug Converter */
function SlugConverterSub({ text, setText, onCopy, copied }: any) {
  const slug = useMemo(() => slugify(text), [text])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">Title / Headline Text</label>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-4"
      />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-500">Generated SEO URL Slug:</span>
          <div className="text-xl font-bold text-brand-600 mt-1">{slug}</div>
        </div>
        <button onClick={() => onCopy(slug)} className="px-3 py-1.5 border rounded-lg text-xs">
          {copied ? 'Copied' : 'Copy Slug'}
        </button>
      </div>
    </div>
  )
}

/* 8. Lorem Ipsum */
const LOREM_BASE_TEXT = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.',
  'Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi.'
]

function LoremIpsumSub({ onCopy, copied }: any) {
  const [paragraphs, setParagraphs] = useState('3')
  const [generated, setGenerated] = useState('')

  const handleGen = React.useCallback(() => {
    const p = Math.max(1, parseInt(paragraphs) || 3)
    const res = Array.from({ length: p }, (_, i) => LOREM_BASE_TEXT[i % LOREM_BASE_TEXT.length]).join('\n\n')
    setGenerated(res)
  }, [paragraphs])

  React.useEffect(() => {
    handleGen()
  }, [handleGen])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="flex gap-4 items-center mb-4">
        <label className="text-xs text-slate-500">Paragraphs:</label>
        <input
          type="number"
          min="1"
          max="10"
          value={paragraphs}
          onChange={e => setParagraphs(e.target.value)}
          className="w-20 p-2 border rounded-xl bg-slate-50 dark:bg-dark-surface text-xs"
        />
        <button onClick={handleGen} className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold">
          Regenerate
        </button>
      </div>
      <textarea
        rows={8}
        readOnly
        value={generated}
        className="w-full p-4 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm leading-relaxed mb-4"
      />
      <div className="flex justify-end">
        <button onClick={() => onCopy(generated)} className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold">
          {copied ? 'Copied' : 'Copy Lorem Ipsum'}
        </button>
      </div>
    </div>
  )
}

/* 9. Word Frequency */
function WordFrequencySub({ text, setText, onCopy, copied }: any) {
  const freq = useMemo(() => {
    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(Boolean)
    const map: Record<string, number> = {}
    for (const w of words) {
      map[w] = (map[w] || 0) + 1
    }
    const entries = Object.entries(map).sort((a, b) => b[1] - a[1])
    return { total: words.length, entries: entries.slice(0, 15) }
  }, [text])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <textarea
        rows={4}
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-4"
      />
      <div className="border rounded-xl overflow-hidden text-xs">
        <div className="bg-slate-100 dark:bg-dark-surface p-2.5 font-bold flex justify-between">
          <span>Word</span>
          <span>Count (Frequency %)</span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {freq.entries.map(([word, count]) => {
            const pct = Math.round((count / (freq.total || 1)) * 1000) / 10
            return (
              <div key={word} className="p-2.5 flex justify-between">
                <span className="font-semibold">{word}</span>
                <span>{count} ({pct}%)</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* 10. Text Cleaners */
function TextCleanSub({ text, setText, onCopy, copied, mode }: any) {
  const clean = () => {
    let res = text
    if (mode === 'spaces' || mode === 'all') {
      res = res.replace(/[ \t]+/g, ' ').trim()
    }
    if (mode === 'linebreaks' || mode === 'all') {
      res = res.replace(/(\r\n|\n|\r)/gm, ' ')
    }
    if (mode === 'all') {
      res = res.replace(/<[^>]*>?/gm, '').replace(/[\u200B-\u200D\uFEFF]/g, '')
    }
    setText(res)
  }

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <div className="flex justify-between items-center mb-4">
        <button onClick={clean} className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold">
          Clean Text Now
        </button>
      </div>
      <textarea
        rows={6}
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-4"
      />
      <div className="flex justify-end">
        <button onClick={onCopy} className="px-4 py-2 border rounded-xl text-xs font-semibold">
          {copied ? 'Copied' : 'Copy Cleaned Text'}
        </button>
      </div>
    </div>
  )
}

/* 11. Unicode Inspector */
function UnicodeInspectorSub({ text, setText, onCopy, copied }: any) {
  const chars = useMemo(() => {
    return (Array.from(text) as string[]).slice(0, 20).map((c: string) => ({
      char: c,
      code: `U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`,
      dec: c.charCodeAt(0)
    }))
  }, [text])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <label className="block text-xs text-slate-500 mb-1">Enter characters to inspect</label>
      <input type="text" value={text} onChange={e => setText(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-4" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {chars.map((item, idx) => (
          <div key={idx} className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-center">
            <div className="text-2xl font-bold mb-1">{item.char}</div>
            <div className="text-brand-600 font-bold">{item.code}</div>
            <div className="text-slate-400">Dec: {item.dec}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 12. Emoji Counter */
function EmojiCounterSub({ text, setText, onCopy, copied }: any) {
  const emojiData = useMemo(() => {
    const emojis = text.match(new RegExp('\\p{Extended_Pictographic}', 'gu')) || []
    return {
      count: emojis.length,
      list: emojis.slice(0, 30)
    }
  }, [text])

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <textarea rows={4} value={text} onChange={e => setText(e.target.value)} className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-4" />
      <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl">
        <span className="text-xs text-slate-500">Total Emojis Detected:</span>
        <div className="text-3xl font-bold text-brand-600">{emojiData.count}</div>
      </div>
    </div>
  )
}

/* 13. Social Media Character Counter */
function SocialCharCountSub({ text, setText, onCopy, copied }: any) {
  const len = text.length
  const platforms = [
    { name: 'Twitter / X', max: 280 },
    { name: 'Instagram Bio', max: 150 },
    { name: 'Instagram Caption', max: 2200 },
    { name: 'LinkedIn Post', max: 3000 },
    { name: 'TikTok Bio', max: 80 }
  ]

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm font-mono">
      <textarea
        rows={5}
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-6"
        placeholder="Draft your social post here..."
      />
      <div className="space-y-3">
        {platforms.map(p => {
          const rem = p.max - len
          const pct = Math.min(100, (len / p.max) * 100)
          const isOver = rem < 0
          return (
            <div key={p.name} className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold">{p.name} (Max {p.max})</span>
                <span className={isOver ? 'text-rose-500 font-bold' : 'text-slate-500'}>
                  {len} / {p.max} ({rem} left)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${isOver ? 'bg-rose-500' : pct > 80 ? 'bg-amber-500' : 'bg-brand-500'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

