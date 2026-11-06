import React from 'react'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  loading?: boolean
  asChild?: boolean
}

export function buttonVariants({
  variant = 'default',
  size = 'default',
  className = ''
}: {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  className?: string
} = {}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none select-none active:scale-[0.985]'

  const variantStyles = {
    default: 'bg-primary text-primary-foreground font-semibold hover:opacity-90 active:opacity-95 shadow-xs',
    secondary: 'bg-surface-2 text-foreground hover:bg-surface-3 border border-border hover:border-white/20 shadow-xs [box-shadow:inset_0_1px_0_rgba(255,255,255,0.06)]',
    outline: 'bg-transparent text-foreground border border-border hover:bg-surface-2 hover:border-white/20 transition-colors duration-150',
    ghost: 'bg-transparent text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors duration-150',
    destructive: 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 shadow-xs',
    link: 'text-foreground underline-offset-4 hover:underline p-0 h-auto'
  }

  const sizeStyles = {
    default: 'h-9 px-4 py-2 text-sm gap-2',
    sm: 'h-8 px-3 text-xs gap-1.5 rounded-md',
    lg: 'h-11 px-6 text-sm gap-2 rounded-lg font-semibold',
    icon: 'h-9 w-9 p-0'
  }

  return `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim()
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', loading = false, asChild = false, disabled, children, ...props }, ref) => {
    const combinedClassName = buttonVariants({ variant, size, className })

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<any>, {
        className: `${combinedClassName} ${(children.props as any).className || ''}`.trim(),
        ...props
      })
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={combinedClassName}
        {...props}
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
