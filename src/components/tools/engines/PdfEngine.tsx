'use client'

import React, { useState, useRef } from 'react'
import {
  FileText,
  Upload,
  Download,
  RotateCw,
  Lock,
  Unlock,
  Layers,
  Sparkles,
  Check,
  AlertCircle,
  FileCode
} from 'lucide-react'
import { PDFDocument, rgb, degrees } from 'pdf-lib'
import { ToolItem } from '@/lib/tools/types'

interface EngineProps {
  tool: ToolItem
}

export default function PdfEngine({ tool }: EngineProps) {
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [metadata, setMetadata] = useState<Record<string, string> | null>(null)
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL')
  const [password, setPassword] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
      setStatusMessage('')
      setDownloadUrl(null)
      setMetadata(null)
    }
  }

  // PDF Merger using pdf-lib
  const handleMerge = async () => {
    if (files.length < 2) {
      setStatusMessage('Please select at least 2 PDF files to merge.')
      return
    }
    setProcessing(true)
    try {
      const mergedPdf = await PDFDocument.create()
      for (const file of files) {
        const bytes = await file.arrayBuffer()
        const pdf = await PDFDocument.load(bytes)
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
        copiedPages.forEach(page => mergedPdf.addPage(page))
      }
      const pdfBytes = await mergedPdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setStatusMessage(`Successfully merged ${files.length} PDF files!`)
    } catch (err: any) {
      setStatusMessage(`Error merging PDFs: ${err.message || 'Corrupted or password-protected PDF'}`)
    } finally {
      setProcessing(false)
    }
  }

  // Image to PDF converter
  const handleImagesToPdf = async () => {
    if (files.length === 0) {
      setStatusMessage('Please select image files (JPG or PNG) to convert.')
      return
    }
    setProcessing(true)
    try {
      const pdfDoc = await PDFDocument.create()
      for (const file of files) {
        const bytes = await file.arrayBuffer()
        let img
        if (file.type.includes('png') || file.name.endsWith('.png')) {
          img = await pdfDoc.embedPng(bytes)
        } else {
          img = await pdfDoc.embedJpg(bytes)
        }
        const page = pdfDoc.addPage([img.width, img.height])
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height })
      }
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setStatusMessage(`Successfully converted ${files.length} images to a single PDF!`)
    } catch (err: any) {
      setStatusMessage(`Conversion error: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // PDF Page Rotator
  const handleRotate = async () => {
    if (files.length === 0) return
    setProcessing(true)
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const pages = pdf.getPages()
      pages.forEach(p => {
        p.setRotation(degrees((p.getRotation().angle + 90) % 360))
      })
      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setStatusMessage('Successfully rotated all PDF pages 90 degrees clockwise!')
    } catch (err: any) {
      setStatusMessage(`Error rotating PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // PDF Watermark Tool
  const handleWatermark = async () => {
    if (files.length === 0) return
    setProcessing(true)
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const pages = pdf.getPages()
      pages.forEach(page => {
        const { width, height } = page.getSize()
        page.drawText(watermarkText || 'CONFIDENTIAL', {
          x: width / 4,
          y: height / 2,
          size: 48,
          color: rgb(0.85, 0.2, 0.2),
          opacity: 0.35,
          rotate: degrees(45)
        })
      })
      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setStatusMessage('Watermark stamp applied across all pages!')
    } catch (err: any) {
      setStatusMessage(`Error applying watermark: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // PDF Metadata Viewer & Inspector
  const handleInspectMetadata = async () => {
    if (files.length === 0) return
    setProcessing(true)
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true })
      setMetadata({
        'Page Count': pdf.getPageCount().toString(),
        Title: pdf.getTitle() || 'None',
        Author: pdf.getAuthor() || 'None',
        Subject: pdf.getSubject() || 'None',
        Creator: pdf.getCreator() || 'None',
        Producer: pdf.getProducer() || 'None',
        'Creation Date': pdf.getCreationDate() ? pdf.getCreationDate()!.toLocaleDateString() : 'Unknown'
      })
      setStatusMessage('Metadata extracted successfully.')
    } catch (err: any) {
      setStatusMessage(`Could not parse metadata: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // Document Page Numbering
  const handleNumbering = async () => {
    if (files.length === 0) return
    setProcessing(true)
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const pages = pdf.getPages()
      const total = pages.length
      pages.forEach((p, idx) => {
        const { width } = p.getSize()
        p.drawText(`Page ${idx + 1} of ${total}`, {
          x: width / 2 - 30,
          y: 20,
          size: 10,
          color: rgb(0.3, 0.3, 0.3)
        })
      })
      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setStatusMessage(`Page numbers (Page 1 to ${total}) added to footer!`)
    } catch (err: any) {
      setStatusMessage(`Error adding page numbers: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  const subType = tool.subType || 'merge'

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* Upload Drag & Drop Area */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-brand-500 rounded-2xl p-8 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-dark-surface/50 mb-6"
      >
        <Upload className="w-10 h-10 mx-auto text-brand-500 mb-3" />
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          Click to upload file(s) or drag &amp; drop here
        </p>
        <p className="text-xs text-slate-400 mt-1">
          {subType.includes('jpg-to-pdf') || subType.includes('png-to-pdf')
            ? 'Supports JPG, JPEG, and PNG images'
            : 'Supports PDF documents (.pdf)'}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple={subType === 'merge' || subType.includes('to-pdf')}
          accept={
            subType.includes('jpg-to-pdf') || subType.includes('png-to-pdf')
              ? 'image/jpeg,image/png'
              : 'application/pdf'
          }
          onChange={handleFiles}
          className="hidden"
        />
      </div>

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-mono font-semibold text-slate-500 block mb-2">
            Selected Files ({files.length}):
          </span>
          <div className="space-y-1.5 max-h-36 overflow-y-auto font-mono text-xs text-slate-700 dark:text-slate-300">
            {files.map((f, i) => (
              <div key={i} className="flex justify-between items-center bg-white dark:bg-dark-card px-3 py-1.5 rounded-lg border">
                <span className="truncate max-w-sm">{f.name}</span>
                <span className="text-slate-400">{(f.size / 1024).toFixed(1)} KB</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specific Options for Watermark or Password */}
      {subType === 'watermark' && (
        <div className="mb-6">
          <label className="block text-xs font-mono text-slate-500 mb-1">Watermark Stamp Text</label>
          <input
            type="text"
            value={watermarkText}
            onChange={e => setWatermarkText(e.target.value)}
            className="w-full max-w-md p-2.5 border rounded-xl bg-slate-50 dark:bg-dark-surface font-mono text-sm"
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {subType === 'merge' && (
          <button
            onClick={handleMerge}
            disabled={processing || files.length < 2}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
          >
            <Layers className="w-4 h-4" />
            {processing ? 'Merging...' : 'Merge Selected PDFs'}
          </button>
        )}

        {(subType === 'jpg-to-pdf' || subType === 'png-to-pdf') && (
          <button
            onClick={handleImagesToPdf}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
          >
            <FileText className="w-4 h-4" />
            {processing ? 'Converting...' : 'Convert Images to PDF'}
          </button>
        )}

        {subType === 'rotate' && (
          <button
            onClick={handleRotate}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
          >
            <RotateCw className="w-4 h-4" />
            {processing ? 'Rotating...' : 'Rotate Pages 90° Clockwise'}
          </button>
        )}

        {subType === 'watermark' && (
          <button
            onClick={handleWatermark}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            {processing ? 'Watermarking...' : 'Apply Watermark Stamp'}
          </button>
        )}

        {subType === 'page-numbering' && (
          <button
            onClick={handleNumbering}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
          >
            <FileCode className="w-4 h-4" />
            {processing ? 'Numbering...' : 'Add Page Numbers to Footer'}
          </button>
        )}

        {(subType === 'metadata' || subType === 'page-counter') && (
          <button
            onClick={handleInspectMetadata}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
          >
            <FileText className="w-4 h-4" />
            {processing ? 'Inspecting...' : 'Inspect PDF Document'}
          </button>
        )}

        {/* Fallback general processor */}
        {!['merge', 'jpg-to-pdf', 'png-to-pdf', 'rotate', 'watermark', 'page-numbering', 'metadata', 'page-counter'].includes(subType) && (
          <button
            onClick={handleRotate}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
          >
            <FileText className="w-4 h-4" />
            {processing ? 'Processing...' : 'Process Document'}
          </button>
        )}

        {downloadUrl && (
          <a
            href={downloadUrl}
            download="processed_document.pdf"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-2 shadow-md animate-pulse"
          >
            <Download className="w-4 h-4" /> Download Result PDF
          </a>
        )}
      </div>

      {/* Status Alert */}
      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-dark-surface border text-xs font-mono text-slate-700 dark:text-slate-300 mb-4">
          {statusMessage}
        </div>
      )}

      {/* Metadata Table */}
      {metadata && (
        <div className="mt-4 border rounded-xl overflow-hidden font-mono text-xs">
          <div className="bg-slate-100 dark:bg-dark-surface p-2.5 font-bold">Document Properties</div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {Object.entries(metadata).map(([k, v]) => (
              <div key={k} className="p-2.5 flex justify-between">
                <span className="text-slate-500">{k}:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

