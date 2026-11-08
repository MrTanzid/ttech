'use client'

import React, { useState, useMemo } from 'react'
import { Search, ArrowUpDown, ChevronUp, ChevronDown, Copy, Check, X } from 'lucide-react'

interface InteractiveBlogTableProps {
  headers: string[]
  rows: string[][]
  caption?: string
}

export function InteractiveBlogTable({ headers, rows, caption }: InteractiveBlogTableProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortColumn, setSortColumn] = useState<number | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [copied, setCopied] = useState(false)

  // Handle column sort toggle
  const handleSort = (colIndex: number) => {
    if (sortColumn === colIndex) {
      if (sortDirection === 'asc') {
        setSortDirection('desc')
      } else {
        setSortColumn(null)
        setSortDirection('asc')
      }
    } else {
      setSortColumn(colIndex)
      setSortDirection('asc')
    }
  }

  // Filter and sort rows
  const processedRows = useMemo(() => {
    let result = rows

    // 1. Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter(row =>
        row.some(cell => cell.toLowerCase().includes(q))
      )
    }

    // 2. Sort by active column
    if (sortColumn !== null) {
      result = [...result].sort((a, b) => {
        const valA = a[sortColumn] || ''
        const valB = b[sortColumn] || ''

        // Attempt numeric comparison if both are valid numbers or contain numbers
        const cleanA = parseFloat(valA.replace(/[^0-9.-]/g, ''))
        const cleanB = parseFloat(valB.replace(/[^0-9.-]/g, ''))

        if (!isNaN(cleanA) && !isNaN(cleanB)) {
          return sortDirection === 'asc' ? cleanA - cleanB : cleanB - cleanA
        }

        return sortDirection === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA)
      })
    }

    return result
  }, [rows, searchQuery, sortColumn, sortDirection])

  // Copy table as CSV
  const handleCopyCsv = async () => {
    try {
      const csvHeader = headers.map(h => `"${h.replace(/"/g, '""')}"`).join(',')
      const csvRows = processedRows.map(row =>
        row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')
      )
      const csvContent = [csvHeader, ...csvRows].join('\n')

      await navigator.clipboard.writeText(csvContent)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="space-y-2.5 my-4">
      {/* Table Controls: Search & Copy */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 text-xs">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter table rows..."
            aria-label="Filter table rows"
            className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-secondary/60 border border-border/80 focus:border-[#a7f432]/60 focus:bg-secondary focus:ring-1 focus:ring-[#a7f432]/40 text-foreground text-xs placeholder:text-muted-foreground transition-all outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 font-mono text-[11px] text-muted-foreground">
          <span>
            {processedRows.length} of {rows.length} rows
          </span>
          <button
            type="button"
            onClick={handleCopyCsv}
            className={`px-2.5 py-1 rounded-lg border font-mono flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
              copied
                ? 'bg-[#0f1f16] border-[#a7f432]/60 text-[#a7f432]'
                : 'bg-secondary/40 hover:bg-secondary border-border/80 hover:border-[#a7f432]/30 text-muted-foreground hover:text-foreground'
            }`}
            title="Copy filtered rows as CSV for Excel or Google Sheets"
          >
            {copied ? <Check className="w-3 h-3 text-[#a7f432]" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied CSV' : 'Export CSV'}</span>
          </button>
        </div>
      </div>

      {/* Table Container with smooth vertical scroll chaining */}
      <div className="overflow-x-auto overscroll-x-auto overscroll-y-auto touch-pan-y touch-pan-x border border-border/90 rounded-xl bg-[#0a0a0a] shadow-xs">
        <table className="w-full text-xs sm:text-sm text-left border-collapse">
          <thead className="bg-secondary/80 text-foreground font-semibold border-b border-border/90">
            <tr>
              {headers.map((h, hIdx) => {
                const isSorted = sortColumn === hIdx
                return (
                  <th
                    key={hIdx}
                    onClick={() => handleSort(hIdx)}
                    className="px-4 py-3 font-mono cursor-pointer select-none hover:bg-secondary transition-colors group"
                    title="Click to sort by this column"
                  >
                    <div className="flex items-center gap-1.5 justify-between">
                      <span className="truncate">{h}</span>
                      <span className="shrink-0 text-muted-foreground group-hover:text-foreground transition-colors">
                        {isSorted ? (
                          sortDirection === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-[#a7f432]" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-[#a7f432]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 opacity-30 group-hover:opacity-100 transition-opacity" />
                        )}
                      </span>
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {processedRows.length > 0 ? (
              processedRows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-secondary/30 transition-colors duration-150 odd:bg-transparent even:bg-secondary/10"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-3 text-muted-foreground font-mono leading-relaxed"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={headers.length}
                  className="px-4 py-8 text-center text-muted-foreground text-xs italic"
                >
                  No rows matching &ldquo;{searchQuery}&rdquo;. Try another search term or click clear.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {caption && (
        <p className="text-[11px] text-muted-foreground font-mono text-center italic">
          {caption}
        </p>
      )}
    </div>
  )
}

