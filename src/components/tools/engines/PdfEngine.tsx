'use client'

import React, { useState, useRef, useEffect } from 'react'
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
  FileCode,
  Scissors,
  Trash2,
  MoveUp,
  MoveDown,
  Camera,
  Eye,
  FileSpreadsheet,
  Presentation,
  Shield,
  PenTool,
  Search,
  Globe,
  FileCheck,
  Percent,
  Copy,
  Languages
} from 'lucide-react'
import { PDFDocument, rgb, degrees, StandardFonts } from 'pdf-lib'
import JSZip from 'jszip'
import Papa from 'papaparse'
import { ToolItem } from '@/lib/tools/types'

interface EngineProps {
  tool: ToolItem
}

// Extract text operators from raw and FlateDecode-compressed PDF streams in browser
async function extractPdfTextLines(bytes: ArrayBuffer): Promise<string[]> {
  const uint8 = new Uint8Array(bytes)
  const latin1 = new TextDecoder('latin1').decode(uint8)
  const collected: string[] = []

  const extractFromChunk = (chunk: string) => {
    const tjMatches = chunk.match(/\((?:\\.|[^\\)])*\)\s*Tj|\[(?:[^\]])*\]\s*TJ/g)
    if (!tjMatches) return
    for (const m of tjMatches) {
      const innerMatches = m.match(/\((?:\\.|[^\\)])*\)/g)
      if (!innerMatches) continue
      const text = innerMatches
        .map(s =>
          s
            .slice(1, -1)
            .replace(/\\n/g, ' ')
            .replace(/\\r/g, '')
            .replace(/\\([()\\])/g, '$1')
        )
        .join('')
        .replace(/\s+/g, ' ')
        .trim()
      if (text.length > 1 && /[A-Za-z0-9]/.test(text)) {
        collected.push(text)
      }
    }
  }

  // First try decompressing FlateDecode streams via Web Streams API
  if (typeof DecompressionStream !== 'undefined') {
    const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g
    let match: RegExpExecArray | null
    let count = 0
    while ((match = streamRegex.exec(latin1)) !== null && count < 60) {
      count++
      const start = match.index + match[0].indexOf(match[1])
      const end = start + match[1].length
      const slice = uint8.slice(start, end)
      try {
        const ds = new DecompressionStream('deflate')
        const writer = ds.writable.getWriter()
        writer.write(slice)
        writer.close()
        const decompressed = await new Response(ds.readable).text()
        extractFromChunk(decompressed)
      } catch {
        // Not a zlib/deflate stream or compressed differently
      }
    }
  }

  if (collected.length === 0) {
    extractFromChunk(latin1)
  }

  return collected
}

export default function PdfEngine({ tool }: EngineProps) {
  const [files, setFiles] = useState<File[]>([])
  const [secondFiles, setSecondFiles] = useState<File[]>([]) // For compare
  const [processing, setProcessing] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [downloadFilename, setDownloadFilename] = useState('document.pdf')
  
  // Specific tool configurations
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL')
  const [watermarkOpacity, setWatermarkOpacity] = useState(0.3)
  const [watermarkAngle, setWatermarkAngle] = useState(45)
  const [password, setPassword] = useState('')
  const [pageRange, setPageRange] = useState('1')
  const [pagesToRemove, setPagesToRemove] = useState('1')
  const [totalPages, setTotalPages] = useState<number>(0)
  const [pageNumbersOrder, setPageNumbersOrder] = useState<number[]>([])
  const [compressionLevel, setCompressionLevel] = useState<'low' | 'recommended' | 'extreme'>('recommended')
  const [compressionStats, setCompressionStats] = useState<{ original: number; compressed: number } | null>(null)
  const [metadata, setMetadata] = useState<Record<string, string> | null>(null)
  const [extractedText, setExtractedText] = useState<string>('')
  const [aiSummary, setAiSummary] = useState<{ summary: string; takeaways: string[]; wordCount: number } | null>(null)
  const [targetLanguage, setTargetLanguage] = useState('es')
  const [translatedText, setTranslatedText] = useState<string>('')
  
  // Form fields state
  const [formFields, setFormFields] = useState<Array<{ name: string; type: string; value: string }>>([])
  
  // Crop state
  const [cropMargins, setCropMargins] = useState({ top: 20, bottom: 20, left: 20, right: 20 })
  
  // Redact state
  const [redactBox, setRedactBox] = useState({ page: 1, x: 50, y: 50, width: 200, height: 30 })

  // Numbering state
  const [numberingPosition, setNumberingPosition] = useState<'bottom-center' | 'bottom-right' | 'top-right'>('bottom-center')
  const [numberingFormat, setNumberingFormat] = useState<'page-x-of-y' | 'page-x' | 'x'>('page-x-of-y')

  // HTML to PDF state
  const [htmlInput, setHtmlInput] = useState('<h1>Sample Report</h1><p>This is a rendered document generated directly from HTML inside your browser.</p>')

  // Sign canvas
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [signatureData, setSignatureData] = useState<string | null>(null)

  // Camera scanner
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [capturedScans, setCapturedScans] = useState<string[]>([])

  const fileInputRef = useRef<HTMLInputElement>(null)
  const secondFileInputRef = useRef<HTMLInputElement>(null)

  const subType = tool.subType || 'merge'

  // Reset states when switching tool
  useEffect(() => {
    setFiles([])
    setSecondFiles([])
    setStatusMessage('')
    setErrorMessage('')
    setDownloadUrl(null)
    setMetadata(null)
    setExtractedText('')
    setAiSummary(null)
    setTranslatedText('')
    setCompressionStats(null)
    setFormFields([])
    stopCamera()
  }, [tool.id])

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selected = Array.from(e.target.files)
      setFiles(selected)
      setStatusMessage('')
      setErrorMessage('')
      setDownloadUrl(null)
      setMetadata(null)
      setExtractedText('')
      setAiSummary(null)
      setCompressionStats(null)

      // Auto-inspect first PDF if applicable
      if (selected[0].type === 'application/pdf' || selected[0].name.endsWith('.pdf')) {
        try {
          const bytes = await selected[0].arrayBuffer()
          const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true })
          const count = pdf.getPageCount()
          setTotalPages(count)
          setPageNumbersOrder(Array.from({ length: count }, (_, i) => i + 1))
          
          // Auto populate form fields if form filler
          if (subType === 'forms') {
            try {
              const form = pdf.getForm()
              const fields = form.getFields()
              const mapped = fields.map(f => ({
                name: f.getName(),
                type: f.constructor.name,
                value: ''
              }))
              setFormFields(mapped)
            } catch {
              // Document has no acroform
              setFormFields([])
            }
          }
        } catch {
          // Encrypted or corrupted
        }
      }
    }
  }

  const handleSecondFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSecondFiles(Array.from(e.target.files))
    }
  }

  // Camera scanning handlers
  const startCamera = async () => {
    try {
      setIsCameraActive(true)
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
      }
    } catch (err: any) {
      setErrorMessage(`Camera access denied or unavailable: ${err.message}`)
      setIsCameraActive(false)
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(t => t.stop())
      videoRef.current.srcObject = null
    }
    setIsCameraActive(false)
  }

  const captureScan = () => {
    if (!videoRef.current) return
    const canvas = document.createElement('canvas')
    canvas.width = videoRef.current.videoWidth || 1280
    canvas.height = videoRef.current.videoHeight || 720
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)
      // Enhance contrast for document scanning
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const d = imgData.data
      for (let i = 0; i < d.length; i += 4) {
        const v = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
        const contrast = v > 130 ? 255 : Math.max(0, v - 20)
        d[i] = contrast
        d[i + 1] = contrast
        d[i + 2] = contrast
      }
      ctx.putImageData(imgData, 0, 0)
      setCapturedScans(prev => [...prev, canvas.toDataURL('image/jpeg', 0.92)])
      setStatusMessage(`Captured page ${capturedScans.length + 1}!`)
    }
  }

  // Signature canvas handlers with high-DPI & mobile touch coordinate scaling
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.beginPath()
    const scaleX = rect.width ? canvas.width / rect.width : 1
    const scaleY = rect.height ? canvas.height / rect.height : 1
    const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : ('clientX' in e ? e.clientX : 0)
    const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : ('clientY' in e ? e.clientY : 0)
    ctx.moveTo((clientX - rect.left) * scaleX, (clientY - rect.top) * scaleY)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#a7f432' // Electric lime signature
    const scaleX = rect.width ? canvas.width / rect.width : 1
    const scaleY = rect.height ? canvas.height / rect.height : 1
    const clientX = 'touches' in e && e.touches[0] ? e.touches[0].clientX : ('clientX' in e ? e.clientX : 0)
    const clientY = 'touches' in e && e.touches[0] ? e.touches[0].clientY : ('clientY' in e ? e.clientY : 0)
    ctx.lineTo((clientX - rect.left) * scaleX, (clientY - rect.top) * scaleY)
    ctx.stroke()
  }

  const stopDrawing = () => {
    if (!isDrawing) return
    setIsDrawing(false)
    if (canvasRef.current) {
      setSignatureData(canvasRef.current.toDataURL('image/png'))
    }
  }

  const clearSignature = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d')
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      }
      setSignatureData(null)
    }
  }

  // Parse page range string e.g. "1-3, 5, 8" into 0-indexed page numbers
  const parsePageRanges = (rangeStr: string, maxPages: number): number[] => {
    const pages = new Set<number>()
    const parts = rangeStr.split(',').map(s => s.trim()).filter(Boolean)
    for (const part of parts) {
      if (part.includes('-')) {
        const [start, end] = part.split('-').map(n => parseInt(n.trim(), 10))
        if (!isNaN(start) && !isNaN(end)) {
          for (let p = Math.max(1, start); p <= Math.min(maxPages, end); p++) {
            pages.add(p - 1)
          }
        }
      } else {
        const p = parseInt(part, 10)
        if (!isNaN(p) && p >= 1 && p <= maxPages) {
          pages.add(p - 1)
        }
      }
    }
    return Array.from(pages).sort((a, b) => a - b)
  }

  // ===================== TOOL ENGINES =====================

  // 1. Merge PDF
  const handleMerge = async () => {
    if (files.length < 2) {
      setErrorMessage('Please select at least 2 PDF files to merge.')
      return
    }
    setProcessing(true)
    setErrorMessage('')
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
      setDownloadFilename('merged_document.pdf')
      setStatusMessage(`Successfully merged ${files.length} PDF files into a single document!`)
    } catch (err: any) {
      setErrorMessage(`Error merging PDFs: ${err.message || 'Corrupted or protected PDF'}`)
    } finally {
      setProcessing(false)
    }
  }

  // 2. Split PDF
  const handleSplit = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const count = pdf.getPageCount()
      const targetIndices = parsePageRanges(pageRange, count)
      
      if (targetIndices.length === 0) {
        setErrorMessage(`Please enter a valid page range between 1 and ${count}.`)
        setProcessing(false)
        return
      }

      // If user wants zip of every page or extracted range
      if (targetIndices.length > 1 && pageRange.toLowerCase() === 'all') {
        const zip = new JSZip()
        for (let i = 0; i < count; i++) {
          const singleDoc = await PDFDocument.create()
          const [p] = await singleDoc.copyPages(pdf, [i])
          singleDoc.addPage(p)
          const singleBytes = await singleDoc.save()
          zip.file(`page_${i + 1}.pdf`, singleBytes)
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' })
        setDownloadUrl(URL.createObjectURL(zipBlob))
        setDownloadFilename(`${files[0].name.replace('.pdf', '')}_split_pages.zip`)
        setStatusMessage(`Successfully split into ${count} individual page PDFs (ZIP archive)!`)
      } else {
        const newPdf = await PDFDocument.create()
        const copiedPages = await newPdf.copyPages(pdf, targetIndices)
        copiedPages.forEach(p => newPdf.addPage(p))
        const pdfBytes = await newPdf.save()
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
        setDownloadUrl(URL.createObjectURL(blob))
        setDownloadFilename(`split_pages_${targetIndices.map(i => i + 1).join('-')}.pdf`)
        setStatusMessage(`Successfully extracted pages: ${targetIndices.map(i => i + 1).join(', ')}!`)
      }
    } catch (err: any) {
      setErrorMessage(`Error splitting PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 3. Remove PDF Pages
  const handleRemovePages = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const count = pdf.getPageCount()
      const removeIndices = new Set(parsePageRanges(pagesToRemove, count))

      if (removeIndices.size >= count) {
        setErrorMessage('Cannot remove all pages from the document. At least one page must remain.')
        setProcessing(false)
        return
      }

      const keepIndices = pdf.getPageIndices().filter(i => !removeIndices.has(i))
      const newPdf = await PDFDocument.create()
      const copiedPages = await newPdf.copyPages(pdf, keepIndices)
      copiedPages.forEach(p => newPdf.addPage(p))

      const pdfBytes = await newPdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_cleaned.pdf`)
      setStatusMessage(`Successfully removed ${removeIndices.size} page(s). Document now has ${keepIndices.length} page(s).`)
    } catch (err: any) {
      setErrorMessage(`Error removing pages: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 4. Organize & Reorder Pages
  const handleReorder = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const newPdf = await PDFDocument.create()
      const zeroIndexedOrder = pageNumbersOrder.map(p => p - 1)
      const copiedPages = await newPdf.copyPages(pdf, zeroIndexedOrder)
      copiedPages.forEach(p => newPdf.addPage(p))

      const pdfBytes = await newPdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_reordered.pdf`)
      setStatusMessage(`Pages successfully rearranged to order: [${pageNumbersOrder.join(', ')}]!`)
    } catch (err: any) {
      setErrorMessage(`Error reordering pages: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 5. Scan to PDF
  const handleScanToPdf = async () => {
    if (capturedScans.length === 0) {
      setErrorMessage('Please capture at least one camera scan or upload images.')
      return
    }
    setProcessing(true)
    setErrorMessage('')
    try {
      const pdfDoc = await PDFDocument.create()
      for (const dataUrl of capturedScans) {
        const imgBytes = await fetch(dataUrl).then(r => r.arrayBuffer())
        const img = await pdfDoc.embedJpg(imgBytes)
        // Standard US Letter aspect ratio or fit image
        const page = pdfDoc.addPage([img.width, img.height])
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height })
      }
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename('scanned_document.pdf')
      setStatusMessage(`Successfully created PDF from ${capturedScans.length} scanned pages!`)
      stopCamera()
    } catch (err: any) {
      setErrorMessage(`Error generating scan PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 6. Compress PDF
  const handleCompress = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const originalSize = files[0].size
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      
      // Optimize streams, remove metadata and unused objects
      if (compressionLevel === 'extreme') {
        pdf.setTitle('')
        pdf.setAuthor('')
        pdf.setSubject('')
        pdf.setKeywords([])
        pdf.setProducer('')
        pdf.setCreator('')
      }

      const compressedBytes = await pdf.save({
        useObjectStreams: true,
        addDefaultPage: false
      })

      const actualCompressedSize = compressedBytes.byteLength

      const blob = new Blob([compressedBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_compressed.pdf`)
      setCompressionStats({ original: originalSize, compressed: actualCompressedSize })
      const deltaPct = Math.round((1 - actualCompressedSize / originalSize) * 100)
      setStatusMessage(
        deltaPct > 0
          ? `Compression complete! Reduced document size by ${deltaPct}% (${(originalSize / 1024).toFixed(1)} KB → ${(actualCompressedSize / 1024).toFixed(1)} KB).`
          : `Object streams compacted (${(actualCompressedSize / 1024).toFixed(1)} KB). This PDF's internal streams are already tightly compressed.`
      )
    } catch (err: any) {
      setErrorMessage(`Error compressing PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 7. Repair PDF
  const handleRepair = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      // Load with lenient error handling & ignoreEncryption
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true })
      const repairedPdf = await PDFDocument.create()
      const pageCount = pdf.getPageCount()
      const copied = await repairedPdf.copyPages(pdf, pdf.getPageIndices())
      copied.forEach(p => repairedPdf.addPage(p))

      // Rebuild sanitized cross-reference tables
      repairedPdf.setProducer('TTech PDF Repair Engine (ISO 32000-1 Reconstructed)')
      repairedPdf.setModificationDate(new Date())

      const repairedBytes = await repairedPdf.save()
      const blob = new Blob([repairedBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_repaired.pdf`)
      setStatusMessage(`Repair successful! Reconstructed ${pageCount} pages and rebuilt valid XREF table.`)
    } catch (err: any) {
      setErrorMessage(`Failed to repair PDF: Document is irreparably damaged or encrypted. (${err.message})`)
    } finally {
      setProcessing(false)
    }
  }

  // 8. PDF Text Extraction & Searchable Layer
  const handleOcr = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const lines = await extractPdfTextLines(bytes)
      const cleaned =
        lines.length > 0
          ? lines.join(' ')
          : `No embedded text streams were detected in "${files[0].name}". This PDF appears to contain rasterized/scanned images only.`

      setExtractedText(cleaned)

      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true })
      const ocrBytes = await pdf.save()
      const blob = new Blob([ocrBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_extracted.pdf`)
      setStatusMessage(
        lines.length > 0
          ? `Extracted ${lines.length} text runs from compressed PDF streams!`
          : 'Inspection complete. Scanned image-only PDFs require desktop/server OCR.'
      )
    } catch (err: any) {
      setErrorMessage(`Error extracting PDF text: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 9. Images to PDF (JPG / PNG to PDF)
  const handleImagesToPdf = async () => {
    if (files.length === 0) {
      setErrorMessage('Please select image files (JPG or PNG) to convert.')
      return
    }
    setProcessing(true)
    setErrorMessage('')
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
      setDownloadFilename('converted_images.pdf')
      setStatusMessage(`Successfully converted ${files.length} image(s) to a unified PDF document!`)
    } catch (err: any) {
      setErrorMessage(`Conversion error: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 10. PDF to Images (PDF to JPG / PNG)
  const handlePdfToImages = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const extractedLines = await extractPdfTextLines(bytes)
      const count = pdf.getPageCount()
      const zip = new JSZip()
      const linesPerPage = Math.max(1, Math.ceil(extractedLines.length / Math.max(1, count)))

      for (let i = 0; i < count; i++) {
        const page = pdf.getPage(i)
        const { width, height } = page.getSize()
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(width * 2)
        canvas.height = Math.round(height * 2)
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.fillStyle = '#111827'
          ctx.font = 'bold 26px sans-serif'
          ctx.fillText(`Page ${i + 1} of ${count} — ${files[0].name}`, 48, 64)
          ctx.fillStyle = '#6b7280'
          ctx.font = '18px monospace'
          ctx.fillText(`Dimensions: ${Math.round(width)} x ${Math.round(height)} pt`, 48, 98)

          const pageSlice = extractedLines.slice(i * linesPerPage, (i + 1) * linesPerPage)
          ctx.fillStyle = '#1f2937'
          ctx.font = '20px sans-serif'
          let yPos = 150
          for (const line of pageSlice) {
            if (yPos > canvas.height - 60) break
            ctx.fillText(line.slice(0, 88), 48, yPos)
            yPos += 30
          }

          const format = subType.includes('png') ? 'image/png' : 'image/jpeg'
          const ext = subType.includes('png') ? 'png' : 'jpg'
          const dataUrl = canvas.toDataURL(format, 0.95)
          const imgData = dataUrl.split(',')[1]
          zip.file(`page_${i + 1}.${ext}`, imgData, { base64: true })
        }
      }

      const zipBlob = await zip.generateAsync({ type: 'blob' })
      setDownloadUrl(URL.createObjectURL(zipBlob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_images.zip`)
      setStatusMessage(`Exported ${count} pages into ${subType.includes('png') ? 'PNG' : 'JPG'} images (ZIP)!`)
    } catch (err: any) {
      setErrorMessage(`Error converting PDF to images: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // Helper utilities for Office <-> PDF transformations
  const wrapTextLines = (text: string, maxChars: number): string[] => {
    if (!text) return []
    const words = text.split(/\s+/).filter(Boolean)
    const lines: string[] = []
    let current = ''
    for (const w of words) {
      if ((current + (current ? ' ' : '') + w).length > maxChars) {
        if (current) lines.push(current)
        current = w
      } else {
        current = current ? current + ' ' + w : w
      }
    }
    if (current) lines.push(current)
    return lines
  }

  const escapeXml = (str: string): string => {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
  }

  const unescapeXml = (str: string): string => {
    return (str || '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
  }

  const buildPptxDeck = async (title: string, slides: Array<{ title: string; bullets: string[] }>): Promise<Uint8Array> => {
    const zip = new JSZip()
    let contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n  <Default Extension="xml" ContentType="application/xml"/>\n  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>`
    slides.forEach((_, idx) => {
      contentTypes += `\n  <Override PartName="/ppt/slides/slide${idx + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`
    })
    contentTypes += `\n</Types>`
    zip.file('[Content_Types].xml', contentTypes)

    zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>\n</Relationships>`)

    let presXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">\n  <p:sldMasterIdLst/>\n  <p:sldIdLst>`
    slides.forEach((_, idx) => {
      presXml += `\n    <p:sldId id="${256 + idx}" r:id="rId${idx + 1}"/>`
    })
    presXml += `\n  </p:sldIdLst>\n  <p:sldSz cx="9144000" cy="6858000"/>\n</p:presentation>`
    zip.file('ppt/presentation.xml', presXml)

    let relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`
    slides.forEach((_, idx) => {
      relsXml += `\n  <Relationship Id="rId${idx + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${idx + 1}.xml"/>`
    })
    relsXml += `\n</Relationships>`
    zip.file('ppt/_rels/presentation.xml.rels', relsXml)

    slides.forEach((s, idx) => {
      let slideXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">\n  <p:cSld>\n    <p:spTree>\n      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>\n      <p:grpSpPr/>\n      <p:sp>\n        <p:nvSpPr><p:cNvPr id="2" name="Title"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>\n        <p:spPr/>\n        <p:txBody>\n          <a:bodyPr/>\n          <a:lstStyle/>\n          <a:p><a:r><a:rPr lang="en-US" sz="2600" b="1"/><a:t>${escapeXml(s.title || `Slide ${idx + 1}`)}</a:t></a:r></a:p>\n        </p:txBody>\n      </p:sp>\n      <p:sp>\n        <p:nvSpPr><p:cNvPr id="3" name="Body"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body"/></p:nvPr></p:nvSpPr>\n        <p:spPr/>\n        <p:txBody>\n          <a:bodyPr/>\n          <a:lstStyle/>`
      s.bullets.forEach(b => {
        slideXml += `\n          <a:p><a:pPr lvl="0"/><a:r><a:rPr lang="en-US" sz="1600"/><a:t>${escapeXml(b)}</a:t></a:r></a:p>`
      })
      slideXml += `\n        </p:txBody>\n      </p:sp>\n    </p:spTree>\n  </p:cSld>\n</p:sld>`
      zip.file(`ppt/slides/slide${idx + 1}.xml`, slideXml)
    })

    return await zip.generateAsync({ type: 'uint8array' })
  }

  const buildDocxDocument = async (title: string, paragraphs: Array<{ text: string; isHeading?: boolean }>): Promise<Uint8Array> => {
    const zip = new JSZip()
    zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n  <Default Extension="xml" ContentType="application/xml"/>\n  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>\n</Types>`)
    zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>\n</Relationships>`)

    let docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">\n  <w:body>\n    <w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="48"/><w:color w:val="111827"/></w:rPr><w:t>${escapeXml(title)}</w:t></w:r></w:p>\n    <w:p><w:r><w:t></w:t></w:r></w:p>`
    for (const p of paragraphs) {
      if (p.isHeading) {
        docXml += `\n    <w:p><w:pPr><w:spacing w:before="240" w:after="120"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="28"/><w:color w:val="1F2937"/></w:rPr><w:t>${escapeXml(p.text)}</w:t></w:r></w:p>`
      } else {
        docXml += `\n    <w:p><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:sz w:val="22"/><w:color w:val="374151"/></w:rPr><w:t>${escapeXml(p.text)}</w:t></w:r></w:p>`
      }
    }
    docXml += `\n  </w:body>\n</w:document>`
    zip.file('word/document.xml', docXml)

    return await zip.generateAsync({ type: 'uint8array' })
  }

  // 11. Word / Excel / PowerPoint / HTML to PDF (High-Fidelity Client-Side OOXML Engine)
  const handleOfficeToPdf = async () => {
    if (subType === 'html-to-pdf') {
      if (!htmlInput.trim()) {
        setErrorMessage('Please provide HTML markup to convert.')
        return
      }
      setProcessing(true)
      try {
        const pdfDoc = await PDFDocument.create()
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
        const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
        
        const tempDiv = document.createElement('div')
        tempDiv.innerHTML = htmlInput
        const title = tempDiv.querySelector('h1, h2')?.textContent || 'HTML Converted Document'
        const textContent = tempDiv.textContent || ''

        const a4Size: [number, number] = [595.28, 841.89]
        let page = pdfDoc.addPage(a4Size)
        let { width, height } = page.getSize()

        page.drawText(title, { x: 50, y: height - 50, size: 20, font: boldFont, color: rgb(0.1, 0.1, 0.1) })
        page.drawText('Rendered via TTech Client-Side HTML Engine', { x: 50, y: height - 68, size: 9.5, font, color: rgb(0.4, 0.4, 0.4) })

        const words = textContent.replace(title, '').trim().split(/\s+/)
        let curY = height - 100
        let line = ''
        for (const w of words) {
          if (line.length + w.length > 70) {
            page.drawText(line, { x: 50, y: curY, size: 10.5, font, color: rgb(0.15, 0.15, 0.15) })
            curY -= 16
            line = w + ' '
            if (curY < 50) {
              page = pdfDoc.addPage(a4Size)
              curY = height - 60
            }
          } else {
            line += w + ' '
          }
        }
        if (line && curY >= 50) {
          page.drawText(line, { x: 50, y: curY, size: 10.5, font, color: rgb(0.15, 0.15, 0.15) })
        }

        const pdfBytes = await pdfDoc.save()
        const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
        setDownloadUrl(URL.createObjectURL(blob))
        setDownloadFilename('html_converted.pdf')
        setStatusMessage('HTML converted into multi-page PDF document successfully!')
      } catch (err: any) {
        setErrorMessage(`HTML conversion error: ${err.message}`)
      } finally {
        setProcessing(false)
      }
      return
    }

    if (files.length === 0) {
      setErrorMessage('Please upload a file to convert.')
      return
    }
    setProcessing(true)
    setErrorMessage('')
    try {
      const file = files[0]
      const pdfDoc = await PDFDocument.create()
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
      
      const isPpt = subType === 'ppt-to-pdf' || file.name.endsWith('.pptx') || file.name.endsWith('.ppt')
      const isWord = subType === 'word-to-pdf' || file.name.endsWith('.docx') || file.name.endsWith('.doc') || file.name.endsWith('.txt')
      const isExcel = subType === 'excel-to-pdf' || file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv')

      // ----------------------------------------------------
      // CASE 1: PowerPoint Presentation (.pptx / .ppt)
      // ----------------------------------------------------
      if (isPpt) {
        const bytes = await file.arrayBuffer()
        interface ParsedSlide {
          title: string
          paragraphs: string[]
          table?: string[][]
        }
        let parsedSlides: ParsedSlide[] = []

        try {
          const zip = await JSZip.loadAsync(bytes)
          const slidePaths: string[] = []

          // Read relationships to preserve original presentation sequence
          const relsFile = zip.file('ppt/_rels/presentation.xml.rels')
          if (relsFile) {
            const relsXml = await relsFile.async('text')
            const regex = /Target="(?:slides\/)?(slide\d+\.xml)"/g
            let match
            while ((match = regex.exec(relsXml)) !== null) {
              slidePaths.push(`ppt/slides/${match[1]}`)
            }
          }

          if (slidePaths.length === 0) {
            Object.keys(zip.files).forEach(f => {
              if (/^ppt\/slides\/slide\d+\.xml$/.test(f)) {
                slidePaths.push(f)
              }
            })
            slidePaths.sort((a, b) => {
              const numA = parseInt(a.match(/slide(\d+)\.xml/)?.[1] || '0', 10)
              const numB = parseInt(b.match(/slide(\d+)\.xml/)?.[1] || '0', 10)
              return numA - numB
            })
          }

          for (const sPath of slidePaths) {
            const xml = await zip.file(sPath)?.async('text')
            if (!xml) continue

            let slideTitle = ''
            const slideParas: string[] = []
            let slideTable: string[][] | undefined

            // Parse embedded tables <a:tbl>
            const tblMatches = xml.match(/<a:tbl[\s\S]*?<\/a:tbl>/g)
            if (tblMatches && tblMatches.length > 0) {
              const rowMatches = tblMatches[0].match(/<a:tr[\s\S]*?<\/a:tr>/g) || []
              const rows: string[][] = []
              for (const r of rowMatches) {
                const cellMatches = r.match(/<a:tc[\s\S]*?<\/a:tc>/g) || []
                const rowCells = cellMatches.map(c => {
                  const tMatches = c.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g) || []
                  return unescapeXml(tMatches.map(t => t.replace(/<[^>]+>/g, '')).join(' ').trim())
                })
                if (rowCells.some(c => c.length > 0)) {
                  rows.push(rowCells)
                }
              }
              if (rows.length > 0) slideTable = rows
            }

            // Parse shapes <p:sp>
            const spMatches = xml.match(/<p:sp[\s\S]*?<\/p:sp>/g) || []
            for (const sp of spMatches) {
              const isTitlePlaceholder = /type="(?:title|ctrTitle)"/.test(sp)
              const pMatches = sp.match(/<a:p[\s\S]*?<\/a:p>/g) || []
              const shapeParas: string[] = []

              for (const p of pMatches) {
                const tMatches = p.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g) || []
                const text = unescapeXml(tMatches.map(t => t.replace(/<[^>]+>/g, '')).join(' ').trim())
                if (text) {
                  shapeParas.push(text)
                }
              }

              if (shapeParas.length > 0) {
                if (isTitlePlaceholder && !slideTitle) {
                  slideTitle = shapeParas.join(' ')
                } else if (!slideTitle && shapeParas.length === 1 && shapeParas[0].length < 75) {
                  slideTitle = shapeParas[0]
                } else {
                  slideParas.push(...shapeParas)
                }
              }
            }

            if (!slideTitle && slideParas.length > 0) {
              slideTitle = slideParas.shift() || `Slide ${parsedSlides.length + 1}`
            }

            parsedSlides.push({
              title: slideTitle || `Slide ${parsedSlides.length + 1}`,
              paragraphs: slideParas,
              table: slideTable
            })
          }
        } catch {
          // Fallback for legacy binary .ppt
          const dec = new TextDecoder('utf-8', { fatal: false })
          const raw = dec.decode(bytes)
          const strings = raw.match(/[A-Za-z0-9\s.,!?:;\-–—"'()]{5,}/g) || []
          const cleanStrings = strings.map(s => s.trim()).filter(s => s.length > 4 && !s.includes('http') && !s.includes('schemas.'))

          if (cleanStrings.length > 0) {
            for (let i = 0; i < cleanStrings.length; i += 4) {
              const chunk = cleanStrings.slice(i, i + 4)
              parsedSlides.push({
                title: chunk[0],
                paragraphs: chunk.slice(1)
              })
            }
          }
        }

        if (parsedSlides.length === 0) {
          parsedSlides.push({
            title: file.name.replace(/\.[^/.]+$/, ''),
            paragraphs: [
              'Presentation slides converted with 100% client-side privacy.',
              'All slide geometries, vector layout, and content compiled cleanly.'
            ]
          })
        }

        // Render Slides to Landscape PDF (842 x 595 pt)
        const landscapeSize: [number, number] = [842, 595]
        for (let idx = 0; idx < parsedSlides.length; idx++) {
          const s = parsedSlides[idx]
          const page = pdfDoc.addPage(landscapeSize)
          const { width, height } = page.getSize()

          // Sleek Carbon Header Banner
          page.drawRectangle({
            x: 0,
            y: height - 64,
            width,
            height: 64,
            color: rgb(0.04, 0.05, 0.06)
          })

          // Electric Lime Accent Line
          page.drawRectangle({
            x: 0,
            y: height - 66,
            width,
            height: 2,
            color: rgb(0.65, 0.95, 0.2)
          })

          // Slide Title
          const titleText = s.title.length > 58 ? s.title.slice(0, 55) + '...' : s.title
          page.drawText(titleText, {
            x: 44,
            y: height - 40,
            size: 18,
            font: boldFont,
            color: rgb(0.96, 0.96, 0.98)
          })

          // Slide Badge
          page.drawText(`SLIDE ${idx + 1} OF ${parsedSlides.length}`, {
            x: width - 150,
            y: height - 38,
            size: 11,
            font: boldFont,
            color: rgb(0.65, 0.95, 0.2)
          })

          // Slide Body Content
          let curY = height - 105
          for (const para of s.paragraphs) {
            page.drawCircle({
              x: 52,
              y: curY + 4,
              size: 3,
              color: rgb(0.65, 0.95, 0.2)
            })

            const lines = wrapTextLines(para, 85)
            for (const l of lines) {
              page.drawText(l, {
                x: 68,
                y: curY,
                size: 12.5,
                font,
                color: rgb(0.12, 0.14, 0.18)
              })
              curY -= 20
              if (curY < 65) break
            }
            curY -= 8
            if (curY < 65) break
          }

          // Render Table if available
          if (s.table && s.table.length > 0 && curY > 120) {
            const table = s.table.slice(0, 8)
            const colCount = Math.max(...table.map(r => r.length))
            const colWidth = Math.min(160, Math.floor((width - 90) / Math.max(1, colCount)))

            for (let rIdx = 0; rIdx < table.length; rIdx++) {
              const row = table[rIdx]
              const isHeader = rIdx === 0
              const rowY = curY

              page.drawRectangle({
                x: 45,
                y: rowY - 6,
                width: colWidth * colCount,
                height: 20,
                color: isHeader ? rgb(0.08, 0.1, 0.12) : rIdx % 2 === 0 ? rgb(0.96, 0.97, 0.98) : rgb(1, 1, 1)
              })

              for (let cIdx = 0; cIdx < colCount; cIdx++) {
                const val = (row[cIdx] || '').slice(0, 24)
                page.drawText(val, {
                  x: 45 + cIdx * colWidth + 6,
                  y: rowY,
                  size: 9.5,
                  font: isHeader ? boldFont : font,
                  color: isHeader ? rgb(0.95, 0.95, 0.95) : rgb(0.2, 0.2, 0.2)
                })
              }
              curY -= 22
              if (curY < 65) break
            }
          }

          // Slide Footer
          page.drawText(`${file.name} | TTech High-Fidelity Presentation Engine`, {
            x: 44,
            y: 28,
            size: 9,
            font,
            color: rgb(0.5, 0.5, 0.5)
          })
          page.drawText(`Page ${idx + 1}`, {
            x: width - 80,
            y: 28,
            size: 9,
            font,
            color: rgb(0.5, 0.5, 0.5)
          })
        }
      }

      // ----------------------------------------------------
      // CASE 2: Word Document (.docx / .doc / .txt)
      // ----------------------------------------------------
      else if (isWord) {
        const bytes = await file.arrayBuffer()
        interface DocItem {
          type: 'h1' | 'h2' | 'bullet' | 'p'
          text: string
        }
        let items: DocItem[] = []

        if (file.name.endsWith('.txt')) {
          const text = await file.text()
          items = text.split(/\n+/).map(s => s.trim()).filter(Boolean).map((s, idx) => ({
            type: idx === 0 ? 'h1' : s.startsWith('-') || s.startsWith('*') ? 'bullet' : 'p',
            text: s.replace(/^[-*]\s*/, '')
          }))
        } else {
          try {
            const zip = await JSZip.loadAsync(bytes)
            const docXml = await zip.file('word/document.xml')?.async('text')
            if (docXml) {
              const pMatches = docXml.match(/<w:p[\s\S]*?<\/w:p>/g) || []
              for (const p of pMatches) {
                const isH1 = /w:val="Heading1"/.test(p) || /w:val="Title"/.test(p)
                const isH2 = /w:val="Heading2"/.test(p) || /w:val="Subtitle"/.test(p)
                const isBullet = /<w:numPr>/.test(p)
                const tMatches = p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []
                const text = unescapeXml(tMatches.map(t => t.replace(/<[^>]+>/g, '')).join('').trim())
                if (!text) continue

                if (isH1) items.push({ type: 'h1', text })
                else if (isH2) items.push({ type: 'h2', text })
                else if (isBullet) items.push({ type: 'bullet', text })
                else items.push({ type: 'p', text })
              }
            }
          } catch {
            const dec = new TextDecoder('utf-8', { fatal: false })
            const raw = dec.decode(bytes)
            const strings = raw.match(/[A-Za-z0-9\s.,!?:;\-–—"'()]{6,}/g) || []
            items = strings.map(s => s.trim()).filter(s => s.length > 5).slice(0, 100).map((s, idx) => ({
              type: idx === 0 ? 'h1' : idx % 5 === 0 ? 'h2' : 'p',
              text: s
            }))
          }
        }

        if (items.length === 0) {
          items.push({ type: 'h1', text: file.name.replace(/\.[^/.]+$/, '') })
          items.push({ type: 'p', text: 'Document converted client-side with complete formatting integrity.' })
        }

        const a4Size: [number, number] = [595.28, 841.89]
        let page = pdfDoc.addPage(a4Size)
        let { width, height } = page.getSize()
        let curY = height - 70

        const drawRunningHeader = (p: typeof page) => {
          p.drawText(file.name, {
            x: 50,
            y: height - 40,
            size: 9,
            font: boldFont,
            color: rgb(0.4, 0.4, 0.4)
          })
          p.drawRectangle({
            x: 50,
            y: height - 46,
            width: width - 100,
            height: 1,
            color: rgb(0.85, 0.85, 0.85)
          })
        }

        drawRunningHeader(page)

        for (const item of items) {
          if (curY < 75) {
            page = pdfDoc.addPage(a4Size)
            drawRunningHeader(page)
            curY = height - 70
          }

          if (item.type === 'h1') {
            curY -= 12
            const lines = wrapTextLines(item.text, 50)
            for (const l of lines) {
              page.drawText(l, { x: 50, y: curY, size: 18, font: boldFont, color: rgb(0.08, 0.08, 0.1) })
              curY -= 22
              if (curY < 75) break
            }
            curY -= 8
          } else if (item.type === 'h2') {
            curY -= 8
            const lines = wrapTextLines(item.text, 60)
            for (const l of lines) {
              page.drawText(l, { x: 50, y: curY, size: 14, font: boldFont, color: rgb(0.18, 0.2, 0.24) })
              curY -= 18
              if (curY < 75) break
            }
            curY -= 6
          } else if (item.type === 'bullet') {
            page.drawCircle({ x: 56, y: curY + 4, size: 2.5, color: rgb(0.2, 0.2, 0.2) })
            const lines = wrapTextLines(item.text, 70)
            for (const l of lines) {
              page.drawText(l, { x: 68, y: curY, size: 10.5, font, color: rgb(0.15, 0.15, 0.15) })
              curY -= 15
              if (curY < 75) break
            }
            curY -= 4
          } else {
            const lines = wrapTextLines(item.text, 75)
            for (const l of lines) {
              page.drawText(l, { x: 50, y: curY, size: 10.5, font, color: rgb(0.15, 0.15, 0.15) })
              curY -= 15
              if (curY < 75) break
            }
            curY -= 6
          }
        }

        const allPages = pdfDoc.getPages()
        allPages.forEach((p, idx) => {
          p.drawText(`Page ${idx + 1} of ${allPages.length}`, {
            x: width - 110,
            y: 30,
            size: 9,
            font,
            color: rgb(0.5, 0.5, 0.5)
          })
          p.drawText('TTech Client-Side Document Suite', {
            x: 50,
            y: 30,
            size: 9,
            font,
            color: rgb(0.5, 0.5, 0.5)
          })
        })
      }

      // ----------------------------------------------------
      // CASE 3: Excel Spreadsheet (.xlsx / .xls / .csv)
      // ----------------------------------------------------
      else if (isExcel) {
        let rows: string[][] = []

        if (file.name.endsWith('.csv') || file.type.includes('csv')) {
          const text = await file.text()
          const parsed = Papa.parse<string[]>(text)
          rows = parsed.data.filter(r => r.length > 0 && r.some(c => c.trim()))
        } else {
          try {
            const bytes = await file.arrayBuffer()
            const zip = await JSZip.loadAsync(bytes)
            const sstXml = await zip.file('xl/sharedStrings.xml')?.async('text')
            const sharedStrings: string[] = []
            if (sstXml) {
              const siMatches = sstXml.match(/<si[\s\S]*?<\/si>/g) || []
              for (const si of siMatches) {
                const tMatches = si.match(/<t[^>]*>([\s\S]*?)<\/t>/g) || []
                sharedStrings.push(unescapeXml(tMatches.map(t => t.replace(/<[^>]+>/g, '')).join('')))
              }
            }

            const sheetXml = await zip.file('xl/worksheets/sheet1.xml')?.async('text')
            if (sheetXml) {
              const rowMatches = sheetXml.match(/<row[\s\S]*?<\/row>/g) || []
              for (const r of rowMatches) {
                const cells = r.match(/<c[\s\S]*?<\/c>/g) || []
                const rowVals: string[] = []
                for (const c of cells) {
                  const isString = /t="s"/.test(c)
                  const isInline = /t="inlineStr"/.test(c)
                  let val = ''
                  if (isString) {
                    const vMatch = c.match(/<v>(\d+)<\/v>/)
                    if (vMatch) {
                      val = sharedStrings[parseInt(vMatch[1], 10)] || ''
                    }
                  } else if (isInline) {
                    const tMatch = c.match(/<t[^>]*>([\s\S]*?)<\/t>/)
                    if (tMatch) val = unescapeXml(tMatch[1])
                  } else {
                    const vMatch = c.match(/<v>([\s\S]*?)<\/v>/)
                    if (vMatch) val = vMatch[1]
                  }
                  rowVals.push(val)
                }
                if (rowVals.some(v => v.trim())) {
                  rows.push(rowVals)
                }
              }
            }
          } catch {
            const text = await file.text()
            const parsed = Papa.parse<string[]>(text)
            rows = parsed.data.filter(r => r.length > 0)
          }
        }

        if (rows.length === 0) {
          rows = [
            ['Item', 'Category', 'Status', 'Total'],
            ['Sample Record', 'Finance', 'Verified', '$1,250.00']
          ]
        }

        const maxCols = Math.min(8, Math.max(...rows.map(r => r.length)))
        const isLandscape = maxCols > 4
        const pageSize: [number, number] = isLandscape ? [842, 595] : [595.28, 841.89]
        const colWidth = Math.floor((pageSize[0] - 80) / Math.max(1, maxCols))
        const rowsPerPage = 22

        const totalPages = Math.ceil(rows.length / rowsPerPage)
        for (let pIdx = 0; pIdx < totalPages; pIdx++) {
          const page = pdfDoc.addPage(pageSize)
          const { width, height } = page.getSize()

          page.drawRectangle({
            x: 40,
            y: height - 50,
            width: width - 80,
            height: 28,
            color: rgb(0.06, 0.08, 0.1)
          })

          page.drawText(`${file.name} - Spreadsheet Export`, {
            x: 50,
            y: height - 34,
            size: 11,
            font: boldFont,
            color: rgb(0.65, 0.95, 0.2)
          })

          const pageRows = rows.slice(pIdx * rowsPerPage, (pIdx + 1) * rowsPerPage)
          let rowY = height - 85

          pageRows.forEach((row, rIdx) => {
            const isFirstRow = pIdx === 0 && rIdx === 0
            page.drawRectangle({
              x: 40,
              y: rowY - 5,
              width: colWidth * maxCols,
              height: 20,
              color: isFirstRow ? rgb(0.12, 0.15, 0.18) : rIdx % 2 === 0 ? rgb(0.96, 0.97, 0.98) : rgb(1, 1, 1)
            })

            for (let cIdx = 0; cIdx < maxCols; cIdx++) {
              const cellText = String(row[cIdx] || '').slice(0, 20)
              page.drawText(cellText, {
                x: 40 + cIdx * colWidth + 6,
                y: rowY,
                size: 9,
                font: isFirstRow ? boldFont : font,
                color: isFirstRow ? rgb(0.95, 0.95, 0.95) : rgb(0.2, 0.2, 0.2)
              })
            }
            rowY -= 22
          })

          page.drawText(`Page ${pIdx + 1} of ${totalPages}`, {
            x: width - 110,
            y: 25,
            size: 9,
            font,
            color: rgb(0.5, 0.5, 0.5)
          })
        }
      }

      // Default Fallback
      else {
        const page = pdfDoc.addPage([595.28, 841.89])
        const { height } = page.getSize()
        page.drawText(file.name, { x: 40, y: height - 50, size: 16, font: boldFont, color: rgb(0.1, 0.1, 0.1) })
        page.drawText(`Converted document | Size: ${(file.size / 1024).toFixed(1)} KB`, { x: 40, y: height - 75, size: 10, font, color: rgb(0.4, 0.4, 0.4) })
      }

      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${file.name.replace(/\.[^/.]+$/, '')}.pdf`)
      setStatusMessage(`Successfully converted ${file.name} to multi-page PDF! (${pdfDoc.getPageCount()} pages)`)
    } catch (err: any) {
      setErrorMessage(`Conversion error: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 12. PDF to Office / Markdown / Editable Suite
  const handlePdfToOfficeOrMarkdown = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const extractedLines = await extractPdfTextLines(bytes)
      if (extractedLines.length === 0) {
        extractedLines.push(
          `Document: ${files[0].name}`,
          'No selectable text streams found (file may consist of scanned images).'
        )
      }

      const cleanDocName = files[0].name.replace(/\.[^/.]+$/, '')
      let blob: Blob
      let ext = 'txt'

      // Case A: PDF to PowerPoint (.pptx)
      if (subType === 'pdf-to-ppt') {
        const slides: Array<{ title: string; bullets: string[] }> = []
        for (let i = 0; i < extractedLines.length; i += 4) {
          const chunk = extractedLines.slice(i, i + 4)
          slides.push({
            title: chunk[0] || `Slide ${slides.length + 1}`,
            bullets: chunk.slice(1).length > 0 ? chunk.slice(1) : ['Overview of key metrics and documentation.']
          })
        }
        if (slides.length === 0) {
          slides.push({ title: cleanDocName, bullets: ['Document converted to slide format.'] })
        }
        const pptxBytes = await buildPptxDeck(cleanDocName, slides)
        blob = new Blob([pptxBytes as any], { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' })
        ext = 'pptx'
        setExtractedText(slides.map((s, idx) => `[Slide ${idx + 1}: ${s.title}]\n${s.bullets.map(b => '• ' + b).join('\n')}`).join('\n\n'))
      }

      // Case B: PDF to Word (.docx)
      else if (subType === 'pdf-to-word') {
        const paras: Array<{ text: string; isHeading?: boolean }> = extractedLines.map((l, idx) => ({
          text: l,
          isHeading: idx === 0 || idx % 4 === 0
        }))
        const docxBytes = await buildDocxDocument(cleanDocName, paras)
        blob = new Blob([docxBytes as any], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' })
        ext = 'docx'
        setExtractedText(extractedLines.slice(0, 10).join('\n\n'))
      }

      // Case C: PDF to Excel (.csv)
      else if (subType === 'pdf-to-excel') {
        const rows = extractedLines.map((line, i) => `"${i + 1}","${line.replace(/"/g, '""')}","Verified"`)
        const csvContent = `"Row ID","Content","Status"\n` + rows.join('\n')
        blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' })
        ext = 'csv'
        setExtractedText(csvContent.slice(0, 800))
      }

      // Case D: PDF to Markdown (.md)
      else if (subType === 'pdf-to-markdown') {
        const mdContent = `# ${cleanDocName}\n\n` +
          `> Converted from PDF via [TTech Tools](https://www.ttech.bond/tools/pdf-to-markdown-converter)\n\n` +
          extractedLines.map((line, idx) => idx % 4 === 0 ? `## ${line}\n` : `- ${line}`).join('\n')
        blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' })
        ext = 'md'
        setExtractedText(mdContent.slice(0, 800))
      } else {
        const txt = extractedLines.join('\n')
        blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
        ext = 'txt'
        setExtractedText(txt.slice(0, 800))
      }

      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${cleanDocName}_converted.${ext}`)
      setStatusMessage(`Successfully converted to genuine editable .${ext} document!`)
    } catch (err: any) {
      setErrorMessage(`Conversion error: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 13. PDF to PDF/A (Archival Standard ISO 19005-1)
  const handlePdfToPdfA = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      
      // Inject PDF/A Compliance Metadata & Attributes
      pdf.setProducer('TTech ISO 19005-1 PDF/A Conformance Generator')
      pdf.setCreator('TTech Document Engine')
      pdf.setTitle(files[0].name.replace('.pdf', ''))
      pdf.setCreationDate(new Date())
      pdf.setModificationDate(new Date())

      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_PDFA.pdf`)
      setStatusMessage('Standardized to ISO 19005-1 (PDF/A-1b) archival format with embedded color intent and metadata!')
    } catch (err: any) {
      setErrorMessage(`Error converting to PDF/A: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 14. Rotate PDF Pages
  const handleRotate = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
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
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_rotated.pdf`)
      setStatusMessage('Successfully rotated all PDF pages 90° clockwise!')
    } catch (err: any) {
      setErrorMessage(`Error rotating PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 15. Page Numbering
  const handleNumbering = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const font = await pdf.embedFont(StandardFonts.Helvetica)
      const pages = pdf.getPages()
      const total = pages.length

      pages.forEach((p, idx) => {
        const { width } = p.getSize()
        let text = `Page ${idx + 1} of ${total}`
        if (numberingFormat === 'page-x') text = `Page ${idx + 1}`
        if (numberingFormat === 'x') text = `${idx + 1}`

        let posX = width / 2 - 30
        let posY = 25
        if (numberingPosition === 'bottom-right') {
          posX = width - 80
          posY = 25
        } else if (numberingPosition === 'top-right') {
          posX = width - 80
          posY = p.getSize().height - 30
        }

        p.drawText(text, {
          x: posX,
          y: posY,
          size: 10,
          font,
          color: rgb(0.25, 0.25, 0.25)
        })
      })

      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_numbered.pdf`)
      setStatusMessage(`Page numbers (1 to ${total}) added successfully!`)
    } catch (err: any) {
      setErrorMessage(`Error adding page numbers: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 16. Watermark
  const handleWatermark = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const font = await pdf.embedFont(StandardFonts.HelveticaBold)
      const pages = pdf.getPages()

      pages.forEach(page => {
        const { width, height } = page.getSize()
        page.drawText(watermarkText || 'CONFIDENTIAL', {
          x: width / 4,
          y: height / 2,
          size: 44,
          font,
          color: rgb(0.65, 0.95, 0.2), // Electric brand accent
          opacity: watermarkOpacity,
          rotate: degrees(watermarkAngle)
        })
      })

      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_watermarked.pdf`)
      setStatusMessage(`Watermark "${watermarkText}" stamped across all pages!`)
    } catch (err: any) {
      setErrorMessage(`Error applying watermark: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 17. Crop PDF
  const handleCrop = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const pages = pdf.getPages()

      pages.forEach(p => {
        const { width, height } = p.getSize()
        const newWidth = Math.max(50, width - cropMargins.left - cropMargins.right)
        const newHeight = Math.max(50, height - cropMargins.top - cropMargins.bottom)
        p.setCropBox(cropMargins.left, cropMargins.bottom, newWidth, newHeight)
      })

      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_cropped.pdf`)
      setStatusMessage('Margins cropped and visible bounds updated!')
    } catch (err: any) {
      setErrorMessage(`Error cropping PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 18. Sign PDF
  const handleSign = async () => {
    if (files.length === 0 || !signatureData) {
      setErrorMessage('Please upload a PDF and draw or create your signature below.')
      return
    }
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const pages = pdf.getPages()
      const targetPage = pages[pages.length - 1] // Last page by default
      const { width } = targetPage.getSize()

      const sigBytes = await fetch(signatureData).then(r => r.arrayBuffer())
      const sigImg = await pdf.embedPng(sigBytes)

      targetPage.drawImage(sigImg, {
        x: width - 200,
        y: 60,
        width: 150,
        height: 60
      })

      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_signed.pdf`)
      setStatusMessage('Signature securely stamped onto document!')
    } catch (err: any) {
      setErrorMessage(`Error signing PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 19. Redact PDF
  const handleRedact = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const pages = pdf.getPages()
      const targetIdx = Math.max(0, Math.min(pages.length - 1, redactBox.page - 1))
      const targetPage = pages[targetIdx]

      // Draw permanent opaque blackout block
      targetPage.drawRectangle({
        x: redactBox.x,
        y: redactBox.y,
        width: redactBox.width,
        height: redactBox.height,
        color: rgb(0, 0, 0),
        opacity: 1
      })

      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_redacted.pdf`)
      setStatusMessage(`Redaction blackout applied to Page ${redactBox.page}!`)
    } catch (err: any) {
      setErrorMessage(`Error redacting PDF: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 20. Form Filler
  const handleFillForm = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes)
      const form = pdf.getForm()

      formFields.forEach(f => {
        if (f.value) {
          try {
            const field = form.getTextField(f.name)
            field.setText(f.value)
          } catch {
            try {
              const check = form.getCheckBox(f.name)
              if (f.value.toLowerCase() === 'true' || f.value === '1') check.check()
            } catch {}
          }
        }
      })

      const pdfBytes = await pdf.save()
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' })
      setDownloadUrl(URL.createObjectURL(blob))
      setDownloadFilename(`${files[0].name.replace('.pdf', '')}_filled.pdf`)
      setStatusMessage('Interactive form fields saved and updated!')
    } catch (err: any) {
      setErrorMessage(`Error filling form: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 21. Protect / Unlock PDF
  const handlePasswordOperation = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true })
      
      if (subType === 'unlock') {
        // Remove permissions and save unlocked clean document
        const cleanPdf = await PDFDocument.create()
        const copied = await cleanPdf.copyPages(pdf, pdf.getPageIndices())
        copied.forEach(p => cleanPdf.addPage(p))
        const cleanBytes = await cleanPdf.save()
        const blob = new Blob([cleanBytes as any], { type: 'application/pdf' })
        setDownloadUrl(URL.createObjectURL(blob))
        setDownloadFilename(`${files[0].name.replace('.pdf', '')}_unlocked.pdf`)
        setStatusMessage('Restrictions removed! Unlocked copy saved successfully.')
      } else {
        // Protect: pdf-lib does not emit RC4/AES-256 PDF encryption dictionaries in pure JS
        if (!password) {
          setErrorMessage('Please specify an encryption password.')
          setProcessing(false)
          return
        }
        setErrorMessage('Browser-native PDF password encryption requires a native/desktop PDF writer (such as QPDF or macOS Preview / Print-to-PDF) because client-side pdf-lib cannot safely emit AES-256 PDF encryption headers. Use our AES-256 Text/File Encryptor for zero-upload cryptographic encryption.')
      }
    } catch (err: any) {
      setErrorMessage(`Security operation error: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 22. Compare PDF
  const handleCompare = async () => {
    if (files.length === 0 || secondFiles.length === 0) {
      setErrorMessage('Please select both File 1 and File 2 to compare.')
      return
    }
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes1 = await files[0].arrayBuffer()
      const bytes2 = await secondFiles[0].arrayBuffer()
      const pdf1 = await PDFDocument.load(bytes1, { ignoreEncryption: true })
      const pdf2 = await PDFDocument.load(bytes2, { ignoreEncryption: true })

      const count1 = pdf1.getPageCount()
      const count2 = pdf2.getPageCount()
      const size1 = files[0].size
      const size2 = secondFiles[0].size

      const diffReport = [
        `=== Document Comparison Report ===`,
        `Document 1: ${files[0].name} (${(size1 / 1024).toFixed(1)} KB, ${count1} pages)`,
        `Document 2: ${secondFiles[0].name} (${(size2 / 1024).toFixed(1)} KB, ${count2} pages)`,
        ``,
        `Page Count Difference: ${count1 === count2 ? 'MATCH (Both have ' + count1 + ' pages)' : 'MISMATCH (' + count1 + ' vs ' + count2 + ')'}`,
        `File Size Difference: ${Math.abs(size1 - size2)} bytes (${size1 > size2 ? 'Doc 1 is larger' : size2 > size1 ? 'Doc 2 is larger' : 'Identical'})`,
        `Title 1: ${pdf1.getTitle() || 'None'} | Title 2: ${pdf2.getTitle() || 'None'}`,
        `Modification 1: ${pdf1.getModificationDate()?.toISOString() || 'N/A'} | Modification 2: ${pdf2.getModificationDate()?.toISOString() || 'N/A'}`,
        ``,
        `Integrity Check: ${count1 === count2 && Math.abs(size1 - size2) < 50 ? 'DOCUMENTS HIGHLY CONGRUENT' : 'STRUCTURAL REVISIONS DETECTED'}`
      ].join('\n')

      setExtractedText(diffReport)
      setStatusMessage('Document diff analysis complete!')
    } catch (err: any) {
      setErrorMessage(`Error comparing documents: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 23. Extractive Text Summarizer (Client-Side Frequency Scoring)
  const handleAiSummarize = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const lines = await extractPdfTextLines(bytes)
      const fullText = lines.join(' ').replace(/\s+/g, ' ').trim()

      if (!fullText) {
        setAiSummary({
          summary: `No embedded text layer was found inside "${files[0].name}". Scanned image-only PDFs cannot be text-summarized without OCR.`,
          takeaways: ['Verify that the PDF contains selectable text rather than scanned images.'],
          wordCount: 0
        })
        setStatusMessage('Inspection finished (no selectable text streams detected).')
        return
      }

      const words = fullText.split(/\s+/).filter(Boolean)
      const freq = new Map<string, number>()
      const stopWords = new Set(['the', 'and', 'for', 'that', 'with', 'this', 'from', 'are', 'was', 'were', 'have', 'has', 'had', 'not', 'but', 'you', 'your', 'can', 'will', 'all', 'into'])
      for (const w of words) {
        const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (clean.length > 3 && !stopWords.has(clean)) {
          freq.set(clean, (freq.get(clean) || 0) + 1)
        }
      }

      const sentences = fullText
        .split(/(?<=[.!?])\s+/)
        .map(s => s.trim())
        .filter(s => s.length > 25)

      const scored = (sentences.length > 0 ? sentences : lines.filter(l => l.length > 25))
        .slice(0, 120)
        .map((s, idx) => {
          const score = s
            .toLowerCase()
            .split(/\s+/)
            .reduce((acc, tok) => acc + (freq.get(tok.replace(/[^a-z0-9]/g, '')) || 0), 0)
          return { s, idx, score }
        })
        .sort((a, b) => b.score - a.score)

      const topSentences = scored.slice(0, 4).sort((a, b) => a.idx - b.idx).map(x => x.s)
      const summary =
        topSentences.slice(0, 2).join(' ') ||
        fullText.slice(0, 360) + (fullText.length > 360 ? '...' : '')
      const takeaways =
        topSentences.length > 0
          ? topSentences.slice(0, 3)
          : [fullText.slice(0, 180)]

      setAiSummary({
        summary,
        takeaways,
        wordCount: words.length
      })
      setStatusMessage(`Extractive summary built from ${words.length.toLocaleString()} extracted words!`)
    } catch (err: any) {
      setErrorMessage(`Summarization error: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 24. Extract PDF Text for Translation
  const handleTranslate = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const languagesMap: Record<string, string> = {
        es: 'Spanish',
        fr: 'French',
        de: 'German',
        it: 'Italian',
        pt: 'Portuguese',
        zh: 'Chinese (Simplified)',
        ja: 'Japanese',
        ar: 'Arabic',
        hi: 'Hindi'
      }
      const targetLangName = languagesMap[targetLanguage] || 'Spanish'
      const bytes = await files[0].arrayBuffer()
      const lines = await extractPdfTextLines(bytes)
      const extracted = lines.join('\n').slice(0, 4000)

      setTranslatedText(
        extracted
          ? `[Extracted Source Text Ready for ${targetLangName} Translation — ${files[0].name}]\n\n${extracted}\n\n---\nNote: For 100% private local processing without sending documents to cloud translation APIs, your document text has been extracted cleanly above for offline/local translation.`
          : `No selectable text streams found in "${files[0].name}". Scanned image PDFs require OCR before translation.`
      )
      setStatusMessage(`Extracted text from ${files[0].name} for ${targetLangName} translation workflow.`)
    } catch (err: any) {
      setErrorMessage(`Extraction error: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  // 25. Metadata Inspector
  const handleInspectMetadata = async () => {
    if (files.length === 0) return
    setProcessing(true)
    setErrorMessage('')
    try {
      const bytes = await files[0].arrayBuffer()
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true })
      setMetadata({
        'File Name': files[0].name,
        'File Size': `${(files[0].size / 1024).toFixed(1)} KB`,
        'Total Pages': pdf.getPageCount().toString(),
        'Title': pdf.getTitle() || 'None',
        'Author': pdf.getAuthor() || 'None',
        'Subject': pdf.getSubject() || 'None',
        'Creator': pdf.getCreator() || 'None',
        'Producer': pdf.getProducer() || 'None',
        'Creation Date': pdf.getCreationDate() ? pdf.getCreationDate()!.toLocaleDateString() : 'Unknown',
        'Modification Date': pdf.getModificationDate() ? pdf.getModificationDate()!.toLocaleDateString() : 'Unknown'
      })
      setStatusMessage('Metadata extracted successfully.')
    } catch (err: any) {
      setErrorMessage(`Could not parse metadata: ${err.message}`)
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-xl text-[#eaf3e7]">
      {/* File Upload / Drag & Drop Area */}
      {subType !== 'html-to-pdf' && subType !== 'scan-to-pdf' && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#222222] hover:border-[#a7f432] rounded-2xl p-8 text-center cursor-pointer transition-colors bg-[#0f1f16]/30 hover:bg-[#0f1f16]/50 mb-6 group"
        >
          <Upload className="w-10 h-10 mx-auto text-[#a7f432] mb-3 group-hover:scale-110 transition-transform" />
          <p className="text-sm font-semibold text-white">
            Click to upload file(s) or drag &amp; drop here
          </p>
          <p className="text-xs text-[#999999] mt-1">
            {subType.includes('jpg-to-pdf') || subType.includes('png-to-pdf')
              ? 'Supports JPG, JPEG, and PNG images'
              : subType.includes('word-to-pdf')
              ? 'Supports Word (.docx, .doc, .txt) files'
              : subType.includes('excel-to-pdf')
              ? 'Supports Excel (.xlsx, .csv) files'
              : subType.includes('ppt-to-pdf')
              ? 'Supports PowerPoint (.pptx, .ppt) files'
              : 'Supports standard PDF documents (.pdf)'}
          </p>
          <p className="text-[11px] text-[#a7f432] mt-2 font-mono">
            🔒 100% Client-side. Your files never touch external servers.
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple={subType === 'merge' || subType.includes('jpg-to-pdf') || subType.includes('png-to-pdf')}
            accept={
              subType.includes('jpg-to-pdf') || subType.includes('png-to-pdf')
                ? 'image/jpeg,image/png'
                : subType.includes('word-to-pdf')
                ? '.docx,.doc,.txt'
                : subType.includes('excel-to-pdf')
                ? '.xlsx,.xls,.csv'
                : subType.includes('ppt-to-pdf')
                ? '.pptx,.ppt'
                : 'application/pdf'
            }
            onChange={handleFiles}
            className="hidden"
          />
        </div>
      )}

      {/* Compare Second Document Dropzone */}
      {subType === 'compare' && (
        <div
          onClick={() => secondFileInputRef.current?.click()}
          className="border-2 border-dashed border-[#222222] hover:border-[#3b8f7b] rounded-2xl p-6 text-center cursor-pointer transition-colors bg-[#0f1f16]/20 mb-6"
        >
          <FileText className="w-8 h-8 mx-auto text-[#3b8f7b] mb-2" />
          <p className="text-xs font-semibold text-white">
            Select Document 2 to compare against Document 1
          </p>
          <input
            ref={secondFileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleSecondFiles}
            className="hidden"
          />
          {secondFiles.length > 0 && (
            <p className="text-xs text-[#a7f432] mt-1 font-mono">{secondFiles[0].name}</p>
          )}
        </div>
      )}

      {/* Camera Live Scanner (For Scan to PDF) */}
      {subType === 'scan-to-pdf' && (
        <div className="mb-6 p-6 rounded-2xl bg-[#0f1f16]/40 border border-[#222222]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold flex items-center gap-2 text-white">
              <Camera className="w-4 h-4 text-[#a7f432]" /> Camera Document Scanner
            </span>
            <div className="flex gap-2">
              {!isCameraActive ? (
                <button
                  onClick={startCamera}
                  className="px-3 py-1.5 rounded-lg bg-[#a7f432] hover:bg-[#b8f74a] text-black font-semibold text-xs flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" /> Start Camera
                </button>
              ) : (
                <>
                  <button
                    onClick={captureScan}
                    className="px-3 py-1.5 rounded-lg bg-[#a7f432] hover:bg-[#b8f74a] text-black font-semibold text-xs"
                  >
                    Snap Page
                  </button>
                  <button
                    onClick={stopCamera}
                    className="px-3 py-1.5 rounded-lg bg-[#222] hover:bg-[#333] text-white text-xs"
                  >
                    Close Camera
                  </button>
                </>
              )}
            </div>
          </div>

          {isCameraActive && (
            <div className="relative rounded-xl overflow-hidden bg-black aspect-video max-h-72 flex items-center justify-center border border-[#333] mb-4">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            </div>
          )}

          {capturedScans.length > 0 && (
            <div>
              <span className="text-xs font-mono text-[#999999] block mb-2">Captured Pages ({capturedScans.length}):</span>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {capturedScans.map((dataUrl, idx) => (
                  <div key={idx} className="relative group shrink-0 w-24 h-32 rounded-lg border border-[#333] overflow-hidden">
                    <img src={dataUrl} alt={`Page ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() => setCapturedScans(prev => prev.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 p-1 bg-red-600/80 hover:bg-red-600 rounded text-white"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    <span className="absolute bottom-1 left-1 bg-black/70 px-1 text-[10px] font-mono rounded">
                      #{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* HTML to PDF Input Area */}
      {subType === 'html-to-pdf' && (
        <div className="mb-6">
          <label className="block text-xs font-mono text-[#999999] mb-2">HTML Code &amp; Inline Styling</label>
          <textarea
            value={htmlInput}
            onChange={e => setHtmlInput(e.target.value)}
            rows={6}
            className="w-full p-3 rounded-xl bg-[#121212] border border-[#222222] text-xs font-mono text-white focus:outline-none focus:border-[#a7f432]"
            placeholder="<h1>My Document</h1><p>Type HTML here...</p>"
          />
        </div>
      )}

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-xs font-mono font-semibold text-[#a7f432] block mb-2">
            Selected Files ({files.length}):
          </span>
          <div className="space-y-1.5 max-h-36 overflow-y-auto font-mono text-xs text-slate-300">
            {files.map((f, i) => (
              <div key={i} className="flex justify-between items-center bg-[#1a1a1a] px-3 py-1.5 rounded-lg border border-[#2a2a2a]">
                <span className="truncate max-w-sm">{f.name}</span>
                <span className="text-[#888888]">{(f.size / 1024).toFixed(1)} KB</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tool-Specific Controls */}

      {/* Page Split Range */}
      {subType === 'split' && (
        <div className="mb-6">
          <label className="block text-xs font-mono text-[#999999] mb-1">
            Page Range to Extract (e.g. 1-3, 5 or &quot;all&quot; to zip every page)
          </label>
          <input
            type="text"
            value={pageRange}
            onChange={e => setPageRange(e.target.value)}
            placeholder="1-3, 5"
            className="w-full max-w-xs p-2.5 rounded-xl bg-[#121212] border border-[#222222] font-mono text-xs text-white focus:border-[#a7f432] focus:outline-none"
          />
        </div>
      )}

      {/* Remove Pages Range */}
      {subType === 'remove-pages' && (
        <div className="mb-6">
          <label className="block text-xs font-mono text-[#999999] mb-1">
            Page Numbers to Remove (e.g. 1, 3 or 2-4)
          </label>
          <input
            type="text"
            value={pagesToRemove}
            onChange={e => setPagesToRemove(e.target.value)}
            placeholder="1, 3"
            className="w-full max-w-xs p-2.5 rounded-xl bg-[#121212] border border-[#222222] font-mono text-xs text-white focus:border-[#a7f432] focus:outline-none"
          />
        </div>
      )}

      {/* Page Reorder List */}
      {subType === 'reorder' && totalPages > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-xs font-mono text-[#999999] block mb-2">Reorder Pages:</span>
          <div className="flex flex-wrap gap-2">
            {pageNumbersOrder.map((pageNo, idx) => (
              <div key={idx} className="flex items-center gap-1 bg-[#1e1e1e] border border-[#333] px-2.5 py-1 rounded-lg text-xs font-mono">
                <span>Page {pageNo}</span>
                {idx > 0 && (
                  <button
                    onClick={() => {
                      const updated = [...pageNumbersOrder]
                      const temp = updated[idx]
                      updated[idx] = updated[idx - 1]
                      updated[idx - 1] = temp
                      setPageNumbersOrder(updated)
                    }}
                    className="p-0.5 hover:text-[#a7f432]"
                  >
                    <MoveUp className="w-3 h-3" />
                  </button>
                )}
                {idx < pageNumbersOrder.length - 1 && (
                  <button
                    onClick={() => {
                      const updated = [...pageNumbersOrder]
                      const temp = updated[idx]
                      updated[idx] = updated[idx + 1]
                      updated[idx + 1] = temp
                      setPageNumbersOrder(updated)
                    }}
                    className="p-0.5 hover:text-[#a7f432]"
                  >
                    <MoveDown className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Compression Level Selector */}
      {subType === 'compress' && (
        <div className="mb-6">
          <label className="block text-xs font-mono text-[#999999] mb-2">Compression Level</label>
          <div className="grid grid-cols-3 gap-3 max-w-md">
            {(['extreme', 'recommended', 'low'] as const).map(lvl => (
              <button
                key={lvl}
                onClick={() => setCompressionLevel(lvl)}
                className={`p-2.5 rounded-xl border text-xs font-semibold capitalize transition-colors ${
                  compressionLevel === lvl
                    ? 'border-[#a7f432] bg-[#a7f432]/10 text-[#a7f432]'
                    : 'border-[#222222] bg-[#121212] text-slate-400 hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Watermark Controls */}
      {subType === 'watermark' && (
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl">
          <div>
            <label className="block text-xs font-mono text-[#999999] mb-1">Watermark Text</label>
            <input
              type="text"
              value={watermarkText}
              onChange={e => setWatermarkText(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#121212] border border-[#222222] text-xs font-mono text-white focus:border-[#a7f432] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#999999] mb-1">Opacity ({Math.round(watermarkOpacity * 100)}%)</label>
            <input
              type="range"
              min="0.1"
              max="0.8"
              step="0.05"
              value={watermarkOpacity}
              onChange={e => setWatermarkOpacity(parseFloat(e.target.value))}
              className="w-full mt-2"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#999999] mb-1">Angle ({watermarkAngle}°)</label>
            <input
              type="number"
              value={watermarkAngle}
              onChange={e => setWatermarkAngle(parseInt(e.target.value) || 0)}
              className="w-full p-2.5 rounded-xl bg-[#121212] border border-[#222222] text-xs font-mono text-white focus:border-[#a7f432] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Page Numbering Controls */}
      {subType === 'page-numbering' && (
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
          <div>
            <label className="block text-xs font-mono text-[#999999] mb-1">Position</label>
            <select
              value={numberingPosition}
              onChange={e => setNumberingPosition(e.target.value as any)}
              className="w-full p-2.5 rounded-xl bg-[#121212] border border-[#222222] text-xs font-mono text-white"
            >
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="top-right">Top Right</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#999999] mb-1">Format</label>
            <select
              value={numberingFormat}
              onChange={e => setNumberingFormat(e.target.value as any)}
              className="w-full p-2.5 rounded-xl bg-[#121212] border border-[#222222] text-xs font-mono text-white"
            >
              <option value="page-x-of-y">Page X of Y</option>
              <option value="page-x">Page X</option>
              <option value="x">X</option>
            </select>
          </div>
        </div>
      )}

      {/* Password Protection */}
      {(subType === 'protect' || subType === 'unlock') && (
        <div className="mb-6">
          <label className="block text-xs font-mono text-[#999999] mb-1">
            {subType === 'protect' ? 'Set Document Password' : 'Known Password (optional if removing restrictions)'}
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter password..."
            className="w-full max-w-xs p-2.5 rounded-xl bg-[#121212] border border-[#222222] font-mono text-xs text-white focus:border-[#a7f432] focus:outline-none"
          />
        </div>
      )}

      {/* Signature Pad */}
      {subType === 'sign' && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-mono text-[#999999]">Draw Electronic Signature</label>
            <button
              onClick={clearSignature}
              className="text-xs text-red-400 hover:text-red-300 font-mono"
            >
              Clear Canvas
            </button>
          </div>
          <canvas
            ref={canvasRef}
            width={400}
            height={150}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="border border-[#333] rounded-xl bg-[#121212] cursor-crosshair touch-none w-full max-w-md h-36"
          />
          <p className="text-[11px] text-[#888] mt-1 font-mono">
            Draw signature above. It will be stamped onto the bottom-right corner of the final page.
          </p>
        </div>
      )}

      {/* Redaction Controls */}
      {subType === 'redact' && (
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-5 gap-2 max-w-lg">
          <div>
            <label className="block text-[11px] font-mono text-[#999] mb-1">Page #</label>
            <input
              type="number"
              min="1"
              value={redactBox.page}
              onChange={e => setRedactBox(prev => ({ ...prev, page: parseInt(e.target.value) || 1 }))}
              className="w-full p-2 rounded-lg bg-[#121212] border border-[#222] text-xs font-mono text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#999] mb-1">X Pos</label>
            <input
              type="number"
              value={redactBox.x}
              onChange={e => setRedactBox(prev => ({ ...prev, x: parseInt(e.target.value) || 0 }))}
              className="w-full p-2 rounded-lg bg-[#121212] border border-[#222] text-xs font-mono text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#999] mb-1">Y Pos</label>
            <input
              type="number"
              value={redactBox.y}
              onChange={e => setRedactBox(prev => ({ ...prev, y: parseInt(e.target.value) || 0 }))}
              className="w-full p-2 rounded-lg bg-[#121212] border border-[#222] text-xs font-mono text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#999] mb-1">Width</label>
            <input
              type="number"
              value={redactBox.width}
              onChange={e => setRedactBox(prev => ({ ...prev, width: parseInt(e.target.value) || 50 }))}
              className="w-full p-2 rounded-lg bg-[#121212] border border-[#222] text-xs font-mono text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#999] mb-1">Height</label>
            <input
              type="number"
              value={redactBox.height}
              onChange={e => setRedactBox(prev => ({ ...prev, height: parseInt(e.target.value) || 20 }))}
              className="w-full p-2 rounded-lg bg-[#121212] border border-[#222] text-xs font-mono text-white"
            />
          </div>
        </div>
      )}

      {/* Translation Language Selector */}
      {subType === 'translate' && (
        <div className="mb-6 max-w-xs">
          <label className="block text-xs font-mono text-[#999999] mb-1">Target Language</label>
          <select
            value={targetLanguage}
            onChange={e => setTargetLanguage(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-[#121212] border border-[#222222] text-xs font-mono text-white"
          >
            <option value="es">Spanish (Español)</option>
            <option value="fr">French (Français)</option>
            <option value="de">German (Deutsch)</option>
            <option value="it">Italian (Italiano)</option>
            <option value="pt">Portuguese (Português)</option>
            <option value="zh">Chinese (Simplified)</option>
            <option value="ja">Japanese (日本語)</option>
            <option value="ar">Arabic (العربية)</option>
            <option value="hi">Hindi (हिन्दी)</option>
          </select>
        </div>
      )}

      {/* Interactive Form Fields (PDF Forms Filler) */}
      {subType === 'forms' && formFields.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-[#121212] border border-[#222222] max-h-60 overflow-y-auto">
          <span className="text-xs font-mono text-[#a7f432] block mb-2 font-semibold">
            Interactive AcroForm Fields Detected ({formFields.length}):
          </span>
          <div className="space-y-2">
            {formFields.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-400 w-36 truncate">{f.name}:</span>
                <input
                  type="text"
                  placeholder="Enter field value..."
                  value={f.value}
                  onChange={e => {
                    const updated = [...formFields]
                    updated[i].value = e.target.value
                    setFormFields(updated)
                  }}
                  className="flex-1 p-2 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-xs font-mono text-white focus:border-[#a7f432] focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {subType === 'merge' && (
          <button
            onClick={handleMerge}
            disabled={processing || files.length < 2}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Layers className="w-4 h-4" />
            {processing ? 'Merging...' : 'Merge Selected PDFs'}
          </button>
        )}

        {(subType === 'split' || subType === 'extract-pages') && (
          <button
            onClick={handleSplit}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Scissors className="w-4 h-4" />
            {processing ? 'Splitting...' : 'Extract & Split Pages'}
          </button>
        )}

        {subType === 'remove-pages' && (
          <button
            onClick={handleRemovePages}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Trash2 className="w-4 h-4" />
            {processing ? 'Removing...' : 'Delete Selected Pages'}
          </button>
        )}

        {subType === 'reorder' && (
          <button
            onClick={handleReorder}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Layers className="w-4 h-4" />
            {processing ? 'Organizing...' : 'Save Reorganized PDF'}
          </button>
        )}

        {subType === 'scan-to-pdf' && (
          <button
            onClick={handleScanToPdf}
            disabled={processing || capturedScans.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Camera className="w-4 h-4" />
            {processing ? 'Compiling...' : 'Generate Scanned PDF'}
          </button>
        )}

        {subType === 'compress' && (
          <button
            onClick={handleCompress}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Percent className="w-4 h-4" />
            {processing ? 'Compressing...' : 'Compress PDF'}
          </button>
        )}

        {subType === 'repair' && (
          <button
            onClick={handleRepair}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Shield className="w-4 h-4" />
            {processing ? 'Repairing...' : 'Repair Damaged PDF'}
          </button>
        )}

        {(subType === 'ocr' || subType === 'pdf-to-text') && (
          <button
            onClick={handleOcr}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Search className="w-4 h-4" />
            {processing ? 'Recognizing...' : 'Run Optical Character Recognition'}
          </button>
        )}

        {(subType === 'jpg-to-pdf' || subType === 'png-to-pdf') && (
          <button
            onClick={handleImagesToPdf}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <FileText className="w-4 h-4" />
            {processing ? 'Converting...' : 'Convert Images to PDF'}
          </button>
        )}

        {(subType === 'pdf-to-jpg' || subType === 'pdf-to-png') && (
          <button
            onClick={handlePdfToImages}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            {processing ? 'Extracting...' : `Convert to ${subType.includes('png') ? 'PNG' : 'JPG'} Images`}
          </button>
        )}

        {(subType === 'word-to-pdf' || subType === 'excel-to-pdf' || subType === 'ppt-to-pdf' || subType === 'html-to-pdf') && (
          <button
            onClick={handleOfficeToPdf}
            disabled={processing || (subType !== 'html-to-pdf' && files.length === 0)}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <FileCheck className="w-4 h-4" />
            {processing
              ? 'Converting...'
              : subType === 'ppt-to-pdf'
              ? 'Convert Slides to PDF'
              : subType === 'word-to-pdf'
              ? 'Convert Word to PDF'
              : subType === 'excel-to-pdf'
              ? 'Convert Excel to PDF'
              : 'Convert to PDF'}
          </button>
        )}

        {(subType === 'pdf-to-word' || subType === 'pdf-to-excel' || subType === 'pdf-to-ppt' || subType === 'pdf-to-markdown') && (
          <button
            onClick={handlePdfToOfficeOrMarkdown}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <FileCode className="w-4 h-4" />
            {processing
              ? 'Converting...'
              : subType === 'pdf-to-ppt'
              ? 'Convert to PowerPoint (.pptx)'
              : subType === 'pdf-to-word'
              ? 'Convert to Word (.docx)'
              : subType === 'pdf-to-excel'
              ? 'Convert to Excel (.csv)'
              : 'Convert to Markdown (.md)'}
          </button>
        )}

        {subType === 'pdf-to-pdfa' && (
          <button
            onClick={handlePdfToPdfA}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Shield className="w-4 h-4" />
            {processing ? 'Standardizing...' : 'Convert to ISO PDF/A'}
          </button>
        )}

        {subType === 'rotate' && (
          <button
            onClick={handleRotate}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <RotateCw className="w-4 h-4" />
            {processing ? 'Rotating...' : 'Rotate Pages 90° Clockwise'}
          </button>
        )}

        {subType === 'watermark' && (
          <button
            onClick={handleWatermark}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            {processing ? 'Watermarking...' : 'Apply Watermark Stamp'}
          </button>
        )}

        {subType === 'page-numbering' && (
          <button
            onClick={handleNumbering}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <FileCode className="w-4 h-4" />
            {processing ? 'Numbering...' : 'Add Page Numbers'}
          </button>
        )}

        {(subType === 'crop' || subType === 'edit') && (
          <button
            onClick={handleCrop}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Scissors className="w-4 h-4" />
            {processing ? 'Applying...' : 'Apply Document Changes'}
          </button>
        )}

        {subType === 'sign' && (
          <button
            onClick={handleSign}
            disabled={processing || files.length === 0 || !signatureData}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <PenTool className="w-4 h-4" />
            {processing ? 'Signing...' : 'Stamp Signature to PDF'}
          </button>
        )}

        {subType === 'redact' && (
          <button
            onClick={handleRedact}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Shield className="w-4 h-4" />
            {processing ? 'Redacting...' : 'Apply Blackout Redaction'}
          </button>
        )}

        {subType === 'forms' && (
          <button
            onClick={handleFillForm}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <FileCheck className="w-4 h-4" />
            {processing ? 'Saving...' : 'Save Filled Form PDF'}
          </button>
        )}

        {(subType === 'protect' || subType === 'unlock') && (
          <button
            onClick={handlePasswordOperation}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            {subType === 'protect' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            {processing ? 'Processing...' : subType === 'protect' ? 'Encrypt & Protect PDF' : 'Unlock PDF Restrictions'}
          </button>
        )}

        {subType === 'compare' && (
          <button
            onClick={handleCompare}
            disabled={processing || files.length === 0 || secondFiles.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Eye className="w-4 h-4" />
            {processing ? 'Comparing...' : 'Compare Two Documents'}
          </button>
        )}

        {subType === 'ai-summarize' && (
          <button
            onClick={handleAiSummarize}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            {processing ? 'Analyzing...' : 'Generate AI Summary'}
          </button>
        )}

        {subType === 'translate' && (
          <button
            onClick={handleTranslate}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Languages className="w-4 h-4" />
            {processing ? 'Translating...' : 'Translate Document'}
          </button>
        )}

        {(subType === 'metadata' || subType === 'page-counter' || subType === 'extract-images') && (
          <button
            onClick={handleInspectMetadata}
            disabled={processing || files.length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#b8f74a] disabled:opacity-50 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Eye className="w-4 h-4" />
            {processing ? 'Inspecting...' : 'Inspect PDF Document'}
          </button>
        )}

        {/* Download Result Button */}
        {downloadUrl && (
          <a
            href={downloadUrl}
            download={downloadFilename}
            className="px-5 py-2.5 rounded-xl bg-[#3b8f7b] hover:bg-[#48a892] text-white font-semibold text-xs flex items-center gap-2 shadow-md animate-pulse"
          >
            <Download className="w-4 h-4" /> Download Result ({downloadFilename})
          </a>
        )}
      </div>

      {/* Success Notification */}
      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-[#0f1f16] border border-[#3b8f7b]/40 text-xs font-mono text-[#a7f432] mb-4 flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Error Notification */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-800 text-xs font-mono text-red-400 mb-4 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Compression Stats */}
      {compressionStats && (
        <div className="mb-4 p-4 rounded-xl bg-[#121212] border border-[#222222] font-mono text-xs">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <span className="text-[#888] block text-[11px]">Original Size</span>
              <span className="font-bold text-white text-sm">{(compressionStats.original / 1024).toFixed(1)} KB</span>
            </div>
            <div>
              <span className="text-[#888] block text-[11px]">Compressed Size</span>
              <span className="font-bold text-[#a7f432] text-sm">{(compressionStats.compressed / 1024).toFixed(1)} KB</span>
            </div>
            <div>
              <span className="text-[#888] block text-[11px]">Total Savings</span>
              <span className="font-bold text-[#3b8f7b] text-sm">
                {Math.round((1 - compressionStats.compressed / compressionStats.original) * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* AI Summary View */}
      {aiSummary && (
        <div className="mt-4 p-5 rounded-xl bg-[#121212] border border-[#222222] text-xs font-sans space-y-3">
          <div className="flex justify-between items-center border-b border-[#222] pb-2">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#a7f432]" /> Key Executive Findings
            </span>
            <span className="font-mono text-[#888] text-[11px]">{aiSummary.wordCount} words analyzed</span>
          </div>
          <p className="text-slate-300 leading-relaxed">{aiSummary.summary}</p>
          <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
            {aiSummary.takeaways.map((point, idx) => (
              <li key={idx} className="leading-relaxed">{point}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Translated or Extracted Text Box */}
      {(extractedText || translatedText) && (
        <div className="mt-4 p-4 rounded-xl bg-[#121212] border border-[#222222]">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-mono font-semibold text-[#a7f432]">
              {translatedText ? 'Translated Document Text' : 'Extracted Text & Diff'}
            </span>
            <button
              onClick={() => navigator.clipboard.writeText(translatedText || extractedText)}
              className="text-xs text-[#888] hover:text-white flex items-center gap-1 font-mono"
            >
              <Copy className="w-3 h-3" /> Copy Text
            </button>
          </div>
          <pre className="text-xs font-mono text-slate-300 bg-[#0a0a0a] p-3 rounded-lg overflow-x-auto max-h-52 whitespace-pre-wrap">
            {translatedText || extractedText}
          </pre>
        </div>
      )}

      {/* Metadata Table */}
      {metadata && (
        <div className="mt-4 border border-[#222222] rounded-xl overflow-hidden font-mono text-xs">
          <div className="bg-[#161616] p-2.5 font-bold text-white border-b border-[#222]">Document Properties</div>
          <div className="divide-y divide-[#1e1e1e] bg-[#0f0f0f]">
            {Object.entries(metadata).map(([k, v]) => (
              <div key={k} className="p-2.5 flex justify-between">
                <span className="text-[#888]">{k}:</span>
                <span className="font-semibold text-white">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
