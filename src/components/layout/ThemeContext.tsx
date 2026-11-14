'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  toggleTheme: () => {}
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    // Enforce deep dark layout and synchronize meta color-scheme
    document.documentElement.classList.add('dark')
    let meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'color-scheme'
      document.head.appendChild(meta)
    }
    meta.content = 'dark'
    setTheme('dark')
    localStorage.setItem('ttech_theme', 'dark')
  }, [])

  const toggleTheme = () => {
    // Always maintain deep dark layout and synchronize meta color-scheme
    document.documentElement.classList.add('dark')
    const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null
    if (meta) {
      meta.content = 'dark'
    }
    setTheme('dark')
    localStorage.setItem('ttech_theme', 'dark')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}

