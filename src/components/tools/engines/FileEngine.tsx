'use client'

import React, { useState, useRef } from 'react'
import {
  Archive,
  Upload,
  Download,
  Copy,
  Check,
  FileCode,
  FileText,
  Music,
  Code,
  Layers,
  Sparkles
} from 'lucide-react'
import JSZip from 'jszip'
import Papa from 'papaparse'
import { ToolItem } from '@/lib/tools/types'

interface EngineProps {
  tool: ToolItem
}

export default function FileEngine({ tool }: EngineProps) {
  const [files, setFiles] = useState<File[]>([])
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [statusMsg, setStatusMsg] = useState('')
  const [downloadBlobUrl, setDownloadBlobUrl] = useState<string | null>(null)
  const [downloadFilename, setDownloadFilename] = useState('download.zip')
  const [extractedFiles, setExtractedFiles] = useState<{ name: string; size: number; url?: string }[]>([])
  const [copied, setCopied] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // 1. ZIP File Creator
  const handleCreateZip = async () => {
    if (files.length === 0) {
      setStatusMsg('Please select files to add to the ZIP archive.')
      return
    }
    try {
      const zip = new JSZip()
      for (const file of files) {
        zip.file(file.name, file)
      }
      const content = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(content)
      setDownloadBlobUrl(url)
      setDownloadFilename('archive.zip')
      setStatusMsg(`Successfully bundled ${files.length} files into archive.zip!`)
    } catch (err: any) {
      setStatusMsg(`Error creating ZIP: ${err.message}`)
    }
  }

  // 2. ZIP File Extractor
  const handleExtractZip = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      try {
        const zip = new JSZip()
        const zipData = await zip.loadAsync(file)
        const entries: { name: string; size: number }[] = []
        zipData.forEach((relativePath, zipEntry) => {
          if (!zipEntry.dir) {
            entries.push({ name: relativePath, size: (zipEntry as any)._data ? (zipEntry as any)._data.uncompressedSize || 0 : 0 })
          }
        })
        setExtractedFiles(entries)
        setStatusMsg(`Extracted ${entries.length} files from ${file.name}.`)
      } catch (err: any) {
        setStatusMsg(`Error opening ZIP archive: ${err.message}`)
      }
    }
  }

  // 3. CSV to JSON (PapaParse)
  const handleCsvToJson = () => {
    try {
      const parsed = Papa.parse(inputText, { header: true, skipEmptyLines: true })
      const json = JSON.stringify(parsed.data, null, 2)
      setOutputText(json)
      setStatusMsg('Successfully converted CSV to JSON!')
    } catch (err: any) {
      setStatusMsg(`CSV parsing error: ${err.message}`)
    }
  }

  // 4. JSON to CSV (PapaParse)
  const handleJsonToCsv = () => {
    try {
      const parsed = JSON.parse(inputText)
      const csv = Papa.unparse(parsed)
      setOutputText(csv)
      setStatusMsg('Successfully converted JSON to CSV!')
    } catch (err: any) {
      setStatusMsg(`Invalid JSON input: ${err.message}`)
    }
  }

  // 5. File Hash Generator (Web Crypto)
  const handleFileHash = async (file: File) => {
    try {
      const buffer = await file.arrayBuffer()
      const hashBuffer = await crypto.subtle.digest('SHA-256', buffer)
      const hashArray = Array.from(new Uint8Array(hashBuffer))
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
      setOutputText(hashHex)
      setStatusMsg(`SHA-256 Hash computed for ${file.name}`)
    } catch (err: any) {
      setStatusMsg(`Error calculating hash: ${err.message}`)
    }
  }

  const subType = tool.subType || 'zip-create'

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* ZIP Creator */}
      {subType === 'zip-create' && (
        <div>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-brand-500 rounded-2xl p-8 text-center cursor-pointer mb-6 bg-slate-50 dark:bg-dark-surface"
          >
            <Archive className="w-10 h-10 mx-auto text-brand-500 mb-2" />
            <p className="text-sm font-semibold">Select files to bundle into ZIP</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={e => e.target.files && setFiles(Array.from(e.target.files))}
              className="hidden"
            />
          </div>

          {files.length > 0 && (
            <div className="mb-4 text-xs font-mono p-3 bg-slate-50 dark:bg-dark-surface rounded-xl border">
              Selected: {files.map(f => f.name).join(', ')}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleCreateZip}
              className="px-5 py-2.5 bg-primary hover:bg-[#b8ff3e] text-black font-semibold text-xs rounded-xl flex items-center gap-2 hover:shadow-[0_0_20px_rgba(167,244,50,0.3)] active:scale-[0.98] transition-all duration-200"
            >
              <Archive className="w-4 h-4" /> Create &amp; Compress ZIP
            </button>
            {downloadBlobUrl && (
              <a
                href={downloadBlobUrl}
                download={downloadFilename}
                className="px-5 py-2.5 bg-primary hover:bg-[#b8ff3e] text-black font-semibold text-xs rounded-xl flex items-center gap-2 hover:shadow-[0_0_20px_rgba(167,244,50,0.3)] active:scale-[0.98] transition-all duration-200"
              >
                <Download className="w-4 h-4" /> Download ZIP
              </a>
            )}
          </div>
        </div>
      )}

      {/* ZIP Extractor */}
      {subType === 'zip-extract' && (
        <div>
          <div className="mb-6">
            <label className="block text-xs font-mono text-slate-500 mb-2">Upload ZIP file to extract:</label>
            <input
              type="file"
              accept=".zip"
              onChange={handleExtractZip}
              className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface text-xs font-mono w-full"
            />
          </div>
          {extractedFiles.length > 0 && (
            <div className="border rounded-xl overflow-hidden font-mono text-xs">
              <div className="bg-slate-100 dark:bg-dark-surface p-2.5 font-bold">Extracted Archive Contents</div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {extractedFiles.map((item, idx) => (
                  <div key={idx} className="p-2.5 flex justify-between">
                    <span>{item.name}</span>
                    <span className="text-slate-400">{item.size} bytes</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* CSV <-> JSON Converter */}
      {(subType === 'csv-to-json' || subType === 'json-to-csv') && (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4 font-mono text-xs">
            <div>
              <label className="block text-slate-500 mb-1 font-semibold">
                {subType === 'csv-to-json' ? 'Input CSV Text:' : 'Input JSON Array:'}
              </label>
              <textarea
                rows={10}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder={
                  subType === 'csv-to-json'
                    ? 'id,name,role\n1,Alex,Developer\n2,Taylor,Designer'
                    : '[{"id":1,"name":"Alex"},{"id":2,"name":"Taylor"}]'
                }
                className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface"
              />
            </div>
            <div>
              <label className="block text-slate-500 mb-1 font-semibold">Converted Output:</label>
              <textarea
                rows={10}
                readOnly
                value={outputText}
                placeholder="Result will appear here..."
                className="w-full p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface"
              />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={subType === 'csv-to-json' ? handleCsvToJson : handleJsonToCsv}
              className="px-5 py-2.5 bg-primary hover:bg-[#b8ff3e] text-black font-semibold text-xs rounded-xl hover:shadow-[0_0_20px_rgba(167,244,50,0.3)] active:scale-[0.98] transition-all duration-200"
            >
              Convert Now
            </button>
            {outputText && (
              <button
                onClick={handleCopy}
                className="px-4 py-2 border rounded-xl text-xs font-semibold flex items-center gap-1.5"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy Output'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* File Hash Generator */}
      {subType === 'file-hash' && (
        <div className="font-mono text-xs">
          <label className="block text-slate-500 mb-2">Upload any file to calculate SHA-256 checksum:</label>
          <input
            type="file"
            onChange={e => e.target.files && handleFileHash(e.target.files[0])}
            className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface w-full mb-4"
          />
          {outputText && (
            <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">SHA-256 Hash:</span>
                <span className="text-sm font-bold text-brand-600 break-all">{outputText}</span>
              </div>
              <button onClick={handleCopy} className="px-3 py-1.5 border rounded-lg shrink-0 ml-3">
                {copied ? 'Copied' : 'Copy Hash'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* File Size Converter */}
      {subType === 'file-size' && <FileSizeConverterSub />}

      {/* Status Output */}
      {statusMsg && (
        <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-dark-surface border text-xs font-mono text-slate-600 dark:text-slate-300">
          {statusMsg}
        </div>
      )}
    </div>
  )
}

function FileSizeConverterSub() {
  const [bytes, setBytes] = useState('10485760') // 10 MB

  const num = parseFloat(bytes) || 0
  const kb = num / 1024
  const mb = kb / 1024
  const gb = mb / 1024
  const tb = gb / 1024

  return (
    <div className="font-mono text-xs">
      <label className="block text-slate-500 mb-1">Enter File Size in Bytes:</label>
      <input
        type="number"
        value={bytes}
        onChange={e => setBytes(e.target.value)}
        className="w-full max-w-sm p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface text-sm mb-4"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block">Kilobytes (KB)</span>
          <span className="text-lg font-bold text-slate-900 dark:text-white">{kb.toFixed(2)} KB</span>
        </div>
        <div className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block">Megabytes (MB)</span>
          <span className="text-lg font-bold text-brand-600">{mb.toFixed(2)} MB</span>
        </div>
        <div className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block">Gigabytes (GB)</span>
          <span className="text-lg font-bold text-slate-900 dark:text-white">{gb.toFixed(4)} GB</span>
        </div>
        <div className="p-3 border rounded-xl bg-slate-50 dark:bg-dark-surface">
          <span className="text-slate-400 block">Terabytes (TB)</span>
          <span className="text-lg font-bold text-slate-900 dark:text-white">{tb.toFixed(6)} TB</span>
        </div>
      </div>
    </div>
  )
}

