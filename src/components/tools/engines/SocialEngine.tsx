'use client'

import React, { useState, useRef, useMemo } from 'react'
import {
  Share2, Youtube, Instagram, Twitter, Linkedin, Image as ImageIcon,
  Copy, Check, Download, Hash, Sparkles, TrendingUp, DollarSign, Sliders,
  ExternalLink, Search, Flame, AlertCircle, ArrowRight
} from 'lucide-react'
import { ToolItem } from '@/lib/tools/types'

export function SocialEngine({ tool }: { tool: ToolItem }) {
  const [copied, setCopied] = useState(false)
  const [subType] = useState<string>(tool.subType || tool.slug)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Platform Image Resizers */}
      {(subType === 'yt-thumb-resizer' || subType === 'yt-banner-resizer' || subType === 'yt-pfp-resizer' || subType === 'ig-image-resizer' || subType === 'tiktok-dimension-check' || subType === 'fb-cover-resizer' || subType === 'fb-pfp-resizer' || subType === 'linkedin-banner-resizer' || subType === 'thumb-compress' || subType === 'aspect-ratio-calc') && (
        <SocialResizerTool subType={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* X / Twitter Post Counter & Thread Splitter */}
      {subType === 'x-post-counter' && <XPostCounterTool onCopy={copyToClipboard} copied={copied} />}

      {/* YouTube Optimization (Title, Description, Tags, Timestamps) */}
      {(subType === 'yt-title-counter' || subType === 'yt-desc-formatter' || subType === 'yt-tag-formatter' || subType === 'yt-timestamp-gen') && (
        <YouTubeOptimizationTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Bio & Headline Formatters (IG, TikTok, LinkedIn) */}
      {(subType === 'ig-bio-formatter' || subType === 'ig-caption-breaker' || subType === 'tiktok-bio-counter' || subType === 'linkedin-headline-counter') && (
        <BioFormatterTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Hashtag, Bio & Caption Generators */}
      {(subType === 'hashtag-gen' || subType === 'bio-gen' || subType === 'caption-gen' || subType === 'content-calendar') && (
        <SocialGeneratorsTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Engagement Rate & Influencer Pricing */}
      {(subType === 'engagement-rate' || subType === 'influencer-rate' || subType === 'utm-campaign') && (
        <SocialAnalyticsTool mode={subType} onCopy={copyToClipboard} copied={copied} />
      )}

      {/* YouTube Thumbnail Downloader */}
      {subType === 'yt-thumb-downloader' && (
        <YouTubeThumbnailDownloaderTool onCopy={copyToClipboard} copied={copied} />
      )}

      {/* Social Hook & Headline Analyzer */}
      {subType === 'hook-analyzer' && (
        <SocialHookAnalyzerTool onCopy={copyToClipboard} copied={copied} />
      )}
    </div>
  )
}

/* ---------------- Social Image Resizer & Dimension Guide ---------------- */
function SocialResizerTool({ subType, onCopy, copied }: { subType: string; onCopy: (t: string) => void; copied: boolean }) {
  const presets: Record<string, { label: string; w: number; h: number; ratio: string }> = {
    'yt-thumb-resizer': { label: 'YouTube Thumbnail', w: 1280, h: 720, ratio: '16:9' },
    'yt-banner-resizer': { label: 'YouTube Banner', w: 2560, h: 1440, ratio: '16:9' },
    'yt-pfp-resizer': { label: 'YouTube Channel Icon', w: 800, h: 800, ratio: '1:1' },
    'ig-image-resizer': { label: 'Instagram Square / Portrait', w: 1080, h: 1080, ratio: '1:1' },
    'tiktok-dimension-check': { label: 'TikTok Video / Safe Zone', w: 1080, h: 1920, ratio: '9:16' },
    'linkedin-banner-resizer': { label: 'LinkedIn Cover Banner', w: 1584, h: 396, ratio: '4:1' },
    'fb-cover-resizer': { label: 'Facebook Cover Photo', w: 820, h: 312, ratio: '2.6:1' },
    'fb-pfp-resizer': { label: 'Facebook Profile Picture', w: 170, h: 170, ratio: '1:1' },
    'aspect-ratio-calc': { label: 'Standard Full HD', w: 1920, h: 1080, ratio: '16:9' },
    'thumb-compress': { label: 'Compressed Thumbnail', w: 1280, h: 720, ratio: '16:9' }
  }

  const preset = presets[subType] || presets['yt-thumb-resizer']
  const [targetWidth, setTargetWidth] = useState(preset.w)
  const [targetHeight, setTargetHeight] = useState(preset.h)
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [resizedUrl, setResizedUrl] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      setImageSrc(event.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const processResize = () => {
    if (!imageSrc) return
    const img = new Image()
    img.src = imageSrc
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = targetWidth
      canvas.height = targetHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight)
        setResizedUrl(canvas.toDataURL('image/jpeg', 0.9))
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="p-4 bg-surface-2 border border-border rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-semibold text-sm text-foreground">{preset.label}</span>
          <span className="text-xs text-muted-foreground block">
            Target Dimensions: <strong className="text-primary">{targetWidth} × {targetHeight} px</strong> ({preset.ratio})
          </span>
        </div>
        <div className="flex gap-2">
          <input type="file" accept="image/*" onChange={handleFileUpload} className="text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:opacity-90" />
        </div>
      </div>

      {imageSrc && (
        <div className="flex flex-col items-center justify-center p-6 bg-surface-2 border border-border rounded-xl space-y-4">
          <img src={imageSrc} alt="Uploaded social media source image preview" className="max-h-64 rounded-lg object-contain border border-border" />
          <button
            onClick={processResize}
            className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
          >
            <Sliders className="w-4 h-4" /> Resize to {targetWidth} × {targetHeight}
          </button>
        </div>
      )}

      {resizedUrl && (
        <div className="p-6 bg-surface-2 border border-border rounded-xl flex flex-col items-center justify-center space-y-3">
          <span className="text-xs font-semibold text-emerald-400">✓ Resized Image Ready</span>
          <img src={resizedUrl} alt="Resized social media output image" className="max-h-56 rounded-lg border border-border" />
          <a
            href={resizedUrl}
            download={`social-${targetWidth}x${targetHeight}.jpg`}
            className="px-4 py-2 bg-primary hover:bg-[#b8ff3e] text-black font-semibold rounded-lg text-sm flex items-center gap-1.5 hover:shadow-[0_0_20px_rgba(167,244,50,0.3)] active:scale-[0.98] transition-all duration-200"
          >
            <Download className="w-4 h-4" /> Download JPG
          </a>
        </div>
      )}
    </div>
  )
}

/* ---------------- X / Twitter Post Counter & Thread Splitter ---------------- */
function XPostCounterTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [text, setText] = useState('Building modern developer utilities with Next.js and TypeScript. Fast, responsive, accessible, and completely free to use online.')
  const charLimit = 280
  const remaining = charLimit - text.length

  // Thread splitter
  const words = text.split(' ')
  const tweets: string[] = []
  let current = ''

  words.forEach(w => {
    if ((current + ' ' + w).length <= 260) {
      current += (current ? ' ' : '') + w
    } else {
      if (current) tweets.push(current)
      current = w
    }
  })
  if (current) tweets.push(current)

  const isThread = tweets.length > 1

  return (
    <div className="space-y-6">
      <div>
        <div className="flex justify-between items-center text-xs font-medium mb-1">
          <span>X / Twitter Post Draft</span>
          <span className={remaining < 0 ? 'text-red-500 font-bold' : remaining <= 20 ? 'text-amber-500 font-bold' : 'text-emerald-500'}>
            {remaining} characters left ({text.length} / 280)
          </span>
        </div>
        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg p-3 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="What's happening?"
        />
      </div>

      {isThread && (
        <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-3">
          <span className="text-xs font-semibold uppercase text-muted-foreground block">
            Auto-Split Thread ({tweets.length} Posts)
          </span>
          {tweets.map((tw, i) => (
            <div key={i} className="p-3 bg-surface-1 border border-border rounded-lg text-xs space-y-1">
              <div className="flex justify-between text-muted-foreground font-mono">
                <span>{i + 1} / {tweets.length}</span>
                <button onClick={() => onCopy(`${tw} (${i + 1}/${tweets.length})`)} className="hover:text-foreground">
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-foreground">{tw} ({i + 1}/{tweets.length})</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------------- YouTube Optimization (Title, Desc, Tags, Timestamps) ---------------- */
function YouTubeOptimizationTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [title, setTitle] = useState('How to Build a Modern Web App in 2026 (Full Tutorial)')
  const [tags, setTags] = useState('nextjs, react, web development, tutorial, coding')
  const [timestamps, setTimestamps] = useState(`00:00 - Introduction & Demo
02:30 - Setting Up Environment
07:15 - Building Core Features
18:45 - Deployment & Testing`)

  return (
    <div className="space-y-6">
      {mode === 'yt-title-counter' && (
        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span>YouTube Video Title</span>
            <span className={title.length > 60 ? 'text-amber-500' : 'text-emerald-500'}>
              {title.length} / 100 chars (Optimal mobile length: ≤ 60)
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      )}

      {mode === 'yt-tag-formatter' && (
        <div>
          <label className="block text-xs font-medium mb-1">Comma-Separated Tags (Max 500 chars)</label>
          <textarea
            rows={4}
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg p-3 text-foreground font-mono text-xs focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <span className="text-xs text-muted-foreground mt-1 block">Total Tag Characters: {tags.length} / 500</span>
        </div>
      )}

      {(mode === 'yt-timestamp-gen' || mode === 'yt-desc-formatter') && (
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-medium">Video Chapters / Timestamps</label>
            <button onClick={() => onCopy(timestamps)} className="text-xs text-primary hover:underline flex items-center gap-1">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Chapters
            </button>
          </div>
          <textarea
            rows={5}
            value={timestamps}
            onChange={(e) => setTimestamps(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg p-3 text-foreground font-mono text-xs focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      )}
    </div>
  )
}

/* ---------------- Bio Formatters (IG, TikTok, LinkedIn) ---------------- */
function BioFormatterTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [bio, setBio] = useState('Product Architect & Maker.\nBuilding daily tools for creators & engineers.\nAustin, TX | Check out the toolkit.')
  const limit = mode === 'tiktok-bio-counter' ? 80 : mode === 'linkedin-headline-counter' ? 220 : 150

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-medium">
        <span>Bio / Headline Text</span>
        <span className={bio.length > limit ? 'text-red-500 font-bold' : 'text-emerald-500'}>
          {bio.length} / {limit} Characters
        </span>
      </div>
      <textarea
        rows={4}
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        className="w-full bg-surface-2 border border-border rounded-lg p-3 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
      />
      <div className="flex justify-end">
        <button
          onClick={() => onCopy(bio)}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-xs flex items-center gap-1.5 hover:opacity-90"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy Bio
        </button>
      </div>
    </div>
  )
}

/* ---------------- Hashtags, Bio & Caption Generator ---------------- */
function SocialGeneratorsTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [topic, setTopic] = useState('technology')
  const [hashtags, setHashtags] = useState<string[]>([
    '#tech', '#developer', '#coding', '#software', '#webdev',
    '#programming', '#fullstack', '#javascript', '#reactjs', '#nextjs',
    '#opensource', '#innovation', '#ai', '#engineering', '#future'
  ])

  const generate = () => {
    const lists: Record<string, string[]> = {
      technology: ['#tech', '#developer', '#coding', '#webdev', '#software', '#ai', '#engineering', '#innovation'],
      fitness: ['#fitness', '#workout', '#gymlife', '#healthylifestyle', '#bodybuilding', '#fitfam', '#motivation'],
      travel: ['#travel', '#wanderlust', '#explore', '#adventure', '#vacation', '#travelgram', '#photography']
    }
    setHashtags(lists[topic] || lists.technology)
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="technology">Technology & Coding</option>
          <option value="fitness">Fitness & Health</option>
          <option value="travel">Travel & Photography</option>
        </select>
        <button
          onClick={generate}
          className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg text-sm flex items-center gap-1.5 hover:opacity-90"
        >
          <Sparkles className="w-4 h-4" /> Generate Hashtags
        </button>
      </div>

      <div className="p-4 bg-surface-2 border border-border rounded-xl">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold uppercase text-muted-foreground">Generated Tags ({hashtags.length})</span>
          <button onClick={() => onCopy(hashtags.join(' '))} className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />} Copy All
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {hashtags.map((h, i) => (
            <span key={i} className="px-2.5 py-1 bg-surface-1 border border-border rounded-lg text-xs font-mono text-primary">
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Social Engagement & Influencer Rate Calculator ---------------- */
function SocialAnalyticsTool({ mode, onCopy, copied }: { mode: string; onCopy: (t: string) => void; copied: boolean }) {
  const [followers, setFollowers] = useState(25000)
  const [likes, setLikes] = useState(850)
  const [comments, setComments] = useState(65)

  // Engagement Rate = ((Likes + Comments) / Followers) * 100
  const totalInteractions = likes + comments
  const engagementRate = followers > 0 ? (totalInteractions / followers) * 100 : 0

  // Estimated Sponsored Post Rate: ~$10 per 1,000 followers adjusted for engagement
  const baselineRate = (followers / 1000) * 10
  const adjustedRate = baselineRate * Math.max(0.5, engagementRate / 2)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Total Followers</label>
          <input type="number" value={followers} onChange={(e) => setFollowers(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Average Likes per Post</label>
          <input type="number" value={likes} onChange={(e) => setLikes(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Average Comments per Post</label>
          <input type="number" value={comments} onChange={(e) => setComments(Number(e.target.value))} className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Engagement Rate</span>
          <span className="text-4xl font-extrabold font-mono text-primary">{engagementRate.toFixed(2)}%</span>
          <span className="text-xs text-muted-foreground block mt-1">
            {engagementRate >= 3.5 ? 'High Engagement (Top 10%)' : engagementRate >= 1.5 ? 'Good Average Engagement' : 'Low Engagement (< 1.5%)'}
          </span>
        </div>
        <div className="p-6 bg-surface-2 border border-border rounded-xl">
          <span className="text-xs text-muted-foreground block mb-1">Estimated Sponsored Rate</span>
          <span className="text-4xl font-extrabold font-mono text-emerald-500">${adjustedRate.toFixed(0)}</span>
          <span className="text-xs text-muted-foreground block mt-1">Estimated fair price per sponsored post / reel</span>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Trending: YouTube Thumbnail Downloader ---------------- */
function YouTubeThumbnailDownloaderTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [urlInput, setUrlInput] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ')
  const [downloadingTier, setDownloadingTier] = useState<string | null>(null)

  const videoId = useMemo(() => {
    if (!urlInput.trim()) return null
    const clean = urlInput.trim()
    if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) return clean
    const match = clean.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([a-zA-Z0-9_-]{11})/)
    return match ? match[1] : null
  }, [urlInput])

  const tiers = useMemo(() => {
    if (!videoId) return []
    return [
      {
        id: 'maxres',
        label: 'Maximum Resolution (Full HD)',
        width: 1280,
        height: 720,
        url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        badge: '1080p / 720p HD'
      },
      {
        id: 'sd',
        label: 'Standard Definition (SD)',
        width: 640,
        height: 480,
        url: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,
        badge: '640 × 480'
      },
      {
        id: 'hq',
        label: 'High Quality (HQ)',
        width: 480,
        height: 360,
        url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        badge: '480 × 360'
      },
      {
        id: 'mq',
        label: 'Medium Quality (MQ)',
        width: 320,
        height: 180,
        url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
        badge: '320 × 180'
      }
    ]
  }, [videoId])

  const handleDownload = async (imgUrl: string, tierId: string) => {
    try {
      setDownloadingTier(tierId)
      // Download directly via blob or fallback anchor
      const res = await fetch(imgUrl)
      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = blobUrl
      a.download = `youtube_thumbnail_${videoId || 'video'}_${tierId}.jpg`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(blobUrl)
    } catch {
      // Direct tab fallback if CORS restricted
      window.open(imgUrl, '_blank')
    } finally {
      setDownloadingTier(null)
    }
  }

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#1f1f1f]">
        <div>
          <div className="flex items-center gap-2">
            <Youtube className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-bold text-white">YouTube Thumbnail Downloader &amp; Grabber</h2>
          </div>
          <p className="text-xs text-[#888888] mt-0.5">
            Extract official high-resolution 1080p Full HD MaxRes, SD, and HQ cover thumbnails with 1-click download.
          </p>
        </div>
      </div>

      {/* Input Field */}
      <div className="space-y-2">
        <label className="text-xs font-mono text-[#888888]">Paste YouTube Video or Short Link:</label>
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={urlInput}
              onChange={e => setUrlInput(e.target.value)}
              placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ or youtu.be/..."
              className="w-full bg-[#0d0d0d] border border-[#222222] focus:border-[#a7f432] rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-white placeholder:text-[#555555] outline-none"
            />
          </div>
          {urlInput && (
            <button
              type="button"
              onClick={() => setUrlInput('')}
              className="px-3 py-2.5 bg-[#141414] hover:bg-[#1f1f1f] border border-[#222222] text-[#888888] hover:text-white rounded-xl text-xs font-mono transition-colors"
            >
              Clear
            </button>
          )}
        </div>
        {videoId && (
          <p className="text-xs text-[#a7f432] font-mono">
            ✓ Detected Video ID: <span className="font-bold underline">{videoId}</span>
          </p>
        )}
      </div>

      {/* Thumbnail Tiers Grid */}
      {videoId ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {tiers.map(tier => (
            <div
              key={tier.id}
              className="p-4 rounded-xl bg-[#121212] border border-[#222222] hover:border-[#333333] transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{tier.label}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#181818] text-[#a7f432] border border-[#2a2a2a]">
                  {tier.badge}
                </span>
              </div>

              {/* Thumbnail Image Box */}
              <div className="relative aspect-video rounded-lg overflow-hidden bg-black/50 border border-[#1f1f1f] group">
                <img
                  src={tier.url}
                  alt={tier.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={e => {
                    // Fallback to hqdefault if maxres not available for older video
                    if (tier.id === 'maxres') {
                      ;(e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                    }
                  }}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleDownload(tier.url, tier.id)}
                  disabled={downloadingTier === tier.id}
                  className="flex-1 py-2 px-3 bg-[#a7f432] hover:bg-[#b8f74a] text-black font-semibold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors shadow-sm disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadingTier === tier.id ? 'Downloading...' : 'Download Image'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onCopy(tier.url)}
                  className="py-2 px-3 bg-[#181818] hover:bg-[#222222] border border-[#2a2a2a] text-[#888888] hover:text-white rounded-lg text-xs font-mono flex items-center gap-1 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy URL</span>
                </button>
                <a
                  href={tier.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-[#181818] hover:bg-[#222222] border border-[#2a2a2a] text-[#888888] hover:text-white rounded-lg transition-colors"
                  aria-label="Open in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-[#666666] border border-dashed border-[#222222] rounded-xl">
          <Youtube className="w-10 h-10 mx-auto text-[#444444] mb-2" />
          <p className="text-xs text-white">Enter any valid YouTube video URL to load high-resolution thumbnails.</p>
        </div>
      )}
    </div>
  )
}

/* ---------------- Trending: Social Media Viral Hook Analyzer ---------------- */
function SocialHookAnalyzerTool({ onCopy, copied }: { onCopy: (t: string) => void; copied: boolean }) {
  const [hook, setHook] = useState(
    'How I scaled my side project to $15,000/month with zero paid advertising (3 simple rules)'
  )

  const analysis = useMemo(() => {
    const clean = hook.trim()
    const words = clean ? clean.split(/\s+/).filter(Boolean) : []
    const wordCount = words.length
    const charCount = clean.length

    // 1. Curiosity triggers
    const curiosityKeywords = [
      'how to', 'how i', 'secret', 'secrets', 'why you', 'stop', 'mistake', 'mistakes',
      'truth', 'revealed', 'don\'t', 'never', 'hidden', 'nobody', 'without', 'blueprint',
      'framework', 'rules', 'vs', 'guide', 'lesson', 'lessons', 'reason', 'reasons'
    ]
    const matchedCuriosity = curiosityKeywords.filter(k => clean.toLowerCase().includes(k))

    // 2. Emotional power words
    const powerWords = [
      'insane', 'proven', 'effortless', 'masterclass', 'ultimate', 'roadmap',
      'massive', 'warning', 'critical', 'shocking', 'fast', 'simple', 'easy',
      'genius', 'flawless', 'unlimited', 'game-changing', 'bulletproof'
    ]
    const matchedPower = powerWords.filter(p => clean.toLowerCase().includes(p))

    // 3. Numbers / Metrics detection
    const hasNumbers = /\d+|[$€£¥]\d+|\d+%/i.test(clean)
    const hasQuestion = clean.includes('?')
    const hasParentheses = /\([^)]+\)|\[[^\]]+\]/.test(clean)

    // Calculate composite Viral Score (0 - 100)
    let score = 30
    if (matchedCuriosity.length > 0) score += Math.min(25, matchedCuriosity.length * 12)
    if (matchedPower.length > 0) score += Math.min(20, matchedPower.length * 10)
    if (hasNumbers) score += 15 // numbers increase CTR by 36%
    if (hasQuestion || hasParentheses) score += 10
    // Word count sweet spot: 6 to 14 words
    if (wordCount >= 6 && wordCount <= 14) score += 15
    else if (wordCount >= 4 && wordCount <= 18) score += 8
    else score -= 10

    score = Math.max(10, Math.min(99, score))

    // Suggestions list
    const suggestions: string[] = []
    if (!hasNumbers) {
      suggestions.push('Add a specific metric, timeframe, or number (e.g. "$12,400", "in 30 days", "5 steps"). Specific numbers boost click-through rates by up to 36%.')
    }
    if (matchedCuriosity.length === 0) {
      suggestions.push('Add a curiosity gap hook like "How I", "The secret reason", or "Why most people fail".')
    }
    if (matchedPower.length === 0) {
      suggestions.push('Include an emotional power word (e.g. "Proven", "Simple", "Mistake", "Roadmap") to heighten urgency.')
    }
    if (charCount > 70) {
      suggestions.push('Consider front-loading your hook: on mobile screens, titles truncate past 50–60 characters.')
    }
    if (suggestions.length === 0) {
      suggestions.push('Outstanding hook structure! Strong balance of specificity, intrigue, and readability.')
    }

    return {
      wordCount,
      charCount,
      score,
      matchedCuriosity,
      matchedPower,
      hasNumbers,
      hasQuestion,
      hasParentheses,
      suggestions
    }
  }, [hook])

  const setSample = (sample: string) => {
    setHook(sample)
  }

  return (
    <div className="bg-[#0a0a0a] border border-[#222222] rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#1f1f1f]">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">Social Media Hook &amp; Viral Headline Analyzer</h2>
          </div>
          <p className="text-xs text-[#888888] mt-0.5">
            Evaluate titles and openers against proven viral copywriting formulas for X, YouTube, and LinkedIn.
          </p>
        </div>
      </div>

      {/* Preset Inspirations */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <span className="text-[#666666] font-mono">Sample Viral Hooks:</span>
        <button
          type="button"
          onClick={() => setSample('Stop making this $10,000 mistake when launching your first software product')}
          className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] border border-[#222222] text-[#aaaaaa] hover:text-white transition-colors"
        >
          Mistake / Caution
        </button>
        <button
          type="button"
          onClick={() => setSample('The exact 4-step framework I used to write 100,000 lines of code without burnout')}
          className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] border border-[#222222] text-[#aaaaaa] hover:text-white transition-colors"
        >
          Framework / Result
        </button>
        <button
          type="button"
          onClick={() => setSample('Why 95% of engineers fail systems design interviews (and how to ace yours)')}
          className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] border border-[#222222] text-[#aaaaaa] hover:text-white transition-colors"
        >
          Curiosity / Contrast
        </button>
      </div>

      {/* Input Hook Textarea */}
      <div className="space-y-2">
        <textarea
          rows={3}
          value={hook}
          onChange={e => setHook(e.target.value)}
          placeholder="Type or paste your hook, tweet opener, or YouTube video title..."
          className="w-full bg-[#0d0d0d] border border-[#222222] focus:border-[#a7f432] rounded-xl p-4 text-sm font-sans text-white placeholder:text-[#555555] outline-none"
        />
        <div className="flex justify-between items-center text-xs font-mono text-[#888888]">
          <span>{analysis.wordCount} words | {analysis.charCount} characters</span>
          <button
            type="button"
            onClick={() => onCopy(hook)}
            className="text-[#a7f432] hover:underline flex items-center gap-1"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Hook</span>
          </button>
        </div>
      </div>

      {/* Viral Score Badge & Primary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#121212] border border-[#222222] text-center">
          <span className="text-[11px] font-mono text-[#888888] block mb-1">Viral CTR Score</span>
          <span className={`text-4xl font-extrabold font-mono ${
            analysis.score >= 80 ? 'text-[#a7f432]' : analysis.score >= 60 ? 'text-amber-400' : 'text-red-400'
          }`}>
            {analysis.score} / 100
          </span>
          <span className="text-[10px] text-[#666666] block mt-1 font-mono">
            {analysis.score >= 80 ? 'High Viral Potential' : analysis.score >= 60 ? 'Solid Engagement' : 'Needs Hook Power'}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-[11px] font-mono text-[#888888] block mb-1">Curiosity Triggers</span>
          <span className="text-xl font-bold font-mono text-white">
            {analysis.matchedCuriosity.length > 0 ? analysis.matchedCuriosity.join(', ') : 'None detected'}
          </span>
          <span className="text-[10px] text-[#666666] block mt-1 font-mono">
            Cues that spark immediate interest
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-[11px] font-mono text-[#888888] block mb-1">Power Words</span>
          <span className="text-xl font-bold font-mono text-white">
            {analysis.matchedPower.length > 0 ? analysis.matchedPower.join(', ') : 'None detected'}
          </span>
          <span className="text-[10px] text-[#666666] block mt-1 font-mono">
            High-converting psychological triggers
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#121212] border border-[#222222]">
          <span className="text-[11px] font-mono text-[#888888] block mb-1">Quantified Specifics</span>
          <span className={`text-xl font-bold font-mono ${analysis.hasNumbers ? 'text-[#a7f432]' : 'text-[#666666]'}`}>
            {analysis.hasNumbers ? 'Yes (Numbers Included)' : 'Missing numbers'}
          </span>
          <span className="text-[10px] text-[#666666] block mt-1 font-mono">
            Data increases trust &amp; clicks
          </span>
        </div>
      </div>

      {/* Platform Mobile Truncation Safeguards */}
      <div className="space-y-3 pt-2 border-t border-[#1f1f1f]">
        <span className="text-xs font-mono font-semibold text-white block">
          Platform Viewport Preview &amp; Truncation Checks:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-[#121212] border border-[#222222] rounded-xl space-y-1">
            <div className="flex justify-between items-center font-mono">
              <span className="text-red-400 font-semibold">YouTube Title</span>
              <span className={analysis.charCount <= 60 ? 'text-[#a7f432]' : 'text-amber-400'}>
                {analysis.charCount} / 60
              </span>
            </div>
            <p className="text-[11px] text-[#888888]">
              {analysis.charCount <= 60 ? 'Fully visible on mobile app grids.' : 'Will truncate on mobile video cards.'}
            </p>
          </div>

          <div className="p-3 bg-[#121212] border border-[#222222] rounded-xl space-y-1">
            <div className="flex justify-between items-center font-mono">
              <span className="text-sky-400 font-semibold">X / Twitter Hook</span>
              <span className={analysis.charCount <= 120 ? 'text-[#a7f432]' : 'text-zinc-300'}>
                {analysis.charCount} / 280
              </span>
            </div>
            <p className="text-[11px] text-[#888888]">
              {analysis.charCount <= 100 ? 'Punchy 1-line hook fits in timeline feed.' : 'Good length for thread opener.'}
            </p>
          </div>

          <div className="p-3 bg-[#121212] border border-[#222222] rounded-xl space-y-1">
            <div className="flex justify-between items-center font-mono">
              <span className="text-blue-500 font-semibold">LinkedIn Opener</span>
              <span className={analysis.charCount <= 140 ? 'text-[#a7f432]' : 'text-amber-400'}>
                {analysis.charCount} / 140
              </span>
            </div>
            <p className="text-[11px] text-[#888888]">
              {analysis.charCount <= 140 ? 'Visible before "...see more" cutoff.' : 'Truncates before the "...see more" fold.'}
            </p>
          </div>
        </div>
      </div>

      {/* Improvement Suggestions */}
      <div className="p-4 rounded-xl bg-[#141712] border border-[#233519] space-y-2">
        <span className="text-xs font-mono font-semibold text-[#a7f432] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Actionable Hook Recommendations:</span>
        </span>
        <ul className="space-y-1 text-xs text-zinc-300">
          {analysis.suggestions.map((s, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <ArrowRight className="w-3.5 h-3.5 text-[#a7f432] shrink-0 mt-0.5" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

