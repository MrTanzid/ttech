---
version: 1.0.0
name: TTech Tools
description: |
  A dark-canvas, keyboard-driven utility tools design system adapted from Raycast's OpenDesignMD spec.
  Engineered for instant speed, zero-upload client-side privacy, and high-density tool navigation.
  Monochrome slate surfaces (#07080a → #0e1014 → #14171d), hairline 1px borders, Inter typography
  with tabular numerals, keyboard command-palette launcher aesthetics, and crisp contrast.

colors:
  primary: "#ffffff"
  primary-pressed: "#e5e5e5"
  on-primary: "#000000"
  
  canvas: "#07080a"
  surface-1: "#0d0e12"
  surface-2: "#13151b"
  surface-3: "#1a1d24"
  
  hairline: "rgba(255, 255, 255, 0.08)"
  hairline-hover: "rgba(255, 255, 255, 0.16)"
  border: "#1f2229"
  
  text-primary: "#f4f4f6"
  text-secondary: "#a1a3a8"
  text-muted: "#6b6e75"
  
  accent-lime: "#a7f432"
  accent-lime-soft: "rgba(167, 244, 50, 0.12)"
  accent-blue: "#57c1ff"
  accent-blue-soft: "rgba(87, 193, 255, 0.12)"
  
  key-bg: "#16181f"
  key-border: "rgba(255, 255, 255, 0.12)"

typography:
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  fontMono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
  
  scale:
    hero: "text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.08]"
    section-title: "text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-snug"
    card-title: "text-sm sm:text-base font-semibold tracking-[-0.01em] text-text-primary"
    body-lg: "text-base sm:text-lg text-text-secondary leading-relaxed"
    body-sm: "text-xs sm:text-sm text-text-secondary leading-normal"
    code-badge: "font-mono text-[11px] font-medium tracking-wide uppercase"

rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"

spacing:
  scale: "4px base grid"
  gutter: "16px to 24px"
  section: "64px to 96px"

elevation:
  card: "0 1px 2px rgba(0, 0, 0, 0.3)"
  command-bar: "0 8px 32px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.08)"
  modal: "0 24px 64px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.12)"

components:
  launcher-bar:
    background: "#0d0e12"
    border: "1px solid rgba(255, 255, 255, 0.08)"
    hover-border: "1px solid rgba(255, 255, 255, 0.18)"
    height: "48px"
    padding: "0 16px"
    radius: "12px"
    shortcut-badge: "keycap with border and mono text"
    
  tool-card:
    background: "#0d0e12"
    hover-background: "#12141a"
    border: "1px solid rgba(255, 255, 255, 0.07)"
    hover-border: "1px solid rgba(255, 255, 255, 0.16)"
    radius: "12px"
    padding: "18px"
    
  button-primary:
    background: "#ffffff"
    color: "#000000"
    radius: "8px"
    hover: "#e5e5e5"
    font-weight: 500
    
  button-secondary:
    background: "#13151b"
    color: "#f4f4f6"
    border: "1px solid rgba(255, 255, 255, 0.08)"
    hover-border: "1px solid rgba(255, 255, 255, 0.16)"
    radius: "8px"

