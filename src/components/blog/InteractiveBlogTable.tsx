import React from 'react'

interface InteractiveBlogTableProps {
  headers: string[]
  rows: string[][]
  caption?: string
}

export function InteractiveBlogTable({ headers, rows, caption }: InteractiveBlogTableProps) {
  return (
    <div className="my-5 space-y-2">
      <div className="overflow-x-auto border border-border/80 rounded-xl bg-[#0a0a0a] shadow-xs">
        <table className="w-full text-xs sm:text-sm text-left border-collapse">
          <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border/80">
            <tr>
              {headers.map((h, hIdx) => (
                <th key={hIdx} className="px-4 py-3 font-mono">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-secondary/20 transition-colors odd:bg-transparent even:bg-secondary/10"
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
            ))}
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
