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
    // Enforce deep dark layout
    document.documentElement.classList.add('dark')
    setTheme('dark')
    localStorage.setItem('ttech_theme', 'dark')
  }, [])

  const toggleTheme = () => {
    // Always maintain deep dark layout
    document.documentElement.classList.add('dark')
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

