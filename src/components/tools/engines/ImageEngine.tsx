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
  Sparkles
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

interface EngineProps {
  tool: ToolItem
}

export default function ImageEngine({ tool }: EngineProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [naturalWidth, setNaturalWidth] = useState(0)
  const [naturalHeight, setNaturalHeight] = useState(0)

  // Settings
  const [quality, setQuality] = useState(80)
  const [targetWidth, setTargetWidth] = useState(800)
  const [targetHeight, setTargetHeight] = useState(600)
  const [lockRatio, setLockRatio] = useState(true)
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg')
  const [filter, setFilter] = useState<'none' | 'grayscale' | 'blur' | 'pixelate'>('none')
  const [blurRadius, setBlurRadius] = useState(5)
  const [pixelSize, setPixelSize] = useState(10)
  const [watermark, setWatermark] = useState('TTech')
  const [pickedColor, setPickedColor] = useState('#6366F1')
  const [bgColor, setBgColor] = useState('#FFFFFF')
  const [processedUrl, setProcessedUrl] = useState<string | null>(null)
  const [base64Output, setBase64Output] = useState('')
  const [copied, setCopied] = useState(false)
  const [transparencyStatus, setTransparencyStatus] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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
      canvas.width = targetWidth > 0 ? targetWidth : img.width
      canvas.height = targetHeight > 0 ? targetHeight : img.height

      // Background color for PNG/WebP to JPG or custom BG
      if (tool.subType === 'bg-color' || format === 'image/jpeg') {
        ctx.fillStyle = bgColor
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }

      // Grayscale filter
      if (tool.subType === 'grayscale' || filter === 'grayscale') {
        ctx.filter = 'grayscale(100%)'
      } else if (tool.subType === 'blur' || filter === 'blur') {
        ctx.filter = `blur(${blurRadius}px)`
      } else {
        ctx.filter = 'none'
      }

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

      // Pixelator logic
      if (tool.subType === 'pixelate' || filter === 'pixelate') {
        const size = Math.max(2, pixelSize)
        const w = canvas.width
        const h = canvas.height
        const imgData = ctx.getImageData(0, 0, w, h)
        const d = imgData.data

        for (let y = 0; y < h; y += size) {
          for (let x = 0; x < w; x += size) {
            const i = (y * w + x) * 4
            const r = d[i]
            const g = d[i + 1]
            const b = d[i + 2]

            ctx.fillStyle = `rgb(${r},${g},${b})`
            ctx.fillRect(x, y, size, size)
          }
        }
      }

      // Watermark text
      if (tool.subType === 'watermark' && watermark) {
        ctx.font = 'bold 36px sans-serif'
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
        ctx.fillText(watermark, 40, canvas.height - 40)
      }

      // Export processed image
      const dataUrl = canvas.toDataURL(format, quality / 100)
      setProcessedUrl(dataUrl)
      setBase64Output(dataUrl)

      // Transparency check
      if (tool.subType === 'transparency-check') {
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
    }
    img.src = imageSrc
  }, [imageSrc, targetWidth, targetHeight, format, quality, tool.subType, bgColor, filter, blurRadius, pixelSize, watermark])

  // Re-process on parameters change
  useEffect(() => {
    if (imageSrc) {
      processImage()
    }
  }, [imageSrc, processImage])

  // Color picker eyedropper click with high-DPI & responsive touch scale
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

  const subType = tool.subType || 'compress'

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* Upload Zone */}
      {!imageSrc ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-brand-500 rounded-2xl p-12 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-dark-surface/50"
        >
          <ImageIcon className="w-12 h-12 mx-auto text-brand-500 mb-3" />
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Click to upload an image or drag &amp; drop
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Supports JPG, PNG, WebP, GIF, and SVG formats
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
        <div>
          {/* Controls Panel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800 mb-6 font-mono text-xs">
            {/* Resizer dimensions */}
            <div>
              <label className="block text-slate-500 mb-1">Target Width (px)</label>
              <input
                type="number"
                value={targetWidth}
                onChange={e => handleWidthChange(parseInt(e.target.value) || 0)}
                className="w-full p-2 border rounded-lg bg-white dark:bg-dark-card"
              />
            </div>
            <div>
              <label className="block text-slate-500 mb-1">Target Height (px)</label>
              <input
                type="number"
                value={targetHeight}
                onChange={e => handleHeightChange(parseInt(e.target.value) || 0)}
                className="w-full p-2 border rounded-lg bg-white dark:bg-dark-card"
              />
            </div>

            {/* Quality Slider */}
            <div>
              <label className="block text-slate-500 mb-1">Quality: {quality}%</label>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={e => setQuality(parseInt(e.target.value))}
                className="w-full mt-2 accent-brand-500"
              />
            </div>

            {/* Output Format */}
            <div>
              <label className="block text-slate-500 mb-1">Format</label>
              <select
                value={format}
                onChange={e => setFormat(e.target.value as any)}
                className="w-full p-2 border rounded-lg bg-white dark:bg-dark-card"
              >
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG (Lossless)</option>
                <option value="image/webp">WebP (Compact)</option>
              </select>
            </div>
          </div>

          {/* Social Presets */}
          {subType.includes('social') && (
            <div className="flex flex-wrap gap-2 mb-4 font-mono text-xs">
              <span className="text-slate-400 py-1">Quick Presets:</span>
              {[
                { name: 'YouTube Thumb (1280x720)', w: 1280, h: 720 },
                { name: 'Instagram Square (1080x1080)', w: 1080, h: 1080 },
                { name: 'Instagram Story (1080x1920)', w: 1080, h: 1920 },
                { name: 'LinkedIn Banner (1584x396)', w: 1584, h: 396 },
                { name: 'Favicon (32x32)', w: 32, h: 32 }
              ].map(p => (
                <button
                  key={p.name}
                  onClick={() => {
                    setLockRatio(false)
                    setTargetWidth(p.w)
                    setTargetHeight(p.h)
                  }}
                  className="px-2.5 py-1 rounded-lg border bg-white dark:bg-dark-card hover:border-brand-500"
                >
                  {p.name}
                </button>
              ))}
            </div>
          )}

          {/* Preview Canvas Area */}
          <div className="relative border rounded-2xl overflow-hidden bg-slate-100 dark:bg-dark-surface p-4 flex flex-col items-center justify-center mb-6">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="max-w-full max-h-[500px] object-contain rounded-lg shadow cursor-crosshair"
            />
            <p className="text-[11px] text-slate-400 mt-2 font-mono">
              Original: {naturalWidth}x{naturalHeight} px &bull; Output: {targetWidth}x{targetHeight} px
            </p>
          </div>

          {/* Eyedropper / Color Picker Result */}
          {subType === 'color-picker' && (
            <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border flex items-center justify-between font-mono text-xs mb-6">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg border shadow-sm"
                  style={{ backgroundColor: pickedColor }}
                />
                <div>
                  <span className="text-slate-400 block">Sampled Pixel Color:</span>
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{pickedColor}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(pickedColor)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1500)
                }}
                className="px-3 py-1.5 border rounded-lg"
              >
                {copied ? 'Copied' : 'Copy HEX'}
              </button>
            </div>
          )}

          {/* Transparency Status */}
          {transparencyStatus && (
            <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-xl border font-mono text-xs mb-6 font-semibold text-brand-600">
              {transparencyStatus}
            </div>
          )}

          {/* Action Download Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={() => {
                setImageSrc(null)
                setImageFile(null)
              }}
              className="px-4 py-2 text-xs font-mono text-rose-500 hover:underline"
            >
              Upload Different Image
            </button>

            <div className="flex gap-2">
              {subType === 'image-to-base64' && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(base64Output)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  }}
                  className="px-4 py-2 border rounded-xl text-xs font-semibold flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied' : 'Copy Base64'}
                </button>
              )}

              {processedUrl && (
                <a
                  href={processedUrl}
                  download={`processed_image.${format.split('/')[1]}`}
                  className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
                >
                  <Download className="w-4 h-4" /> Download Image
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

