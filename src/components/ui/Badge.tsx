import React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'amber' | 'mono'
}

export function Badge({ className = '', variant = 'default', children, ...props }: BadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium transition-colors'

  const variantStyles = {
    default: 'bg-primary text-primary-foreground font-semibold',
    secondary: 'bg-surface-2 text-foreground border border-border',
    outline: 'bg-transparent text-muted-foreground border border-border',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    mono: 'font-mono text-[11px] bg-surface-2 text-muted-foreground border border-border'
  }

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}

export default Badge
