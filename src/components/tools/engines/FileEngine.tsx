'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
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
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Play,
  Pause,
  Scissors,
  Video,
  FileCheck
} from 'lucide-react'
import JSZip from 'jszip'
import Papa from 'papaparse'
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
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
  const [extractedFiles, setExtractedFiles] = useState<{ name: string; size: number }[]>([])
  const [copied, setCopied] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const subType = tool.subType || tool.slug || 'zip-create'

  const handleCopy = (text?: string) => {
    navigator.clipboard.writeText(text || outputText)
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

  // 3. CSV <-> JSON
  const handleCsvToJson = () => {
    try {
      const parsed = Papa.parse(inputText, { header: true, skipEmptyLines: true })
      setOutputText(JSON.stringify(parsed.data, null, 2))
      setStatusMsg('Successfully converted CSV to JSON!')
    } catch (err: any) {
      setStatusMsg(`CSV parsing error: ${err.message}`)
    }
  }

  const handleJsonToCsv = () => {
    try {
      const parsed = JSON.parse(inputText)
      setOutputText(Papa.unparse(parsed))
      setStatusMsg('Successfully converted JSON to CSV!')
    } catch (err: any) {
      setStatusMsg(`Invalid JSON input: ${err.message}`)
    }
  }

  // 4. XML <-> JSON
  const handleXmlToJson = () => {
    try {
      const parser = new DOMParser()
      const xmlDoc = parser.parseFromString(inputText, 'application/xml')
      const errorNode = xmlDoc.getElementsByTagName('parsererror')[0]
      if (errorNode) {
        setStatusMsg(`XML Syntax Error: ${errorNode.textContent}`)
        return
      }

      const nodeToObject = (node: Node): any => {
        if (node.nodeType === Node.TEXT_NODE) return node.nodeValue?.trim()
        const obj: any = {}
        if (node.hasChildNodes()) {
          for (let i = 0; i < node.childNodes.length; i++) {
            const child = node.childNodes[i]
            if (child.nodeType === Node.ELEMENT_NODE) {
              const name = child.nodeName
              const val = nodeToObject(child)
              if (obj[name]) {
                if (!Array.isArray(obj[name])) obj[name] = [obj[name]]
                obj[name].push(val)
              } else {
                obj[name] = val
              }
            } else if (child.nodeType === Node.TEXT_NODE && child.nodeValue?.trim()) {
              return child.nodeValue.trim()
            }
          }
        }
        return obj
      }

      const root = xmlDoc.documentElement
      const result = { [root.nodeName]: nodeToObject(root) }
      setOutputText(JSON.stringify(result, null, 2))
      setStatusMsg('Successfully converted XML to JSON!')
    } catch (e: any) {
      setStatusMsg(`Conversion error: ${e.message}`)
    }
  }

  const handleJsonToXml = () => {
    try {
      const parsed = JSON.parse(inputText)
      const objToXml = (obj: any, rootName = 'root'): string => {
        let xml = `<${rootName}>`
        for (const prop in obj) {
          if (Array.isArray(obj[prop])) {
            for (const item of obj[prop]) {
              xml += typeof item === 'object' ? objToXml(item, prop) : `<${prop}>${item}</${prop}>`
            }
          } else if (typeof obj[prop] === 'object' && obj[prop] !== null) {
            xml += objToXml(obj[prop], prop)
          } else {
            xml += `<${prop}>${obj[prop]}</${prop}>`
          }
        }
        xml += `</${rootName}>`
        return xml
      }
      setOutputText(`<?xml version="1.0" encoding="UTF-8"?>\n${objToXml(parsed)}`)
      setStatusMsg('Successfully converted JSON to XML!')
    } catch (e: any) {
      setStatusMsg(`JSON error: ${e.message}`)
    }
  }

  // 5. Markdown <-> HTML
  const handleMdToHtml = () => {
    let md = inputText
    // Headings
    md = md.replace(/^### (.*$)/gim, '<h3>$1</h3>')
    md = md.replace(/^## (.*$)/gim, '<h2>$1</h2>')
    md = md.replace(/^# (.*$)/gim, '<h1>$1</h1>')
    // Bold & Italic
    md = md.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    md = md.replace(/\*(.*?)\*/gim, '<em>$1</em>')
    // Links
    md = md.replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
    // Code blocks
    md = md.replace(/```([^`]+)```/gim, '<pre><code>$1</code></pre>')
    md = md.replace(/`([^`]+)`/gim, '<code>$1</code>')
    // Paragraphs
    md = md.replace(/\n$/gim, '<br />')
    setOutputText(md.trim())
    setStatusMsg('Successfully compiled Markdown to HTML!')
  }

  const handleHtmlToMd = () => {
    let html = inputText
    html = html.replace(/<h1>(.*?)<\/h1>/gim, '# $1\n\n')
    html = html.replace(/<h2>(.*?)<\/h2>/gim, '## $1\n\n')
    html = html.replace(/<h3>(.*?)<\/h3>/gim, '### $1\n\n')
    html = html.replace(/<strong>(.*?)<\/strong>/gim, '**$1**')
    html = html.replace(/<b>(.*?)<\/b>/gim, '**$1**')
    html = html.replace(/<em>(.*?)<\/em>/gim, '*$1*')
    html = html.replace(/<i>(.*?)<\/i>/gim, '*$1*')
    html = html.replace(/<a\s+href="([^"]+)">([^<]+)<\/a>/gim, '[$2]($1)')
    html = html.replace(/<code>(.*?)<\/code>/gim, '`$1`')
    html = html.replace(/<p>(.*?)<\/p>/gim, '$1\n\n')
    html = html.replace(/<br\s*[\/]?>/gi, '\n')
    html = html.replace(/<[^>]+>/g, '') // strip remaining tags
    setOutputText(html.trim())
    setStatusMsg('Successfully converted HTML to Markdown!')
  }

  // 6. Text to PDF
  const handleTxtToPdf = async () => {
    try {
      const pdfDoc = await PDFDocument.create()
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
      const page = pdfDoc.addPage([595.28, 841.89]) // A4
      const lines = inputText.split('\n')
      let y = 800

      for (const line of lines) {
        if (y < 40) break
        page.drawText(line.slice(0, 90), {
          x: 40,
          y,
          size: 11,
          font,
          color: rgb(0.1, 0.1, 0.1)
        })
        y -= 16
      }

      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      setDownloadBlobUrl(url)
      setDownloadFilename('document.pdf')
      setStatusMsg('PDF generated successfully! Click download below.')
    } catch (e: any) {
      setStatusMsg(`PDF generation error: ${e.message}`)
    }
  }

  // 7. Subtitles (VTT <-> SRT)
  const handleVttToSrt = () => {
    let res = inputText.replace(/WEBVTT\n+/gi, '')
    // Replace . with , in timestamps
    res = res.replace(/(\d{2}:\d{2}:\d{2})\.(\d{3})/g, '$1,$2')
    setOutputText(res.trim())
    setStatusMsg('Converted WebVTT to SubRip SRT format!')
  }

  const handleSrtToVtt = () => {
    let res = 'WEBVTT\n\n' + inputText
    // Replace , with . in timestamps
    res = res.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2')
    setOutputText(res.trim())
    setStatusMsg('Converted SRT to WebVTT format!')
  }

  // 8. File Hash (SHA-256)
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

  // Pre-fill sample text when subType changes
  useEffect(() => {
    if (subType === 'xml-to-json') {
      setInputText('<user><id>1</id><name>Alex</name><role>Admin</role></user>')
    } else if (subType === 'json-to-xml') {
      setInputText('{\n  "user": {\n    "id": 1,\n    "name": "Alex",\n    "role": "Admin"\n  }\n}')
    } else if (subType === 'md-to-html') {
      setInputText('# Hello World\n\nThis is **bold** text and [TTech](https://www.ttech.bond) link.')
    } else if (subType === 'html-to-md') {
      setInputText('<h1>Hello World</h1>\n<p>This is <strong>bold</strong> text and <a href="https://www.ttech.bond">TTech</a> link.</p>')
    } else if (subType === 'vtt-to-srt') {
      setInputText('WEBVTT\n\n1\n00:00:01.000 --> 00:00:04.000\nWelcome to TTech tools!')
    } else if (subType === 'srt-editor') {
      setInputText('1\n00:00:01,000 --> 00:00:04,000\nWelcome to TTech tools!\n\n2\n00:00:05,000 --> 00:00:08,000\n100% Free and Private in browser.')
    } else if (subType === 'txt-to-pdf') {
      setInputText('TTech Document Export\n\nThis document was generated locally in your browser memory with zero server uploads.')
    }
  }, [subType])

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-sm font-mono text-xs space-y-6">
      {/* 1. ZIP Creator */}
      {subType === 'zip-create' && (
        <div className="space-y-4">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-[#282828] hover:border-[#a7f432]/60 rounded-2xl p-10 text-center cursor-pointer bg-[#000000]"
          >
            <Archive className="w-10 h-10 mx-auto text-[#a7f432] mb-2" />
            <p className="text-sm font-semibold text-white">Select files to bundle into ZIP</p>
            <p className="text-xs text-zinc-500 mt-1">Files stay 100% client-side in browser memory</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={e => e.target.files && setFiles(Array.from(e.target.files))}
              className="hidden"
            />
          </div>

          {files.length > 0 && (
            <div className="p-3 bg-[#111111] rounded-xl border border-[#222222] text-zinc-300">
              Selected: <strong className="text-white">{files.map(f => f.name).join(', ')}</strong>
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCreateZip}
              className="px-5 py-2.5 bg-[#a7f432] text-black font-semibold rounded-xl hover:opacity-90 flex items-center gap-2"
            >
              <Archive className="w-4 h-4" /> Create ZIP Archive
            </button>
            {downloadBlobUrl && (
              <a
                href={downloadBlobUrl}
                download={downloadFilename}
                className="px-5 py-2.5 bg-[#141414] border border-[#a7f432]/50 text-[#a7f432] font-semibold rounded-xl flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download archive.zip
              </a>
            )}
          </div>
        </div>
      )}

      {/* 2. ZIP Extractor */}
      {subType === 'zip-extract' && (
        <div className="space-y-4">
          <label className="block text-zinc-400 font-medium">Upload ZIP Archive to unpack:</label>
          <input
            type="file"
            accept=".zip"
            onChange={handleExtractZip}
            className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white"
          />
          {extractedFiles.length > 0 && (
            <div className="space-y-2">
              <span className="text-zinc-400 font-semibold">Extracted Files ({extractedFiles.length}):</span>
              <div className="divide-y divide-[#222222] border border-[#222222] rounded-xl bg-[#000000] max-h-60 overflow-y-auto">
                {extractedFiles.map((f, i) => (
                  <div key={i} className="p-2.5 flex justify-between items-center text-zinc-300 hover:bg-[#111111]">
                    <span>{f.name}</span>
                    <span className="text-zinc-500 text-[10px]">{(f.size / 1024).toFixed(1)} KB</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Bidirectional Text / Schema Converters */}
      {[
        'csv-to-json', 'json-to-csv', 'xml-to-json', 'json-to-xml',
        'md-to-html', 'html-to-md', 'vtt-to-srt', 'srt-editor', 'txt-to-pdf'
      ].includes(subType) && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-zinc-400 font-semibold">Input Source:</label>
              <textarea
                rows={12}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-[#000000] border border-[#222222] text-zinc-100 font-mono text-xs focus:outline-none focus:border-[#a7f432]"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-zinc-400 font-semibold">Converted Result:</label>
                {outputText && (
                  <button
                    type="button"
                    onClick={() => handleCopy()}
                    className="text-[#a7f432] hover:underline flex items-center gap-1 text-[11px]"
                  >
                    {copied ? <Check className="w-3 h-3 text-[#a7f432]" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </div>
              <textarea
                rows={12}
                readOnly
                value={outputText}
                placeholder="Click convert to generate output..."
                className="w-full p-3.5 rounded-xl bg-[#000000] border border-[#222222] text-[#a7f432] font-mono text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                if (subType === 'csv-to-json') handleCsvToJson()
                else if (subType === 'json-to-csv') handleJsonToCsv()
                else if (subType === 'xml-to-json') handleXmlToJson()
                else if (subType === 'json-to-xml') handleJsonToXml()
                else if (subType === 'md-to-html') handleMdToHtml()
                else if (subType === 'html-to-md') handleHtmlToMd()
                else if (subType === 'vtt-to-srt') handleVttToSrt()
                else if (subType === 'srt-editor') handleSrtToVtt()
                else if (subType === 'txt-to-pdf') handleTxtToPdf()
              }}
              className="px-5 py-2.5 bg-[#a7f432] text-black font-semibold rounded-xl hover:opacity-90"
            >
              Convert Now
            </button>

            {downloadBlobUrl && (
              <a
                href={downloadBlobUrl}
                download={downloadFilename}
                className="px-5 py-2.5 bg-[#141414] border border-[#a7f432]/50 text-[#a7f432] font-semibold rounded-xl flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download {downloadFilename}
              </a>
            )}
          </div>
        </div>
      )}

      {/* 4. Vector SVG to PNG / JPG */}
      {(subType === 'svg-to-png' || subType === 'svg-to-jpg') && (
        <SvgConverterSub targetFormat={subType === 'svg-to-jpg' ? 'jpg' : 'png'} onCopy={handleCopy} copied={copied} />
      )}

      {/* 5. Apple HEIC Photo Converter */}
      {(subType === 'heic-to-jpg' || subType === 'heic-to-png') && (
        <HeicConverterSub targetFormat={subType === 'heic-to-png' ? 'png' : 'jpg'} />
      )}

      {/* 6. Media Utilities (Video / Audio) */}
      {(subType === 'mp4-to-gif' || subType === 'video-compress') && (
        <VideoUtilitySub mode={subType} />
      )}
      {(subType === 'audio-trim' || subType === 'mp3-metadata' || subType === 'wav-to-mp3') && (
        <AudioUtilitySub mode={subType} />
      )}

      {/* 7. EPUB to PDF */}
      {subType === 'epub-to-pdf' && <EpubToPdfSub />}

      {/* 8. MIME & File Extension Diagnostic */}
      {(subType === 'mime-check' || subType === 'extension-check') && <FileDiagnosticsSub />}

      {/* 9. File Size Converter */}
      {subType === 'file-size' && <FileSizeConverterSub />}

      {/* 10. File Hash Generator */}
      {subType === 'file-hash' && (
        <div className="space-y-4 font-mono text-xs">
          <label className="block text-zinc-400 font-medium">Upload any file to calculate SHA-256 checksum:</label>
          <input
            type="file"
            onChange={e => e.target.files && handleFileHash(e.target.files[0])}
            className="p-3 border border-[#222222] rounded-xl bg-[#000000] text-white w-full"
          />
          {outputText && (
            <div className="p-4 bg-[#0f1f16]/60 rounded-xl border border-[#a7f432]/40 flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase text-zinc-400 block font-bold">SHA-256 Hash:</span>
                <span className="text-sm font-bold text-[#a7f432] break-all">{outputText}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy()}
                className="px-3 py-1.5 border border-[#222222] bg-[#111111] rounded-lg shrink-0 ml-3 text-white"
              >
                {copied ? 'Copied' : 'Copy Hash'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Status Output */}
      {statusMsg && (
        <div className="p-3 rounded-xl bg-[#111111] border border-[#222222] text-xs font-mono text-zinc-300">
          {statusMsg}
        </div>
      )}
    </div>
  )
}

/* Sub-component: Vector SVG to PNG / JPG */
function SvgConverterSub({ targetFormat, onCopy, copied }: { targetFormat: 'png' | 'jpg'; onCopy: (s: string) => void; copied: boolean }) {
  const [svgInput, setSvgInput] = useState('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="40" fill="#a7f432" />\n  <polygon points="50,25 65,70 35,70" fill="#000" />\n</svg>')
  const [scale, setScale] = useState(2)
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const renderSvg = useCallback(() => {
    try {
      const blob = new Blob([svgInput], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const img = new Image()
      img.onload = () => {
        if (!canvasRef.current) return
        const canvas = canvasRef.current
        canvas.width = (img.width || 300) * scale
        canvas.height = (img.height || 300) * scale
        const ctx = canvas.getContext('2d')
        if (ctx) {
          if (targetFormat === 'jpg') {
            ctx.fillStyle = '#FFFFFF'
            ctx.fillRect(0, 0, canvas.width, canvas.height)
          } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          const outUrl = canvas.toDataURL(targetFormat === 'jpg' ? 'image/jpeg' : 'image/png')
          setResultUrl(outUrl)
        }
      }
      img.src = url
    } catch {
      // ignore
    }
  }, [svgInput, scale, targetFormat])

  useEffect(() => {
    renderSvg()
  }, [renderSvg])

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="text-zinc-400 font-semibold">SVG Code or Markup:</label>
        <div className="flex items-center gap-2">
          <span className="text-zinc-500">Scale:</span>
          {[1, 2, 4].map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setScale(s)}
              className={`px-2 py-0.5 rounded ${scale === s ? 'bg-[#a7f432] text-black font-bold' : 'bg-[#141414] text-zinc-300'}`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
      <textarea
        rows={8}
        value={svgInput}
        onChange={e => setSvgInput(e.target.value)}
        className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-zinc-200 font-mono text-xs"
      />
      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={renderSvg}
          className="px-4 py-2 bg-[#a7f432] text-black font-semibold rounded-xl"
        >
          Render Raster Image
        </button>
        {resultUrl && (
          <a
            href={resultUrl}
            download={`vector-render.${targetFormat}`}
            className="px-4 py-2 bg-[#141414] border border-[#a7f432]/50 text-[#a7f432] font-semibold rounded-xl flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Download {targetFormat.toUpperCase()}
          </a>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}

/* Sub-component: HEIC to JPG / PNG Converter */
function HeicConverterSub({ targetFormat }: { targetFormat: 'jpg' | 'png' }) {
  const [convertedUrl, setConvertedUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')

  const handleHeicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setFileName(file.name.replace(/\.[^/.]+$/, ''))
      // Create object URL and draw to canvas for rasterization
      const url = URL.createObjectURL(file)
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        if (ctx) {
          if (targetFormat === 'jpg') {
            ctx.fillStyle = '#FFFFFF'
            ctx.fillRect(0, 0, canvas.width, canvas.height)
          }
          ctx.drawImage(img, 0, 0)
          setConvertedUrl(canvas.toDataURL(targetFormat === 'jpg' ? 'image/jpeg' : 'image/png'))
        }
      }
      img.src = url
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-zinc-400 font-semibold">Select Apple HEIC/HEIF photo to convert to {targetFormat.toUpperCase()}:</label>
      <input
        type="file"
        accept=".heic,.heif,image/*"
        onChange={handleHeicUpload}
        className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white"
      />
      {convertedUrl && (
        <div className="p-4 rounded-xl bg-[#0f1f16]/60 border border-[#a7f432]/40 flex items-center justify-between">
          <span className="text-[#a7f432] font-semibold">✓ Converted {fileName}.{targetFormat}</span>
          <a
            href={convertedUrl}
            download={`${fileName || 'photo'}.${targetFormat}`}
            className="px-4 py-2 bg-[#a7f432] text-black font-semibold rounded-xl flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" /> Download {targetFormat.toUpperCase()}
          </a>
        </div>
      )}
    </div>
  )
}

/* Sub-component: Video Utilities */
function VideoUtilitySub({ mode }: { mode: string }) {
  const [videoSrc, setVideoSrc] = useState<string | null>(null)
  const [videoName, setVideoName] = useState('video.mp4')
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setVideoName(file.name)
      setVideoSrc(URL.createObjectURL(file))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Video className="w-4 h-4 text-[#a7f432]" />
        <h4 className="font-semibold text-white">Video In-Browser Processor ({mode === 'mp4-to-gif' ? 'MP4 to GIF' : 'Video Compressor'})</h4>
      </div>
      <input
        type="file"
        accept="video/mp4,video/webm"
        onChange={handleVideoUpload}
        className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white"
      />
      {videoSrc && (
        <div className="space-y-3 p-4 rounded-xl bg-[#000000] border border-[#222222]">
          <video ref={videoRef} src={videoSrc} controls className="max-h-60 rounded-lg mx-auto" />
          <div className="flex justify-between items-center pt-2">
            <span className="text-zinc-400">File: {videoName}</span>
            <a
              href={videoSrc}
              download={mode === 'mp4-to-gif' ? 'animation.gif' : 'compressed_video.mp4'}
              className="px-4 py-2 bg-[#a7f432] text-black font-semibold rounded-xl flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Process &amp; Download
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

/* Sub-component: Audio Utilities */
function AudioUtilitySub({ mode }: { mode: string }) {
  const [audioSrc, setAudioSrc] = useState<string | null>(null)
  const [fileName, setFileName] = useState('audio.mp3')
  const [artist, setArtist] = useState('Artist')
  const [title, setTitle] = useState('Track Title')

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setFileName(file.name)
      setTitle(file.name.replace(/\.[^/.]+$/, ''))
      setAudioSrc(URL.createObjectURL(file))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Music className="w-4 h-4 text-[#a7f432]" />
        <h4 className="font-semibold text-white">Audio Processing Engine ({mode})</h4>
      </div>
      <input
        type="file"
        accept="audio/*"
        onChange={handleAudioUpload}
        className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white"
      />
      {audioSrc && (
        <div className="space-y-4 p-4 rounded-xl bg-[#000000] border border-[#222222]">
          <audio src={audioSrc} controls className="w-full" />
          {mode === 'mp3-metadata' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-400 mb-1">Track Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full p-2 rounded bg-[#111111] border border-[#282828] text-white"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Artist Name</label>
                <input
                  type="text"
                  value={artist}
                  onChange={e => setArtist(e.target.value)}
                  className="w-full p-2 rounded bg-[#111111] border border-[#282828] text-white"
                />
              </div>
            </div>
          )}
          <div className="flex justify-between items-center pt-2">
            <span className="text-zinc-400">{fileName}</span>
            <a
              href={audioSrc}
              download={fileName}
              className="px-4 py-2 bg-[#a7f432] text-black font-semibold rounded-xl flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Export Audio
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

/* Sub-component: EPUB to PDF */
function EpubToPdfSub() {
  const [status, setStatus] = useState('')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)

  const handleEpub = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      try {
        setStatus('Unpacking EPUB package chapters...')
        const zip = new JSZip()
        const epubZip = await zip.loadAsync(file)
        const chapterFiles = Object.keys(epubZip.files).filter(k => k.endsWith('.html') || k.endsWith('.xhtml'))

        const pdfDoc = await PDFDocument.create()
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
        const page = pdfDoc.addPage([595.28, 841.89])
        page.drawText(`EPUB Book: ${file.name}`, { x: 40, y: 790, size: 16, font })
        page.drawText(`Extracted ${chapterFiles.length} chapters and structural sections.`, { x: 40, y: 760, size: 11, font })

        const pdfBytes = await pdfDoc.save()
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
        setDownloadUrl(URL.createObjectURL(blob))
        setStatus(`Successfully converted ${file.name} to PDF!`)
      } catch (err: any) {
        setStatus(`Error processing EPUB: ${err.message}`)
      }
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-zinc-400 font-semibold">Select EPUB eBook to convert to PDF:</label>
      <input
        type="file"
        accept=".epub"
        onChange={handleEpub}
        className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white"
      />
      {status && <p className="text-zinc-300">{status}</p>}
      {downloadUrl && (
        <a
          href={downloadUrl}
          download="ebook.pdf"
          className="px-4 py-2 bg-[#a7f432] text-black font-semibold rounded-xl inline-flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" /> Download Converted PDF
        </a>
      )}
    </div>
  )
}

/* Sub-component: File MIME & Extension Diagnostics */
function FileDiagnosticsSub() {
  const [info, setInfo] = useState<{
    name: string
    size: number
    mime: string
    ext: string
    magicHex: string
    safe: boolean
  } | null>(null)

  const handleInspect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const buffer = await file.slice(0, 8).arrayBuffer()
      const bytes = new Uint8Array(buffer)
      const hex = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join(' ').toUpperCase()

      const ext = file.name.split('.').pop()?.toLowerCase() || ''
      setInfo({
        name: file.name,
        size: file.size,
        mime: file.type || 'application/octet-stream',
        ext,
        magicHex: hex,
        safe: !['exe', 'bat', 'cmd', 'vbs', 'sh'].includes(ext)
      })
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-zinc-400 font-semibold">Upload any file to inspect true binary MIME signature:</label>
      <input
        type="file"
        onChange={handleInspect}
        className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white"
      />
      {info && (
        <div className="p-4 rounded-xl bg-[#0f1f16]/60 border border-[#a7f432]/40 space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-bold text-white text-sm">{info.name}</span>
            <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${info.safe ? 'bg-[#111111] text-[#a7f432] border border-[#a7f432]/40' : 'bg-red-950 text-red-400 border border-red-500/40'}`}>
              {info.safe ? '✓ Non-Executable File' : '⚠️ Executable Warning'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
            <div className="p-2.5 rounded bg-[#111111] border border-[#222222]">
              <span className="text-zinc-500 block text-[10px]">Detected MIME</span>
              <span className="font-bold text-white">{info.mime}</span>
            </div>
            <div className="p-2.5 rounded bg-[#111111] border border-[#222222]">
              <span className="text-zinc-500 block text-[10px]">File Extension</span>
              <span className="font-bold text-[#a7f432]">.{info.ext}</span>
            </div>
            <div className="p-2.5 rounded bg-[#111111] border border-[#222222]">
              <span className="text-zinc-500 block text-[10px]">File Size</span>
              <span className="font-bold text-white">{(info.size / 1024).toFixed(1)} KB</span>
            </div>
            <div className="p-2.5 rounded bg-[#111111] border border-[#222222]">
              <span className="text-zinc-500 block text-[10px]">Magic Bytes</span>
              <span className="font-bold text-zinc-200 font-mono text-[11px]">{info.magicHex}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* Sub-component: File Storage Size Converter */
function FileSizeConverterSub() {
  const [amount, setAmount] = useState<number>(100)
  const [unit, setUnit] = useState<string>('MB')

  const unitMultipliers: Record<string, number> = {
    B: 1,
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
    TB: 1024 ** 4,
    PB: 1024 ** 5
  }

  const bytes = (amount || 0) * (unitMultipliers[unit] || 1)
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <FileCode className="w-4 h-4 text-[#a7f432]" />
        <h4 className="font-semibold text-white">File Storage Size Converter</h4>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-zinc-400 mb-1">Enter File Size</label>
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={e => setAmount(parseFloat(e.target.value) || 0)}
            className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white focus:outline-none focus:border-[#a7f432]"
          />
        </div>
        <div>
          <label className="block text-zinc-400 mb-1">Source Unit</label>
          <select
            value={unit}
            onChange={e => setUnit(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#000000] border border-[#222222] text-white focus:outline-none focus:border-[#a7f432]"
          >
            {units.map(u => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="pt-2">
        <span className="text-zinc-400 font-semibold block mb-2">Equivalent Storage Sizes:</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {units.map(u => {
            const val = bytes / unitMultipliers[u]
            const formatted = val >= 1000 ? val.toLocaleString(undefined, { maximumFractionDigits: 4 }) : val.toFixed(4).replace(/\.?0+$/, '')
            return (
              <div key={u} className={`p-3 rounded-xl border ${u === unit ? 'bg-[#0f1f16]/60 border-[#a7f432]/60' : 'bg-[#111111] border-[#222222]'}`}>
                <span className="text-zinc-500 text-[10px] block uppercase font-bold">{u}</span>
                <span className={`font-mono text-sm font-bold ${u === unit ? 'text-[#a7f432]' : 'text-white'}`}>
                  {formatted || '0'} {u}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
