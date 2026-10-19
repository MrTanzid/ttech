import React from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`flex h-10 w-full rounded-lg border bg-surface-1 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 ${
          error
            ? 'border-red-500 focus-visible:ring-red-500'
            : 'border-border focus-visible:border-zinc-400 dark:focus-visible:border-zinc-600 focus-visible:ring-primary'
        } ${className}`}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

export default Input

