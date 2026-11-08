import React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'amber' | 'mono' | 'keycap' | 'lime'
}

export function Badge({ className = '', variant = 'default', children, ...props }: BadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors'

  const variantStyles = {
    default: 'bg-white text-black font-semibold',
    lime: 'bg-[#a7f432] text-black font-semibold',
    secondary: 'bg-surface-2 text-foreground border border-border',
    outline: 'bg-transparent text-foreground border border-border',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    mono: 'font-mono uppercase text-[10px] tracking-wider bg-[#14161d] text-zinc-300 border border-white/10 rounded-md px-2 py-0.5',
    keycap: 'font-mono text-[11px] font-medium text-zinc-300 bg-[#14161d] border border-white/10 rounded shadow-[0_1px_0_1px_rgba(0,0,0,0.4)] px-1.5 py-0.5'
  }

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}

export default Badge

