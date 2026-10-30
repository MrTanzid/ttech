'use client'

import React, { useRef, useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { ArrowRight, Wrench, Shield, Search, Sparkles, Layers, BookOpen } from 'lucide-react'

// --- Mathematical Helper: Inset Simple 2D CCW Polygon ---
function insetPolygon(points: Array<{ x: number; y: number }>, d: number): Array<{ x: number; y: number }> {
  const len = points.length
  if (len < 3) return points

  const lines: Array<{ p: { x: number; y: number }; dir: { x: number; y: number } }> = []
  for (let i = 0; i < len; i++) {
    const p1 = points[i]
    const p2 = points[(i + 1) % len]
    const dx = p2.x - p1.x
    const dy = p2.y - p1.y
    const L = Math.hypot(dx, dy) || 1
    const nx = -dy / L
    const ny = dx / L

    lines.push({
      p: { x: p1.x + nx * d, y: p1.y + ny * d },
      dir: { x: dx / L, y: dy / L }
    })
  }

  const insetPoints: Array<{ x: number; y: number }> = []
  for (let i = 0; i < len; i++) {
    const l1 = lines[(i - 1 + len) % len]
    const l2 = lines[i]

    const denom = l1.dir.x * l2.dir.y - l1.dir.y * l2.dir.x
    if (Math.abs(denom) < 1e-6) {
      insetPoints.push({ x: l2.p.x, y: l2.p.y })
    } else {
      const dx = l2.p.x - l1.p.x
      const dy = l2.p.y - l1.p.y
      const t1 = (dx * l2.dir.y - dy * l2.dir.x) / denom
      insetPoints.push({
        x: l1.p.x + t1 * l1.dir.x,
        y: l1.p.y + t1 * l1.dir.y
      })
    }
  }

  return insetPoints
}

// --- Mathematical Helper: Create Rounded Polygon Shape ---
function createRoundedPolygonShape(points: Array<{ x: number; y: number }>, radius: number): THREE.Shape {
  const shape = new THREE.Shape()
  const len = points.length
  if (len < 3) return shape

  for (let i = 0; i < len; i++) {
    const prev = points[(i - 1 + len) % len]
    const curr = points[i]
    const next = points[(i + 1) % len]

    const v1 = { x: prev.x - curr.x, y: prev.y - curr.y }
    const v2 = { x: next.x - curr.x, y: next.y - curr.y }

    const len1 = Math.hypot(v1.x, v1.y) || 1
    const len2 = Math.hypot(v2.x, v2.y) || 1

    const u1 = { x: v1.x / len1, y: v1.y / len1 }
    const u2 = { x: v2.x / len2, y: v2.y / len2 }

    const maxR = Math.min(len1, len2) * 0.38
    const r = Math.min(radius, maxR)

    const pStart = { x: curr.x + u1.x * r, y: curr.y + u1.y * r }
    const pEnd = { x: curr.x + u2.x * r, y: curr.y + u2.y * r }

    if (i === 0) {
      shape.moveTo(pStart.x, pStart.y)
    } else {
      shape.lineTo(pStart.x, pStart.y)
    }
    shape.quadraticCurveTo(curr.x, curr.y, pEnd.x, pEnd.y)
  }

  shape.closePath()
  return shape
}

interface ShardPhysics {
  meshGroup: THREE.Group
  glassMesh: THREE.Mesh
  printedMesh: THREE.Mesh
  initialPos: THREE.Vector3
  initialRot: THREE.Euler
  currentPos: THREE.Vector3
  currentRot: THREE.Euler
  velocity: THREE.Vector3
  angularVelocity: THREE.Vector3
  targetLiftZ: number
  targetTipX: number
  targetTipY: number
  springPosZ: number
  springVelZ: number
  springTipX: number
  springVelTipX: number
  springTipY: number
  springVelTipY: number
  shatterDelay: number
  shatterVelocity: THREE.Vector3
  shatterTorque: THREE.Vector3
}

export default function GlassHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Interactive UI State
  const [isShattered, setIsShattered] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [webglSupported, setWebglSupported] = useState(true)
  const [hoveredButton, setHoveredButton] = useState<string | null>(null)
  const [matrix3dTransform, setMatrix3dTransform] = useState<string>('')

  // Trigger Shatter
  const shatterPage = useCallback(() => {
    setIsShattered(true)
  }, [])

  // Trigger Reassemble
  const reassemblePage = useCallback(() => {
    setIsShattered(false)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    // Verify WebGL availability
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      })
    } catch {
      setWebglSupported(false)
      return
    }

    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x050507)

    // Perspective Camera: 30° FOV so 1 unit = 1 CSS px at z = 0
    const camera = new THREE.PerspectiveCamera(30, 1, 10, 10000)

    // PMREM Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture
    scene.environmentIntensity = 0.42

    // Directional Lighting
    const keyLight = new THREE.DirectionalLight(0xddeeff, 2.2)
    keyLight.position.set(-600, 800, 700)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xa7f432, 0.45) // Subtle lime rim fill
    fillLight.position.set(600, -400, 400)
    scene.add(fillLight)

    const ambientLight = new THREE.AmbientLight(0x18181f, 1.2)
    scene.add(ambientLight)

    // Master Tilt Group
    const masterGroup = new THREE.Group()
    scene.add(masterGroup)

    // Cursor tracking
    const pointer = {
      x: 0, // normalized [-1, 1]
      y: 0,
      worldX: 0,
      worldY: 0,
      inside: false,
      fade: 0
    }

    const mouseVector = new THREE.Vector2(-999, -999)
    const raycaster = new THREE.Raycaster()

    // Dimensions & Scale
    let W = container.clientWidth || window.innerWidth
    let H = container.clientHeight || window.innerHeight

    let S = 1.0
    let blockWidth = 0
    let blockHeight = 0
    let navHeight = 0
    let panelHeight = 0
    let panelWidth = 0

    // Shard tracking
    let shards: ShardPhysics[] = []
    let navShard: ShardPhysics | null = null
    let backSliverGroup: THREE.Group | null = null
    let backSliverMesh: THREE.Mesh | null = null

    // Raycast target meshes
    let pickableMeshes: THREE.Mesh[] = []

    // Global Slab Rotation Lerp
    let slabRotX = 0.014 // resting 0.8°
    let slabRotY = -0.021 // resting -1.2°
    let targetSlabRotX = slabRotX
    let targetSlabRotY = slabRotY

    // Cut Pattern Drift Points
    const driftSeeds = Array.from({ length: 8 }, () => ({
      freqX: 0.15 + Math.random() * 0.25,
      phaseX: Math.random() * Math.PI * 2,
      freqY: 0.12 + Math.random() * 0.2,
      phaseY: Math.random() * Math.PI * 2
    }))

    // 2D Offscreen Canvas for Panel Printing
    const panelCanvas = document.createElement('canvas')
    const panelCtx = panelCanvas.getContext('2d')
    const panelTexture = new THREE.CanvasTexture(panelCanvas)
    panelTexture.colorSpace = THREE.SRGBColorSpace
    panelTexture.generateMipmaps = true
    panelTexture.minFilter = THREE.LinearMipmapLinearFilter

    // 2D Offscreen Canvas for Nav Slab
    const navCanvas = document.createElement('canvas')
    const navCtx = navCanvas.getContext('2d')
    const navTexture = new THREE.CanvasTexture(navCanvas)
    navTexture.colorSpace = THREE.SRGBColorSpace

    // Custom Glass Shader with Cursor Emission Glow
    const createGlassMaterial = (scale: number) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x17171b,
        roughness: 0.36,
        clearcoat: 0.72,
        clearcoatRoughness: 0.12,
        specularIntensity: 0.75,
        iridescence: 0.55,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [250, 650],
        envMapIntensity: 1.0,
        side: THREE.FrontSide
      })

      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uPointerWorld = { value: new THREE.Vector3(0, 0, 0) }
        shader.uniforms.uPointerFade = { value: 0.0 }
        shader.uniforms.uScale = { value: scale }

        shader.vertexShader = shader.vertexShader.replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
           vWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;`
        )
        shader.vertexShader = `varying vec3 vWorldPosition;\n` + shader.vertexShader
        shader.fragmentShader = `varying vec3 vWorldPosition;\nuniform vec3 uPointerWorld;\nuniform float uPointerFade;\nuniform float uScale;\n` + shader.fragmentShader

        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <dithering_fragment>',
          `#include <dithering_fragment>
           float dP = distance(vWorldPosition.xy, uPointerWorld.xy);
           vec3 glowCol = vec3(0.65, 0.95, 0.20);
           float glowFactor = 0.18 * exp(-1.6 * pow(dP / max(1.0, 300.0 * uScale), 2.0)) * uPointerFade;
           gl_FragColor.rgb += glowCol * glowFactor;`
        )
        ;(mat as any).customShader = shader
      }

      return mat
    }

    // Render 2D Content onto Panel Canvas
    const drawPanelTexture = () => {
      if (!panelCtx) return
      const dpr = 2.0
      const cw = Math.round(panelWidth * dpr)
      const ch = Math.round(panelHeight * dpr)
      if (panelCanvas.width !== cw || panelCanvas.height !== ch) {
        panelCanvas.width = cw
        panelCanvas.height = ch
      }

      panelCtx.clearRect(0, 0, cw, ch)
      panelCtx.save()
      panelCtx.scale(dpr, dpr)

      // Eyebrow Tag
      panelCtx.font = `600 ${Math.max(10, 11 * S)}px monospace`
      panelCtx.fillStyle = '#a7f432'
      panelCtx.letterSpacing = '0.22em'
      panelCtx.fillText('REAL-TIME CLIENT-SIDE COMPUTE', 44 * S, 68 * S)

      // Main Headline: "Designed in glass." / "Calculators in glass."
      const headlineSize = Math.max(28, Math.min(panelWidth * 0.078, panelHeight * 0.18))
      panelCtx.font = `600 ${headlineSize}px Inter, -apple-system, sans-serif`
      panelCtx.letterSpacing = '-0.045em'

      // Vertical Gradient for Headline
      const grad = panelCtx.createLinearGradient(0, 95 * S, 0, 95 * S + headlineSize * 2)
      grad.addColorStop(0, '#ffffff')
      grad.addColorStop(0.65, '#dcdce0')
      grad.addColorStop(1, '#9e9ea6')
      panelCtx.fillStyle = grad

      panelCtx.fillText('Calculators,', 44 * S, 95 * S + headlineSize * 0.85)
      panelCtx.fillText('in glass.', 44 * S, 95 * S + headlineSize * 1.95)

      // Two-Line Subtitle
      const subSize = Math.max(12, 14.5 * S)
      panelCtx.font = `400 ${subSize}px Inter, -apple-system, sans-serif`
      panelCtx.letterSpacing = '-0.01em'
      panelCtx.fillStyle = 'rgba(255, 255, 255, 0.62)'
      const subY = 95 * S + headlineSize * 2 + 38 * S
      panelCtx.fillText('Author high-speed mathematical, document, and security tools directly in browser memory.', 44 * S, subY)
      panelCtx.fillText('Zero server telemetry, zero uploads, instant local execution.', 44 * S, subY + subSize * 1.55)

      // Primary Pill Button: "Explore 426 Tools"
      const btnY = subY + subSize * 1.55 + 36 * S
      const btnW = 168 * S
      const btnH = 42 * S
      const btnR = 8 * S

      panelCtx.save()
      panelCtx.beginPath()
      panelCtx.roundRect(44 * S, btnY, btnW, btnH, btnR)
      panelCtx.fillStyle = '#0f1f16'
      panelCtx.fill()
      panelCtx.lineWidth = 1.5
      panelCtx.strokeStyle = '#a7f432'
      panelCtx.stroke()

      panelCtx.font = `600 ${Math.max(11, 13 * S)}px Inter, sans-serif`
      panelCtx.letterSpacing = '-0.01em'
      panelCtx.fillStyle = '#a7f432'
      panelCtx.fillText('Explore 426 Tools', 58 * S, btnY + 26 * S)
      panelCtx.restore()

      // Secondary Link: "System architecture →"
      panelCtx.font = `500 ${Math.max(11, 13 * S)}px Inter, sans-serif`
      panelCtx.fillStyle = 'rgba(255, 255, 255, 0.85)'
      panelCtx.fillText('System architecture →', 44 * S + btnW + 28 * S, btnY + 26 * S)

      // Bottom Metadata
      const bottomY = panelHeight - 34 * S
      panelCtx.font = `400 ${Math.max(9, 10.5 * S)}px monospace`
      panelCtx.fillStyle = 'rgba(255, 255, 255, 0.36)'
      panelCtx.fillText('© TTech Studio • ISO/IEC 29500 Client Sandbox', 44 * S, bottomY)
      const rightText = '0-Byte Server Transit • Encrypted V8 Memory'
      const rtW = panelCtx.measureText(rightText).width
      panelCtx.fillText(rightText, panelWidth - 44 * S - rtW, bottomY)

      panelCtx.restore()
      panelTexture.needsUpdate = true
    }

    // Render 2D Content onto Nav Slab
    const drawNavTexture = () => {
      if (!navCtx) return
      const dpr = 2.0
      const nw = Math.round(panelWidth * dpr)
      const nh = Math.round(navHeight * dpr)
      if (navCanvas.width !== nw || navCanvas.height !== nh) {
        navCanvas.width = nw
        navCanvas.height = nh
      }

      navCtx.clearRect(0, 0, nw, nh)
      navCtx.save()
      navCtx.scale(dpr, dpr)

      // Brand Logo on Left
      navCtx.save()
      navCtx.beginPath()
      navCtx.roundRect(32 * S, (navHeight - 24 * S) / 2, 24 * S, 24 * S, 5 * S)
      navCtx.fillStyle = '#111815'
      navCtx.fill()
      navCtx.lineWidth = 1
      navCtx.strokeStyle = '#a7f432'
      navCtx.stroke()
      navCtx.font = `700 ${13 * S}px monospace`
      navCtx.fillStyle = '#a7f432'
      navCtx.fillText('T', 40 * S, (navHeight - 24 * S) / 2 + 16 * S)
      navCtx.restore()

      navCtx.font = `700 ${15 * S}px Inter, sans-serif`
      navCtx.letterSpacing = '-0.02em'
      navCtx.fillStyle = '#ffffff'
      navCtx.fillText('TTech', 66 * S, navHeight / 2 + 5 * S)

      // Center Navigation Links
      navCtx.font = `500 ${12.5 * S}px Inter, sans-serif`
      navCtx.fillStyle = 'rgba(255, 255, 255, 0.65)'
      const centerStr = 'Tools   •   Categories   •   Privacy   •   Blog'
      const cW = navCtx.measureText(centerStr).width
      navCtx.fillText(centerStr, (panelWidth - cW) / 2, navHeight / 2 + 4.5 * S)

      // Right Search Pill
      const searchPillW = 140 * S
      const searchPillH = 28 * S
      const sX = panelWidth - 32 * S - searchPillW
      const sY = (navHeight - searchPillH) / 2

      navCtx.save()
      navCtx.beginPath()
      navCtx.roundRect(sX, sY, searchPillW, searchPillH, 6 * S)
      navCtx.fillStyle = 'rgba(255, 255, 255, 0.05)'
      navCtx.fill()
      navCtx.lineWidth = 1
      navCtx.strokeStyle = 'rgba(255, 255, 255, 0.12)'
      navCtx.stroke()
      navCtx.font = `500 ${10.5 * S}px monospace`
      navCtx.fillStyle = 'rgba(255, 255, 255, 0.55)'
      navCtx.fillText('Search [Ctrl+K]', sX + 16 * S, sY + 18 * S)
      navCtx.restore()

      navCtx.restore()
      navTexture.needsUpdate = true
    }

    // Build the Entire 3D Glass Assembly
    const buildScene = () => {
      // Clear previous meshes
      shards.forEach(s => masterGroup.remove(s.meshGroup))
      if (navShard) masterGroup.remove(navShard.meshGroup)
      if (backSliverGroup) scene.remove(backSliverGroup)

      shards = []
      pickableMeshes = []

      W = container.clientWidth || window.innerWidth
      H = container.clientHeight || window.innerHeight

      const marginSide = W < 640 ? 16 : W * 0.055
      const marginTop = W < 640 ? 16 : H * 0.085

      blockWidth = Math.max(300, W - marginSide * 2)
      blockHeight = Math.max(480, H - marginTop * 2)

      S = Math.max(0.45, Math.min(1.2, blockWidth / 1730))
      navHeight = blockHeight * 0.108
      const gapY = 14
      panelHeight = blockHeight - navHeight - gapY
      panelWidth = blockWidth

      // Update camera
      const fovRad = (camera.fov * Math.PI) / 180
      const cameraZ = (H / 2) / Math.tan(fovRad / 2)
      camera.aspect = W / H
      camera.position.set(0, 0, cameraZ)
      camera.updateProjectionMatrix()
      renderer.setSize(W, H)

      // Draw 2D Textures
      drawPanelTexture()
      drawNavTexture()

      // Extrusion configurations
      const extrudeDepth = 13 * S
      const bevelSize = 2.6 * S
      const cornerRadius = 20 * S
      const halfGap = 7 * S

      // ----------------------------------------------------
      // 1. Build Nav Slab
      // ----------------------------------------------------
      const navPoints = [
        { x: -panelWidth / 2, y: -navHeight / 2 },
        { x: panelWidth / 2, y: -navHeight / 2 },
        { x: panelWidth / 2, y: navHeight / 2 },
        { x: -panelWidth / 2, y: navHeight / 2 }
      ]
      const insetNav = insetPolygon(navPoints, halfGap)
      const navShape = createRoundedPolygonShape(insetNav, cornerRadius)

      const navGeom = new THREE.ExtrudeGeometry(navShape, {
        depth: extrudeDepth,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize,
        bevelThickness: bevelSize
      })

      const navMat = createGlassMaterial(S)
      const navMesh = new THREE.Mesh(navGeom, navMat)
      navMesh.castShadow = true
      navMesh.receiveShadow = true

      // Printed Nav Canvas Layer
      const navPrintGeom = new THREE.ShapeGeometry(navShape)
      const navPos = navPrintGeom.attributes.position
      const navUVs = new Float32Array(navPos.count * 2)
      for (let i = 0; i < navPos.count; i++) {
        const vx = navPos.getX(i)
        const vy = navPos.getY(i)
        navUVs[i * 2] = (vx + panelWidth / 2) / panelWidth
        navUVs[i * 2 + 1] = (vy + navHeight / 2) / navHeight
      }
      navPrintGeom.setAttribute('uv', new THREE.BufferAttribute(navUVs, 2))

      const navPrintMat = new THREE.MeshBasicMaterial({
        map: navTexture,
        transparent: true,
        opacity: 0.98,
        depthWrite: false
      })
      const navPrintMesh = new THREE.Mesh(navPrintGeom, navPrintMat)
      navPrintMesh.position.z = extrudeDepth + bevelSize + 0.3 * S

      const navGroup = new THREE.Group()
      navGroup.position.set(0, panelHeight / 2 + gapY / 2 + navHeight / 2, 0)
      navGroup.add(navMesh)
      navGroup.add(navPrintMesh)
      masterGroup.add(navGroup)

      pickableMeshes.push(navMesh)

      navShard = {
        meshGroup: navGroup,
        glassMesh: navMesh,
        printedMesh: navPrintMesh,
        initialPos: navGroup.position.clone(),
        initialRot: new THREE.Euler(0, 0, 0),
        currentPos: navGroup.position.clone(),
        currentRot: new THREE.Euler(0, 0, 0),
        velocity: new THREE.Vector3(),
        angularVelocity: new THREE.Vector3(),
        targetLiftZ: 0,
        targetTipX: 0,
        targetTipY: 0,
        springPosZ: 0,
        springVelZ: 0,
        springTipX: 0,
        springVelTipX: 0,
        springTipY: 0,
        springVelTipY: 0,
        shatterDelay: 0,
        shatterVelocity: new THREE.Vector3(0, 750 * S, 520 * S),
        shatterTorque: new THREE.Vector3(-2.4, 0.6, 0.4)
      }

      // ----------------------------------------------------
      // 2. Build 5 Shard Cells (A, B, C, D, E)
      // ----------------------------------------------------
      const toCoord = (u: number, v: number) => ({
        x: (u - 0.5) * panelWidth,
        y: (0.5 - v) * panelHeight
      })

      // Normalized reference points
      const TL = toCoord(0.0, 0.0)
      const TR = toCoord(1.0, 0.0)
      const BL = toCoord(0.0, 1.0)
      const BR = toCoord(1.0, 1.0)

      const tAB = toCoord(0.22, 0.0)
      const tBC = toCoord(0.515, 0.0)
      const tCE = toCoord(0.84, 0.0)
      const bAD = toCoord(0.34, 1.0)
      const bDE = toCoord(0.865, 1.0)

      const J0 = toCoord(0.385, 0.72)
      const J1 = toCoord(0.48, 0.62)
      const J2 = toCoord(0.716, 0.49)

      // Cell definitions (Counter-Clockwise winding)
      const cellPolygons = [
        // Cell A: Hero Quadrant [BL, bAD, J0, tAB, TL]
        [BL, bAD, J0, tAB, TL],
        // Cell B: Top Middle [J0, J1, tBC, tAB]
        [J0, J1, tBC, tAB],
        // Cell C: Top Right [J1, J2, tCE, tBC]
        [J1, J2, tCE, tBC],
        // Cell D: Bottom Center [bAD, bDE, J2, J1, J0]
        [bAD, bDE, J2, J1, J0],
        // Cell E: Far Right [J2, bDE, BR, TR, tCE]
        [J2, bDE, BR, TR, tCE]
      ]

      cellPolygons.forEach((poly, idx) => {
        const inset = insetPolygon(poly, halfGap)
        const shape = createRoundedPolygonShape(inset, cornerRadius)

        const geom = new THREE.ExtrudeGeometry(shape, {
          depth: extrudeDepth,
          bevelEnabled: true,
          bevelSegments: 3,
          bevelSize,
          bevelThickness: bevelSize
        })

        const mat = createGlassMaterial(S)
        const mesh = new THREE.Mesh(geom, mat)
        mesh.castShadow = true
        mesh.receiveShadow = true

        // Printed text slice
        const printGeom = new THREE.ShapeGeometry(shape)
        const pos = printGeom.attributes.position
        const uvs = new Float32Array(pos.count * 2)
        for (let i = 0; i < pos.count; i++) {
          const vx = pos.getX(i)
          const vy = pos.getY(i)
          uvs[i * 2] = (vx + panelWidth / 2) / panelWidth
          uvs[i * 2 + 1] = (vy + panelHeight / 2) / panelHeight
        }
        printGeom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))

        const printMat = new THREE.MeshBasicMaterial({
          map: panelTexture,
          transparent: true,
          opacity: 0.98,
          depthWrite: false
        })
        const printMesh = new THREE.Mesh(printGeom, printMat)
        printMesh.position.z = extrudeDepth + bevelSize + 0.3 * S

        // Compute centroid for outward shatter direction
        let cx = 0
        let cy = 0
        poly.forEach(p => {
          cx += p.x
          cy += p.y
        })
        cx /= poly.length
        cy /= poly.length

        const shardGroup = new THREE.Group()
        shardGroup.position.set(0, -navHeight / 2 - gapY / 2, 0)
        shardGroup.add(mesh)
        shardGroup.add(printMesh)
        masterGroup.add(shardGroup)

        pickableMeshes.push(mesh)

        const dirX = cx / (panelWidth / 2)
        const dirY = cy / (panelHeight / 2)

        shards.push({
          meshGroup: shardGroup,
          glassMesh: mesh,
          printedMesh: printMesh,
          initialPos: shardGroup.position.clone(),
          initialRot: new THREE.Euler(0, 0, 0),
          currentPos: shardGroup.position.clone(),
          currentRot: new THREE.Euler(0, 0, 0),
          velocity: new THREE.Vector3(),
          angularVelocity: new THREE.Vector3(),
          targetLiftZ: 0,
          targetTipX: 0,
          targetTipY: 0,
          springPosZ: 0,
          springVelZ: 0,
          springTipX: 0,
          springVelTipX: 0,
          springTipY: 0,
          springVelTipY: 0,
          shatterDelay: 0.03 * (idx + 1),
          shatterVelocity: new THREE.Vector3(
            dirX * (650 + Math.random() * 250) * S,
            dirY * (550 + Math.random() * 200) * S - 320 * S,
            (480 + Math.random() * 320) * S
          ),
          shatterTorque: new THREE.Vector3(
            (Math.random() - 0.5) * 4.2,
            (Math.random() - 0.5) * 4.2,
            (Math.random() - 0.5) * 3.0
          )
        })
      })

      // ----------------------------------------------------
      // 3. Build "← Back" Floating Smoked-Glass Sliver
      // ----------------------------------------------------
      const k = W / 1918
      const sliverW = Math.max(120, 160 * k)
      const sliverH = Math.max(38, 48 * k)
      const sliverPoints = [
        { x: -sliverW / 2, y: -sliverH / 2 },
        { x: sliverW / 2, y: -sliverH / 2 + 6 * k },
        { x: sliverW / 2 + 12 * k, y: sliverH / 2 },
        { x: -sliverW / 2, y: sliverH / 2 - 4 * k }
      ]
      const sliverShape = createRoundedPolygonShape(sliverPoints, 10 * k)
      const sliverGeom = new THREE.ExtrudeGeometry(sliverShape, {
        depth: 11 * k,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 2 * k,
        bevelThickness: 2 * k
      })

      const sliverMat = new THREE.MeshPhysicalMaterial({
        color: 0x17171b,
        roughness: 0.36,
        clearcoat: 0.7,
        clearcoatRoughness: 0.12,
        specularIntensity: 0.7,
        iridescence: 0.35,
        envMapIntensity: 1.2
      })

      backSliverMesh = new THREE.Mesh(sliverGeom, sliverMat)
      backSliverGroup = new THREE.Group()
      // Positioned at top-left (.219 W, .238 H)
      backSliverGroup.position.set(-W * 0.28, H * 0.22, 100)
      backSliverGroup.rotation.set(0.08, -0.16, 0)
      backSliverGroup.scale.set(0.001, 0.001, 0.001) // Initially invisible
      backSliverGroup.add(backSliverMesh)
      scene.add(backSliverGroup)

      setIsLoaded(true)
    }

    buildScene()

    // Window Resize Handler
    const handleResize = () => {
      buildScene()
    }
    window.addEventListener('resize', handleResize)

    // Pointer Move Handler
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      pointer.inside = true
      let cx = 0
      let cy = 0
      if ('touches' in e && e.touches.length > 0) {
        cx = e.touches[0].clientX
        cy = e.touches[0].clientY
      } else if ('clientX' in e) {
        cx = e.clientX
        cy = e.clientY
      }

      pointer.x = (cx / W) * 2 - 1
      pointer.y = -(cy / H) * 2 + 1

      mouseVector.x = pointer.x
      mouseVector.y = pointer.y

      // Global Slab Target Tilt: rotateY = x*7° - 1.2°, rotateX = -y*5.5° + 0.8°
      targetSlabRotY = pointer.x * (7 * Math.PI / 180) - (1.2 * Math.PI / 180)
      targetSlabRotX = -pointer.y * (5.5 * Math.PI / 180) + (0.8 * Math.PI / 180)

      // Pointer World Position for Shader Glow
      pointer.worldX = pointer.x * (W / 2)
      pointer.worldY = pointer.y * (H / 2)
    }

    const handlePointerLeave = () => {
      pointer.inside = false
      targetSlabRotX = 0.014 // rest
      targetSlabRotY = -0.021 // rest
      mouseVector.set(-999, -999)
    }

    window.addEventListener('mousemove', handlePointerMove)
    window.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('touchmove', handlePointerMove)

    // Animation Loop
    let animId: number
    let lastTime = performance.now()
    let shatterTime = 0

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate)
      const dt = Math.min(0.06, (now - lastTime) / 1000)
      lastTime = now

      // Smooth slab rotation
      slabRotX += (targetSlabRotX - slabRotX) * Math.min(1, dt * 7.0)
      slabRotY += (targetSlabRotY - slabRotY) * Math.min(1, dt * 7.0)
      masterGroup.rotation.x = slabRotX
      masterGroup.rotation.y = slabRotY

      // Sync CSS Matrix3D Transform for Accessible DOM Layer
      const degX = (slabRotX * 180) / Math.PI
      const degY = (slabRotY * 180) / Math.PI
      setMatrix3dTransform(`perspective(1200px) rotateX(${degX.toFixed(2)}deg) rotateY(${degY.toFixed(2)}deg)`)

      // Smooth pointer fade for cursor glow
      pointer.fade += ((pointer.inside ? 1.0 : 0.0) - pointer.fade) * Math.min(1, dt * 8.0)

      // Update shader uniforms
      const allShards = [...shards, ...(navShard ? [navShard] : [])]
      allShards.forEach(s => {
        const cs = (s.glassMesh.material as any)?.customShader
        if (cs && cs.uniforms) {
          cs.uniforms.uPointerWorld.value.set(pointer.worldX, pointer.worldY, 0)
          cs.uniforms.uPointerFade.value = pointer.fade
          cs.uniforms.uScale.value = S
        }
      })

      // Raycast pick hovered shard
      let hoveredShardMesh: THREE.Mesh | null = null
      if (pointer.inside && !isShattered) {
        raycaster.setFromCamera(mouseVector, camera)
        const intersects = raycaster.intersectObjects(pickableMeshes, false)
        if (intersects.length > 0) {
          hoveredShardMesh = intersects[0].object as THREE.Mesh
        }
      }

      // Physics Springs & Shatter Progression
      if (isShattered) {
        shatterTime += dt
        const progress = Math.min(1.0, shatterTime / 0.72)

        // Ease-in cubic outward motion
        const t = progress * progress * progress

        allShards.forEach(s => {
          const delayT = Math.max(0, (progress - s.shatterDelay) / (1.0 - s.shatterDelay))
          if (delayT > 0) {
            const easeT = delayT * delayT * delayT
            s.meshGroup.position.x = s.initialPos.x + s.shatterVelocity.x * easeT
            s.meshGroup.position.y = s.initialPos.y + s.shatterVelocity.y * easeT - 600 * S * easeT * easeT
            s.meshGroup.position.z = s.initialPos.z + s.shatterVelocity.z * easeT

            s.meshGroup.rotation.x = s.shatterTorque.x * easeT
            s.meshGroup.rotation.y = s.shatterTorque.y * easeT
            s.meshGroup.rotation.z = s.shatterTorque.z * easeT
          }
        })

        // Grow "← Back" sliver
        if (backSliverGroup && shatterTime >= 0.28) {
          const sliverScale = Math.min(1.0, (shatterTime - 0.28) / 0.35)
          backSliverGroup.scale.set(sliverScale, sliverScale, sliverScale)

          // Idle wobble
          backSliverGroup.rotation.z = Math.sin(now * 0.002) * 0.04
          backSliverGroup.rotation.x = 0.08 + Math.cos(now * 0.0018) * 0.03
        }
      } else {
        shatterTime = 0

        // Reverse fly-in or resting spring state
        allShards.forEach(s => {
          const isHovered = s.glassMesh === hoveredShardMesh
          const targetLift = isHovered ? (s === navShard ? 32 * S : 50 * S) : 0

          // Calculate tip towards pointer
          let tipX = 0
          let tipY = 0
          if (isHovered) {
            tipX = -pointer.y * 0.18
            tipY = pointer.x * 0.18
          }

          // Spring simulation: k = 170, c = 19
          const kSpring = 170
          const cSpring = 19

          // Z Position Spring
          const az = -kSpring * (s.springPosZ - targetLift) - cSpring * s.springVelZ
          s.springVelZ += az * dt
          s.springPosZ += s.springVelZ * dt

          // Tip X Spring
          const atx = -kSpring * (s.springTipX - tipX) - cSpring * s.springVelTipX
          s.springVelTipX += atx * dt
          s.springTipX += s.springVelTipX * dt

          // Tip Y Spring
          const aty = -kSpring * (s.springTipY - tipY) - cSpring * s.springVelTipY
          s.springVelTipY += aty * dt
          s.springTipY += s.springVelTipY * dt

          // Smooth return to initial assembly
          s.meshGroup.position.x += (s.initialPos.x - s.meshGroup.position.x) * Math.min(1, dt * 8.0)
          s.meshGroup.position.y += (s.initialPos.y - s.meshGroup.position.y) * Math.min(1, dt * 8.0)
          s.meshGroup.position.z = s.initialPos.z + s.springPosZ

          s.meshGroup.rotation.x = s.springTipX
          s.meshGroup.rotation.y = s.springTipY
          s.meshGroup.rotation.z += (0 - s.meshGroup.rotation.z) * Math.min(1, dt * 8.0)

          // Material sheen on hover
          const mat = s.glassMesh.material as THREE.MeshPhysicalMaterial
          const targetIridescence = isHovered ? 1.0 : 0.55
          const targetEnv = isHovered ? 1.9 : 1.0
          mat.iridescence += (targetIridescence - mat.iridescence) * Math.min(1, dt * 10.0)
          mat.envMapIntensity += (targetEnv - mat.envMapIntensity) * Math.min(1, dt * 10.0)
        })

        // Shrink "← Back" sliver
        if (backSliverGroup) {
          backSliverGroup.scale.set(0.001, 0.001, 0.001)
        }
      }

      renderer.render(scene, camera)
    }

    animId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('touchmove', handlePointerMove)
      renderer.dispose()
      pmremGenerator.dispose()
    }
  }, [isShattered])

  return (
    <section className="relative w-full h-[100svh] min-h-[640px] max-h-[1050px] bg-[#050507] overflow-hidden select-none border-b border-[#222222]">
      {/* Three.js WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block cursor-crosshair z-0"
      />

      {/* Accessible Interactive DOM Layer Aligned with 3D Slab */}
      <div
        className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-[8.5vh_5.5vw] md:p-[8.5vh_5.5vw] transition-transform duration-75 ease-out"
        style={{
          transform: matrix3dTransform,
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Nav Slab Interactive Buttons */}
        <div className="w-full flex items-center justify-between h-[10.8%] pointer-events-auto px-4 sm:px-8">
          <Link
            href="/"
            aria-label="TTech Home"
            className="flex items-center gap-2.5 text-white font-bold tracking-tight text-sm hover:text-[#a7f432] transition-colors"
          >
            <span className="w-6 h-6 rounded-md bg-[#111815] border border-[#a7f432] text-[#a7f432] font-mono text-xs flex items-center justify-center font-bold">
              T
            </span>
            <span>TTech</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-white/60">
            <Link href="/tools" className="hover:text-white transition-colors">Tools</Link>
            <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
            <Link href="/security" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </nav>

          <Link
            href="/tools"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#a7f432]/40 text-xs font-mono text-white/70 hover:text-white transition-all shadow-sm"
          >
            <Search className="w-3.5 h-3.5 text-[#a7f432]" />
            <span className="hidden sm:inline">Search Tools</span>
            <span className="text-[10px] bg-white/10 px-1 rounded text-white/50">Ctrl+K</span>
          </Link>
        </div>

        {/* Shard Panel Interactive Content Layer */}
        {!isShattered && (
          <div className="flex-1 flex flex-col justify-between pt-10 sm:pt-14 px-4 sm:px-8 pb-4 pointer-events-auto">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#a7f432] bg-[#0e1811] border border-[#a7f432]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
                <span>100% IN-BROWSER • ZERO TELEMETRY</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
                Calculators, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#dcdce0] to-[#a7f432]">
                  in glass.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-white/60 max-w-xl leading-relaxed">
                426 fast, client-side digital utilities running in browser memory.
                Zero server uploads, zero accounts, pure local execution.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="#tools"
                  onMouseEnter={() => setHoveredButton('explore')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="px-6 py-2.5 rounded-lg bg-[#0e1811] hover:bg-[#16271c] border border-[#a7f432] text-[#a7f432] font-semibold text-xs flex items-center gap-2 shadow-[0_0_20px_rgba(167,244,50,0.15)] hover:shadow-[0_0_25px_rgba(167,244,50,0.3)] transition-all cursor-pointer active:scale-95"
                >
                  <Wrench className="w-4 h-4 text-[#a7f432]" />
                  <span>Explore 426 Tools</span>
                </a>

                <button
                  onClick={shatterPage}
                  onMouseEnter={() => setHoveredButton('paper')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="text-xs font-medium text-white/85 hover:text-white hover:underline flex items-center gap-1.5 cursor-pointer transition-colors py-2"
                >
                  <span>System architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#a7f432]" />
                </button>
              </div>
            </div>

            {/* Bottom Row Information */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-white/40 pt-6">
              <span>© TTech Studio • ISO/IEC 29500 Client Sandbox</span>
              <span className="hidden sm:inline">0-Byte Server Transit • Encrypted V8 Memory</span>
            </div>
          </div>
        )}
      </div>

      {/* Second View: Revealed on Shatter ("Local computation, in five principles") */}
      {isShattered && (
        <div className="absolute inset-0 z-20 bg-[#050507]/85 backdrop-blur-md flex items-center justify-center p-6 transition-opacity duration-400 ease-in-out">
          <div className="max-w-2xl w-full space-y-6 relative">
            {/* Back Button Floating Shard Pill */}
            <button
              onClick={reassemblePage}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#17171b]/90 hover:bg-[#17171b] border border-white/20 hover:border-[#a7f432] text-white/90 hover:text-[#a7f432] text-xs font-mono transition-all shadow-xl active:scale-95 cursor-pointer mb-2"
            >
              <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
              <span>Reassemble Slab</span>
            </button>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Local computation, in five principles.
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <strong className="text-white">Zero-Telemetry Sandbox — </strong>
                All array buffers, documents, and cryptography remain strictly in local browser memory without server transit.
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <strong className="text-white">OpenXML Stream Parsing — </strong>
                Native decompression of PKZip archives (PPTX, DOCX, XLSX) client-side avoids exposure to remote converter farms.
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <strong className="text-white">WebAssembly Acceleration — </strong>
                Compute-intensive operations execute at near-native binary speeds within client threads.
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <strong className="text-white">Cryptographic Integrity — </strong>
                End-to-end hashing, AES-GCM encryption, and local key generation without remote key vaults.
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <strong className="text-white">Instant IndexNow Dispatch — </strong>
                Real-time search engine synchronisation directly to Bing and Yandex without staging delays.
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#tools"
                onClick={reassemblePage}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#a7f432] hover:underline"
              >
                <span>Proceed to Tools Grid →</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Fallback for No-WebGL or Reduced Motion */}
      {!webglSupported && (
        <div className="absolute inset-0 z-30 bg-[#050507] flex flex-col justify-center items-center text-center p-6">
          <div className="max-w-xl space-y-4">
            <h1 className="text-4xl font-bold text-white tracking-tight">Calculators, in glass.</h1>
            <p className="text-sm text-white/60">426 client-side digital utilities running directly on your computer.</p>
            <div className="pt-4 flex justify-center gap-3">
              <a href="#tools" className="px-6 py-2.5 rounded-lg bg-[#a7f432] text-black font-semibold text-xs">
                Explore 426 Tools
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
