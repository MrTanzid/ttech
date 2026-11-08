'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * Custom hook to read and synchronize component inputs with URL query parameters.
 * - Reads initial state from URL query parameters (if present) on client mount.
 * - Updates the browser address bar cleanly with window.history.replaceState (no page reload or jitter).
 * - Debounces rapid typing into inputs so performance remains 100% fluid.
 */
export function useToolUrlState<T extends Record<string, string>>(defaultValues: T) {
  const [values, setValues] = useState<T>(defaultValues)
  const isInitialized = useRef(false)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)
  const defaultsRef = useRef<T>(defaultValues)

  // On client mount: Read query params from window.location.search
  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const searchParams = new URLSearchParams(window.location.search)
      const initialFromUrl: Partial<T> = {}
      let hasUrlParam = false

      for (const key of Object.keys(defaultsRef.current)) {
        if (searchParams.has(key)) {
          const val = searchParams.get(key)
          if (val !== null && val !== undefined) {
            initialFromUrl[key as keyof T] = val as T[keyof T]
            hasUrlParam = true
          }
        }
      }

      if (hasUrlParam) {
        setValues(prev => ({ ...prev, ...initialFromUrl }))
      }
    } catch {
      // Ignore URL parsing errors
    } finally {
      isInitialized.current = true
    }

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [])

  // Sync state changes back to URL query string (debounced 250ms)
  const updateUrl = useCallback((newValues: T) => {
    if (typeof window === 'undefined' || !isInitialized.current) return

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    debounceTimerRef.current = setTimeout(() => {
      try {
        const url = new URL(window.location.href)
        const defaults = defaultsRef.current
        let hasParams = false

        for (const [key, val] of Object.entries(newValues)) {
          // Only write to URL if it differs from default value and is not empty
          if (val !== undefined && val !== null && val !== '' && val !== defaults[key]) {
            url.searchParams.set(key, String(val))
            hasParams = true
          } else {
            url.searchParams.delete(key)
          }
        }

        const newSearch = url.searchParams.toString()
        const newRelativePathQuery = url.pathname + (newSearch ? `?${newSearch}` : '')
        window.history.replaceState(null, '', newRelativePathQuery)
      } catch {
        // Ignore replaceState errors
      }
    }, 250)
  }, [])

  // Set a single parameter
  const setParam = useCallback((key: keyof T, val: string) => {
    setValues(prev => {
      const next = { ...prev, [key]: val }
      updateUrl(next)
      return next
    })
  }, [updateUrl])

  // Set multiple parameters at once
  const setAllParams = useCallback((updates: Partial<T>) => {
    setValues(prev => {
      const next = { ...prev, ...updates }
      updateUrl(next)
      return next
    })
  }, [updateUrl])

  // Reset to default values
  const resetParams = useCallback(() => {
    setValues(defaultsRef.current)
    if (typeof window !== 'undefined') {
      try {
        const url = new URL(window.location.href)
        for (const key of Object.keys(defaultsRef.current)) {
          url.searchParams.delete(key)
        }
        const newSearch = url.searchParams.toString()
        window.history.replaceState(null, '', url.pathname + (newSearch ? `?${newSearch}` : ''))
      } catch {
        // Ignore
      }
    }
  }, [])

  return {
    values,
    setParam,
    setAllParams,
    resetParams,
    isInitialized: isInitialized.current
  }
}

export default useToolUrlState

