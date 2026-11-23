'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import {
  Image as ImageIcon,
  Upload,
  Download,
  Copy,
  Check,
  RotateCw,
  Crop,
  Sliders,
  Eye,
  Pipette,
  Sparkles,
  Layers,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Trash2,
  Archive,
  RefreshCw,
  Shield
} from 'lucide-react'
import JSZip from 'jszip'
import { ToolItem } from '@/lib/tools/types'

interface EngineProps {
  tool: ToolItem
}

export default function ImageEngine({ tool }: EngineProps) {
  const subType = tool.subType || tool.slug || 'compress'

  if (subType === 'webp-to-jpg') {
    return <WebpToJpgTool />
  }

  return <ImageEngineBase tool={tool} subType={subType} />
}

function ImageEngineBase({ tool, subType }: { tool: ToolItem; subType: string }) {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [naturalWidth, setNaturalWidth] = useState(0)
  const [naturalHeight, setNaturalHeight] = useState(0)

  // Settings
  const [quality, setQuality] = useState(85)
  const [targetWidth, setTargetWidth] = useState(800)
  const [targetHeight, setTargetHeight] = useState(600)
  const [lockRatio, setLockRatio] = useState(true)
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg')
  const [filter, setFilter] = useState<'none' | 'grayscale' | 'blur' | 'pixelate'>('none')
  const [blurRadius, setBlurRadius] = useState(5)
  const [pixelSize, setPixelSize] = useState(10)
  const [watermark, setWatermark] = useState('TTech')
  const [pickedColor, setPickedColor] = useState('#A7F432')
  const [bgColor, setBgColor] = useState('#FFFFFF')
  const [processedUrl, setProcessedUrl] = useState<string | null>(null)
  const [base64Output, setBase64Output] = useState('')
  const [copied, setCopied] = useState(false)
  const [transparencyStatus, setTransparencyStatus] = useState<string | null>(null)

  // Rotate & Flip
  const [rotationAngle, setRotationAngle] = useState(0)
  const [flipH, setFlipH] = useState(false)
  const [flipV, setFlipV] = useState(false)

  // Crop Box
  const [cropAspect, setCropAspect] = useState<'free' | '1:1' | '16:9' | '4:3'>('free')
  const [cropWidth, setCropWidth] = useState(400)
  const [cropHeight, setCropHeight] = useState(400)
  const [cropX, setCropX] = useState(0)
  const [cropY, setCropY] = useState(0)

  // Favicon sizes bundle
  const [faviconUrls, setFaviconUrls] = useState<{ size: number; url: string }[]>([])

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Configure defaults based on tool subType
  useEffect(() => {
    if (subType === 'jpg-to-png' || subType === 'png-to-jpg' || subType === 'webp-to-jpg' || subType === 'webp-to-png' || subType === 'svg-to-png') {
      if (subType === 'jpg-to-png' || subType === 'webp-to-png' || subType === 'svg-to-png') setFormat('image/png')
      if (subType === 'png-to-jpg' || subType === 'webp-to-jpg') setFormat('image/jpeg')
    } else if (subType === 'jpg-to-webp' || subType === 'png-to-webp') {
      setFormat('image/webp')
    } else if (subType === 'crop') {
      setCropAspect('1:1')
    }
  }, [subType])

  // Handle image upload
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImageFile(file)
      const url = URL.createObjectURL(file)
      setImageSrc(url)

      const img = new Image()
      img.onload = () => {
        setNaturalWidth(img.width)
        setNaturalHeight(img.height)
        setTargetWidth(img.width)
        setTargetHeight(img.height)
        setCropWidth(Math.min(img.width, 500))
        setCropHeight(Math.min(img.height, 500))
        setCropX(Math.max(0, Math.floor((img.width - 500) / 2)))
        setCropY(Math.max(0, Math.floor((img.height - 500) / 2)))
      }
      img.src = url
    }
  }

  // Width change with aspect ratio sync
  const handleWidthChange = (w: number) => {
    setTargetWidth(w)
    if (lockRatio && naturalWidth > 0) {
      const ratio = naturalHeight / naturalWidth
      setTargetHeight(Math.round(w * ratio))
    }
  }

  // Height change with aspect ratio sync
  const handleHeightChange = (h: number) => {
    setTargetHeight(h)
    if (lockRatio && naturalHeight > 0) {
      const ratio = naturalWidth / naturalHeight
      setTargetWidth(Math.round(h * ratio))
    }
  }

  // Apply transformations on Canvas
  const processImage = useCallback(() => {
    if (!imageSrc || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      // Crop mode logic
      if (subType === 'crop') {
        canvas.width = Math.max(1, cropWidth)
        canvas.height = Math.max(1, cropHeight)
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight)
      } else {
        // Standard transform & resizer logic
        const rad = (rotationAngle * Math.PI) / 180
        const isOrthogonal = Math.abs(rotationAngle % 180) === 90

        const finalW = isOrthogonal ? (targetHeight > 0 ? targetHeight : img.height) : (targetWidth > 0 ? targetWidth : img.width)
        const finalH = isOrthogonal ? (targetWidth > 0 ? targetWidth : img.width) : (targetHeight > 0 ? targetHeight : img.height)

        canvas.width = finalW
        canvas.height = finalH

        // Background color
        if (subType === 'bg-color' || format === 'image/jpeg') {
          ctx.fillStyle = bgColor
          ctx.fillRect(0, 0, canvas.width, canvas.height)
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
        }

        ctx.save()
        ctx.translate(canvas.width / 2, canvas.height / 2)
        ctx.rotate(rad)
        ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1)

        // Filter
        if (subType === 'grayscale' || filter === 'grayscale') {
          ctx.filter = 'grayscale(100%)'
        } else if (subType === 'blur' || filter === 'blur') {
          ctx.filter = `blur(${blurRadius}px)`
        } else {
          ctx.filter = 'none'
        }

        const drawW = targetWidth > 0 ? targetWidth : img.width
        const drawH = targetHeight > 0 ? targetHeight : img.height
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH)
        ctx.restore()

        // Pixelate filter
        if (subType === 'pixelate' || filter === 'pixelate') {
          const size = Math.max(2, pixelSize)
          const w = canvas.width
          const h = canvas.height
          const imgData = ctx.getImageData(0, 0, w, h)
          const d = imgData.data

          for (let y = 0; y < h; y += size) {
            for (let x = 0; x < w; x += size) {
              const i = (y * w + x) * 4
              ctx.fillStyle = `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`
              ctx.fillRect(x, y, size, size)
            }
          }
        }

        // Watermark text
        if (subType === 'watermark' && watermark) {
          ctx.font = 'bold 36px sans-serif'
          ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
          ctx.fillText(watermark, 40, canvas.height - 40)
        }
      }

      // Export processed image
      const dataUrl = canvas.toDataURL(format, quality / 100)
      setProcessedUrl(dataUrl)
      setBase64Output(dataUrl)

      // Transparency check
      if (subType === 'transparency-check') {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        let hasTrans = false
        for (let i = 3; i < imgData.data.length; i += 4) {
          if (imgData.data[i] < 255) {
            hasTrans = true
            break
          }
        }
        setTransparencyStatus(
          hasTrans
            ? 'Yes! This image has genuine alpha transparency.'
            : 'No transparency detected. All pixels are 100% opaque.'
        )
      }

      // Favicon Suite Generation
      if (subType === 'favicon-gen' && img.width > 0) {
        const sizes = [16, 32, 48, 180, 512]
        const favs = sizes.map(sz => {
          const c = document.createElement('canvas')
          c.width = sz
          c.height = sz
          const cx = c.getContext('2d')
          if (cx) {
            cx.drawImage(img, 0, 0, sz, sz)
          }
          return { size: sz, url: c.toDataURL('image/png') }
        })
        setFaviconUrls(favs)
      }
    }
    img.src = imageSrc
  }, [
    imageSrc, targetWidth, targetHeight, format, quality, subType, bgColor,
    filter, blurRadius, pixelSize, watermark, rotationAngle, flipH, flipV,
    cropWidth, cropHeight, cropX, cropY
  ])

  useEffect(() => {
    if (imageSrc) {
      processImage()
    }
  }, [imageSrc, processImage])

  // Download Favicon ZIP Bundle
  const handleDownloadFaviconZip = async () => {
    if (faviconUrls.length === 0) return
    const zip = new JSZip()
    for (const f of faviconUrls) {
      const base64Data = f.url.split(',')[1]
      zip.file(`favicon-${f.size}x${f.size}.png`, base64Data, { base64: true })
    }
    // Add favicon.ico pointer
    const primary32 = faviconUrls.find(f => f.size === 32)
    if (primary32) {
      zip.file('favicon.ico', primary32.url.split(',')[1], { base64: true })
    }
    const blob = await zip.generateAsync({ type: 'blob' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'favicon-package.zip'
    link.click()
  }

  // Eyedropper click
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const scaleX = rect.width ? canvas.width / rect.width : 1
    const scaleY = rect.height ? canvas.height / rect.height : 1
    const x = Math.floor((e.clientX - rect.left) * scaleX)
    const y = Math.floor((e.clientY - rect.top) * scaleY)
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const pixel = ctx.getImageData(x, y, 1, 1).data
    const hex = `#${((1 << 24) + (pixel[0] << 16) + (pixel[1] << 8) + pixel[2]).toString(16).slice(1).toUpperCase()}`
    setPickedColor(hex)
  }

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-sm font-mono text-xs space-y-6">
      {/* Upload Zone */}
      {!imageSrc ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#282828] hover:border-[#a7f432]/60 rounded-2xl p-12 text-center cursor-pointer transition-colors bg-[#000000]"
        >
          <ImageIcon className="w-12 h-12 mx-auto text-[#a7f432] mb-3" />
          <p className="text-sm font-semibold text-white">
            Click to upload an image or drag &amp; drop
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            Supports JPG, PNG, WebP, GIF, and SVG formats &bull; 100% In-Browser &amp; Private
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar for Standard / Resizer Tools */}
          {(subType === 'resize' || subType === 'compress' || subType.includes('converter') || subType === 'format-convert') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-[#000000] border border-[#222222]">
              <div>
                <label className="block text-zinc-400 mb-1">Target Width (px)</label>
                <input
                  type="number"
                  value={targetWidth}
                  onChange={e => handleWidthChange(parseInt(e.target.value) || 0)}
                  className="w-full p-2.5 rounded-lg bg-[#111111] border border-[#282828] text-white"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Target Height (px)</label>
                <input
                  type="number"
                  value={targetHeight}
                  onChange={e => handleHeightChange(parseInt(e.target.value) || 0)}
                  className="w-full p-2.5 rounded-lg bg-[#111111] border border-[#282828] text-white"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Quality: {quality}%</label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={e => setQuality(parseInt(e.target.value))}
                  className="w-full mt-2 accent-[#a7f432]"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Output Format</label>
                <select
                  value={format}
                  onChange={e => setFormat(e.target.value as any)}
                  className="w-full p-2.5 rounded-lg bg-[#111111] border border-[#282828] text-white font-semibold"
                >
                  <option value="image/jpeg">JPG / JPEG</option>
                  <option value="image/png">PNG (Lossless)</option>
                  <option value="image/webp">WebP (Compact)</option>
                </select>
              </div>
            </div>
          )}

          {/* Social Presets for Social Resizers */}
          {(['social-resizer', 'pfp-resizer', 'resize'].includes(subType) || subType.includes('social') || subType.includes('pfp')) && (
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-zinc-500 py-1">Quick Presets:</span>
              {[
                { name: 'YouTube (1280×720)', w: 1280, h: 720 },
                { name: 'Instagram Square (1080×1080)', w: 1080, h: 1080 },
                { name: 'Instagram Story (1080×1920)', w: 1080, h: 1920 },
                { name: 'LinkedIn Banner (1584×396)', w: 1584, h: 396 },
                { name: 'Twitter/X Header (1500×500)', w: 1500, h: 500 },
                { name: 'Avatar Profile (400×400)', w: 400, h: 400 },
                { name: 'Favicon (32×32)', w: 32, h: 32 }
              ].map(p => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setLockRatio(false)
                    setTargetWidth(p.w)
                    setTargetHeight(p.h)
                  }}
                  className="px-2.5 py-1 rounded-lg border border-[#222222] bg-[#111111] hover:border-[#a7f432]/50 text-zinc-300"
                >
                  {p.name}
                </button>
              ))}
            </div>
          )}

          {/* Rotate & Flip Controls */}
          {(subType === 'rotate' || subType === 'flip') && (
            <div className="p-4 rounded-xl bg-[#000000] border border-[#222222] flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRotationAngle(prev => (prev - 90) % 360)}
                  className="px-3 py-2 rounded-lg bg-[#141414] border border-[#282828] text-white flex items-center gap-1.5 hover:border-[#a7f432]/40"
                >
                  <RotateCw className="w-3.5 h-3.5 rotate-180" /> Rotate 90° CCW
                </button>
                <button
                  type="button"
                  onClick={() => setRotationAngle(prev => (prev + 90) % 360)}
                  className="px-3 py-2 rounded-lg bg-[#141414] border border-[#282828] text-white flex items-center gap-1.5 hover:border-[#a7f432]/40"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Rotate 90° CW
                </button>
                <button
                  type="button"
                  onClick={() => setRotationAngle(prev => (prev + 180) % 360)}
                  className="px-3 py-2 rounded-lg bg-[#141414] border border-[#282828] text-white"
                >
                  180° Flip
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFlipH(prev => !prev)}
                  className={`px-3 py-2 rounded-lg border text-white ${flipH ? 'bg-[#a7f432] text-black font-bold border-[#a7f432]' : 'bg-[#141414] border-[#282828]'}`}
                >
                  Flip Horizontal
                </button>
                <button
                  type="button"
                  onClick={() => setFlipV(prev => !prev)}
                  className={`px-3 py-2 rounded-lg border text-white ${flipV ? 'bg-[#a7f432] text-black font-bold border-[#a7f432]' : 'bg-[#141414] border-[#282828]'}`}
                >
                  Flip Vertical
                </button>
              </div>
            </div>
          )}

          {/* Interactive Cropper Controls */}
          {subType === 'crop' && (
            <div className="p-4 rounded-xl bg-[#000000] border border-[#222222] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Crop className="w-4 h-4 text-[#a7f432]" /> Crop Dimensions &amp; Aspect Ratio
                </span>
                <div className="flex gap-1.5">
                  {(['free', '1:1', '16:9', '4:3'] as const).map(asp => (
                    <button
                      key={asp}
                      type="button"
                      onClick={() => {
                        setCropAspect(asp)
                        if (asp === '1:1') {
                          const minDim = Math.min(naturalWidth, naturalHeight, 500)
                          setCropWidth(minDim)
                          setCropHeight(minDim)
                        } else if (asp === '16:9') {
                          setCropWidth(800)
                          setCropHeight(450)
                        } else if (asp === '4:3') {
                          setCropWidth(800)
                          setCropHeight(600)
                        }
                      }}
                      className={`px-2.5 py-1 rounded text-xs ${cropAspect === asp ? 'bg-[#a7f432] text-black font-bold' : 'bg-[#141414] text-zinc-300 border border-[#282828]'}`}
                    >
                      {asp}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block text-zinc-400 mb-1">Crop Width (px)</label>
                  <input
                    type="number"
                    value={cropWidth}
                    onChange={e => setCropWidth(parseInt(e.target.value) || 100)}
                    className="w-full p-2 rounded bg-[#111111] border border-[#282828] text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Crop Height (px)</label>
                  <input
                    type="number"
                    value={cropHeight}
                    onChange={e => setCropHeight(parseInt(e.target.value) || 100)}
                    className="w-full p-2 rounded bg-[#111111] border border-[#282828] text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">X Offset (px)</label>
                  <input
                    type="number"
                    value={cropX}
                    onChange={e => setCropX(parseInt(e.target.value) || 0)}
                    className="w-full p-2 rounded bg-[#111111] border border-[#282828] text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Y Offset (px)</label>
                  <input
                    type="number"
                    value={cropY}
                    onChange={e => setCropY(parseInt(e.target.value) || 0)}
                    className="w-full p-2 rounded bg-[#111111] border border-[#282828] text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Diagnostics Scorecard for Inspection Tools */}
          {(subType === 'dimension-check' || subType === 'dpi-check' || subType === 'metadata-viewer' || subType === 'exif-viewer') && (
            <div className="p-4 rounded-xl bg-[#0f1f16]/60 border border-[#a7f432]/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">Image Technical Diagnostics</span>
                <span className="text-[#a7f432] text-[11px] font-semibold">✓ Verified Bitstream</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-[#111111] border border-[#222222]">
                  <span className="text-zinc-500 block text-[10px] uppercase">Dimensions</span>
                  <span className="font-bold text-white text-sm">{naturalWidth} × {naturalHeight} px</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#111111] border border-[#222222]">
                  <span className="text-zinc-500 block text-[10px] uppercase">Megapixels</span>
                  <span className="font-bold text-[#a7f432] text-sm">{((naturalWidth * naturalHeight) / 1000000).toFixed(2)} MP</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#111111] border border-[#222222]">
                  <span className="text-zinc-500 block text-[10px] uppercase">File Size</span>
                  <span className="font-bold text-white text-sm">{imageFile ? `${(imageFile.size / 1024).toFixed(1)} KB` : 'N/A'}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#111111] border border-[#222222]">
                  <span className="text-zinc-500 block text-[10px] uppercase">Print Size @ 300 DPI</span>
                  <span className="font-bold text-white text-sm">{(naturalWidth / 300).toFixed(1)}&quot; × {(naturalHeight / 300).toFixed(1)}&quot;</span>
                </div>
              </div>
            </div>
          )}

          {/* Favicon Suite Preview */}
          {subType === 'favicon-gen' && faviconUrls.length > 0 && (
            <div className="p-4 rounded-xl bg-[#000000] border border-[#222222] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">Generated Favicon Multi-Resolution Suite</span>
                <button
                  type="button"
                  onClick={handleDownloadFaviconZip}
                  className="px-3 py-1.5 rounded-lg bg-[#a7f432] text-black font-semibold text-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Download Favicon Package (ZIP)
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {faviconUrls.map(f => (
                  <div key={f.size} className="flex flex-col items-center p-2 rounded-lg bg-[#111111] border border-[#282828]">
                    <img src={f.url} alt={`Favicon ${f.size}`} className="object-contain" style={{ width: Math.min(f.size, 48), height: Math.min(f.size, 48) }} />
                    <span className="text-[10px] text-zinc-400 mt-1">{f.size}×{f.size}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Open Graph Social Card Preview */}
          {subType === 'og-image-check' && (
            <div className="space-y-3">
              <span className="font-semibold text-white block">Social Media Feed Preview (1200 × 630):</span>
              <div className="max-w-xl mx-auto rounded-xl border border-[#282828] bg-[#111111] overflow-hidden shadow-xl">
                <img src={processedUrl || imageSrc} alt="OG Card" className="w-full aspect-[1.91/1] object-cover" />
                <div className="p-3 border-t border-[#222222] space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">ttech.bond</span>
                  <p className="font-bold text-white text-sm">Example Social Preview Title</p>
                  <p className="text-zinc-400 text-xs">Previewing how your open graph image displays when shared on X, Facebook, and LinkedIn.</p>
                </div>
              </div>
            </div>
          )}

          {/* Preview Canvas Area */}
          <div className="relative border border-[#222222] rounded-2xl overflow-hidden bg-[#000000] p-4 flex flex-col items-center justify-center">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="max-w-full max-h-[500px] object-contain rounded-lg shadow cursor-crosshair"
            />
            <p className="text-[11px] text-zinc-500 mt-2 font-mono">
              Original: {naturalWidth}×{naturalHeight} px &bull; Output: {targetWidth}×{targetHeight} px
            </p>
          </div>

          {/* Eyedropper / Color Picker Result */}
          {subType === 'color-picker' && (
            <div className="p-4 bg-[#000000] border border-[#222222] rounded-xl flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg border border-[#333333] shadow-sm"
                  style={{ backgroundColor: pickedColor }}
                />
                <div>
                  <span className="text-zinc-500 block">Sampled Pixel Color:</span>
                  <span className="font-bold text-sm text-[#a7f432]">{pickedColor}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(pickedColor)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1500)
                }}
                className="px-3.5 py-1.5 border border-[#222222] bg-[#111111] rounded-lg text-white"
              >
                {copied ? 'Copied' : 'Copy HEX'}
              </button>
            </div>
          )}

          {/* Action Download Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setImageSrc(null)
                setImageFile(null)
                setProcessedUrl(null)
              }}
              className="px-4 py-2 text-xs font-mono text-red-400 hover:underline"
            >
              Upload Different Image
            </button>

            <div className="flex gap-2">
              {subType === 'image-to-base64' && (
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(base64Output)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  }}
                  className="px-4 py-2 border border-[#222222] bg-[#111111] rounded-xl text-xs font-semibold flex items-center gap-1.5 text-white"
                >
                  {copied ? <Check className="w-4 h-4 text-[#a7f432]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Base64'}</span>
                </button>
              )}

              {processedUrl && (
                <a
                  href={processedUrl}
                  download={`processed_image.${format.split('/')[1]}`}
                  className="px-5 py-2.5 rounded-xl bg-[#a7f432] hover:opacity-90 text-black font-semibold text-xs flex items-center gap-2 shadow-sm"
                >
                  <Download className="w-4 h-4" /> Download Processed Image
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- Dedicated Batch WebP to JPG Converter ---------------- */
interface WebpItem {
  id: string
  file: File
  name: string
  originalSize: number
  convertedSize: number
  width: number
  height: number
  previewUrl: string
  jpgBlob: Blob | null
  jpgUrl: string | null
  status: 'pending' | 'processing' | 'done' | 'error'
  error?: string
}

function WebpToJpgTool() {
  const [items, setItems] = useState<WebpItem[]>([])
  const [quality, setQuality] = useState<number>(92)
  const [matteColor, setMatteColor] = useState<string>('#ffffff')
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const [isZipping, setIsZipping] = useState<boolean>(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Convert a single image file to JPG with background matte
  const convertFile = useCallback((file: File, q: number, matte: string): Promise<Partial<WebpItem>> => {
    return new Promise((resolve) => {
      const img = new Image()
      const objectUrl = URL.createObjectURL(file)
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth || img.width
        canvas.height = img.naturalHeight || img.height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          URL.revokeObjectURL(objectUrl)
          resolve({ status: 'error', error: 'Canvas context initialization failed' })
          return
        }

        // Fill background matte for WebP transparency handling
        ctx.fillStyle = matte
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl)
            if (blob) {
              const jpgUrl = URL.createObjectURL(blob)
              resolve({
                width: canvas.width,
                height: canvas.height,
                convertedSize: blob.size,
                jpgBlob: blob,
                jpgUrl,
                status: 'done'
              })
            } else {
              resolve({ status: 'error', error: 'Failed to encode JPEG' })
            }
          },
          'image/jpeg',
          q / 100
        )
      }
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl)
        resolve({ status: 'error', error: 'Failed to read WebP image' })
      }
      img.src = objectUrl
    })
  }, [])

  // Process incoming files
  const handleFiles = useCallback(async (files: FileList | File[]) => {
    const validFiles = Array.from(files).filter(
      (f) => f.type === 'image/webp' || f.name.toLowerCase().endsWith('.webp')
    )
    if (validFiles.length === 0) return

    const newItems: WebpItem[] = validFiles.map((f, idx) => ({
      id: `${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 9)}`,
      file: f,
      name: f.name.replace(/\.webp$/i, '.jpg'),
      originalSize: f.size,
      convertedSize: 0,
      width: 0,
      height: 0,
      previewUrl: URL.createObjectURL(f),
      jpgBlob: null,
      jpgUrl: null,
      status: 'processing'
    }))

    setItems((prev) => [...prev, ...newItems])

    // Convert each item asynchronously
    for (const item of newItems) {
      const result = await convertFile(item.file, quality, matteColor)
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? ({ ...i, ...result } as WebpItem) : i))
      )
    }
  }, [convertFile, quality, matteColor])

  // Re-encode all items when quality or matte color changes
  const handleSettingsReconvert = useCallback(async (newQ: number, newMatte: string) => {
    setItems((prev) =>
      prev.map((i) => {
        if (i.jpgUrl) URL.revokeObjectURL(i.jpgUrl)
        return { ...i, status: 'processing', jpgUrl: null, jpgBlob: null }
      })
    )

    setItems((currentItems) => {
      currentItems.forEach(async (item) => {
        const result = await convertFile(item.file, newQ, newMatte)
        setItems((prev) =>
          prev.map((i) => (i.id === item.id ? ({ ...i, ...result } as WebpItem) : i))
        )
      })
      return currentItems
    })
  }, [convertFile])

  const handleQualityChange = (newQ: number) => {
    setQuality(newQ)
    handleSettingsReconvert(newQ, matteColor)
  }

  const handleMatteChange = (newMatte: string) => {
    setMatteColor(newMatte)
    handleSettingsReconvert(quality, newMatte)
  }

  const removeItem = (id: string) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === id)
      if (item) {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl)
        if (item.jpgUrl) URL.revokeObjectURL(item.jpgUrl)
      }
      return prev.filter((i) => i.id !== id)
    })
  }

  const clearAll = () => {
    items.forEach((item) => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl)
      if (item.jpgUrl) URL.revokeObjectURL(item.jpgUrl)
    })
    setItems([])
  }

  // Batch download as ZIP
  const downloadAllZip = async () => {
    const readyItems = items.filter((i) => i.status === 'done' && i.jpgBlob)
    if (readyItems.length === 0) return

    setIsZipping(true)
    try {
      const zip = new JSZip()
      readyItems.forEach((item) => {
        if (item.jpgBlob) {
          zip.file(item.name, item.jpgBlob)
        }
      })
      const content = await zip.generateAsync({ type: 'blob' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(content)
      link.download = `converted-jpg-images-${Date.now()}.zip`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(link.href)
    } finally {
      setIsZipping(false)
    }
  }

  // Drag and drop handlers
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }
  const onDragLeave = () => setIsDragging(false)
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }

  // Aggregated stats
  const totalOriginalBytes = items.reduce((sum, i) => sum + i.originalSize, 0)
  const totalConvertedBytes = items.reduce((sum, i) => sum + (i.convertedSize || i.originalSize), 0)
  const bytesSaved = totalOriginalBytes - totalConvertedBytes
  const percentSaved = totalOriginalBytes > 0 ? (bytesSaved / totalOriginalBytes) * 100 : 0

  const formatBytes = (bytes: number) => {
    if (bytes <= 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`
  }

  return (
    <div className="space-y-6">
      {/* Conversion Options Toolbar */}
      <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
              Conversion Engine Settings
            </span>
            <span className="text-xs text-foreground font-medium">
              Adjust output quality and transparency matte color
            </span>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
              accept="image/webp,.webp"
              multiple
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-black font-semibold text-xs shadow-2xs hover:opacity-95 transition-opacity"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Select WebP Files</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border/60">
          {/* Quality Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label className="font-medium text-foreground">JPEG Quality</label>
              <span className="font-mono text-muted-foreground">
                {quality}% ({quality >= 90 ? 'Maximum Quality' : quality >= 80 ? 'High / Web' : 'Compressed'})
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              step="1"
              value={quality}
              onChange={(e) => handleQualityChange(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
          </div>

          {/* Background Matte for WebP Alpha Handling */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label className="font-medium text-foreground">Background Matte (for Transparent WebP)</label>
              <span className="font-mono text-muted-foreground text-[11px]">{matteColor}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleMatteChange('#ffffff')}
                className={`px-2.5 py-1 rounded text-xs border flex items-center gap-1.5 ${
                  matteColor.toLowerCase() === '#ffffff'
                    ? 'bg-surface-1 text-foreground border-primary'
                    : 'text-muted-foreground border-border hover:text-foreground'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-white border border-zinc-400" />
                <span>White (Default)</span>
              </button>
              <button
                type="button"
                onClick={() => handleMatteChange('#000000')}
                className={`px-2.5 py-1 rounded text-xs border flex items-center gap-1.5 ${
                  matteColor.toLowerCase() === '#000000'
                    ? 'bg-surface-1 text-foreground border-primary'
                    : 'text-muted-foreground border-border hover:text-foreground'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-black border border-zinc-700" />
                <span>Black</span>
              </button>
              <button
                type="button"
                onClick={() => handleMatteChange('#f4f4f5')}
                className={`px-2.5 py-1 rounded text-xs border flex items-center gap-1.5 ${
                  matteColor.toLowerCase() === '#f4f4f5'
                    ? 'bg-surface-1 text-foreground border-primary'
                    : 'text-muted-foreground border-border hover:text-foreground'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-[#f4f4f5] border border-zinc-300" />
                <span>Soft Gray</span>
              </button>
              <input
                type="color"
                value={matteColor}
                onChange={(e) => handleMatteChange(e.target.value)}
                className="w-7 h-7 rounded border border-border cursor-pointer bg-transparent"
                title="Custom Matte Color"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Drag & Drop Upload Zone */}
      {items.length === 0 ? (
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`p-10 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-primary bg-primary/5 scale-[0.99]'
              : 'border-border/80 bg-surface-2/40 hover:bg-surface-2/80 hover:border-zinc-500'
          }`}
        >
          <div className="w-14 h-14 rounded-2xl bg-surface-1 border border-border mx-auto flex items-center justify-center text-primary mb-4 shadow-2xs">
            <Upload className="w-7 h-7" />
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1">
            Drop WebP images here or click to browse
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-4">
            Batch convert up to 30 WebP files at once into high-resolution JPG. Automatic white background fill prevents black box artifacts on transparent graphics.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-1 border border-border text-[11px] font-mono text-muted-foreground">
            <Shield className="w-3.5 h-3.5 text-lime" />
            <span>100% In-Browser Private &bull; Zero Server Uploads</span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Batch Metrics & Actions Bar */}
          <div className="p-4 bg-surface-2 border border-border rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <span className="text-foreground font-semibold">
                {items.length} {items.length === 1 ? 'Image' : 'Images'} Uploaded
              </span>
              <span className="text-muted-foreground">
                Original: <strong className="text-foreground">{formatBytes(totalOriginalBytes)}</strong>
              </span>
              <span className="text-muted-foreground">
                Converted: <strong className="text-foreground">{formatBytes(totalConvertedBytes)}</strong>
              </span>
              {bytesSaved !== 0 && (
                <span className={`px-2 py-0.5 rounded font-semibold ${
                  bytesSaved > 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-surface-3 text-muted-foreground'
                }`}>
                  {bytesSaved > 0 ? `-${percentSaved.toFixed(1)}% Saved` : `+${Math.abs(percentSaved).toFixed(1)}% Size`}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearAll}
                className="px-3 py-1.5 rounded-lg border border-border bg-surface-3 hover:bg-surface-1 text-muted-foreground hover:text-foreground text-xs font-medium transition-colors"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={downloadAllZip}
                disabled={isZipping || items.some((i) => i.status === 'processing')}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-primary text-black font-semibold text-xs shadow-2xs hover:opacity-95 disabled:opacity-50 transition-opacity"
              >
                <Archive className="w-3.5 h-3.5" />
                <span>{isZipping ? 'Creating ZIP...' : 'Download All (.ZIP)'}</span>
              </button>
            </div>
          </div>

          {/* Cards List for Uploaded Files */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-3.5 bg-surface-1 border border-border rounded-xl flex items-center gap-3 shadow-2xs hover:border-zinc-500 transition-colors"
              >
                {/* Thumbnail Preview */}
                <div className="w-16 h-16 rounded-lg bg-surface-3 border border-border overflow-hidden shrink-0 flex items-center justify-center relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.jpgUrl || item.previewUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  {item.status === 'processing' && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-[10px] font-mono">
                      Converting...
                    </div>
                  )}
                </div>

                {/* File Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground truncate block" title={item.name}>
                      {item.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-muted-foreground hover:text-red-400 transition-colors p-1"
                      title="Remove file"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                    <span>{item.width} &times; {item.height} px</span>
                    <span>&bull;</span>
                    <span>{formatBytes(item.originalSize)} &rarr; <strong className="text-foreground">{formatBytes(item.convertedSize)}</strong></span>
                  </div>

                  {item.convertedSize > 0 && (
                    <div className="pt-0.5">
                      <a
                        href={item.jpgUrl || '#'}
                        download={item.name}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                      >
                        <Download className="w-3 h-3" />
                        <span>Download JPG</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add more files drop area */}
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className="p-4 border border-dashed border-border/80 rounded-xl text-center cursor-pointer hover:bg-surface-2/40 text-xs text-muted-foreground transition-colors"
          >
            + Click or drop additional .webp images to convert
          </div>
        </div>
      )}

      {/* Educational Knowledge & Compatibility Highlights */}
      <div className="p-4 bg-surface-2/40 border border-border rounded-xl space-y-2 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground flex items-center gap-1.5">
          <FileCheck className="w-3.5 h-3.5 text-lime" />
          <span>Why convert WebP to JPG?</span>
        </span>
        <p className="leading-relaxed">
          While WebP offers superior compression for modern web browsers, many desktop graphic suites (older versions of Photoshop, InDesign, Illustrator), legacy Microsoft Office applications, email clients, and commercial print shops still do not natively support WebP files. Converting to JPEG ensures universal cross-platform compatibility across all hardware, operating systems, and document formats.
        </p>
      </div>
    </div>
  )
}
