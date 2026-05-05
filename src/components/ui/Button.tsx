import { clsx } from 'clsx'
import type { ButtonHTMLAttributes } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

export function Button({ variant = 'primary', size = 'md', loading, children, className, disabled, ...rest }: Props) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-skin-primary focus:ring-offset-2 focus:ring-offset-skin-bg disabled:opacity-50 disabled:cursor-not-allowed',
        {
          'bg-skin-primary text-skin-bg hover:bg-skin-primary2 shadow-glow hover:shadow-none': variant === 'primary',
          'border border-skin-primary text-skin-primary hover:bg-skin-primary hover:text-skin-bg': variant === 'outline',
          'text-skin-muted hover:text-skin-text hover:bg-skin-surface': variant === 'ghost',
          'bg-skin-danger text-white hover:opacity-90': variant === 'danger',
        },
        {
          'px-3 py-1.5 text-xs gap-1.5': size === 'sm',
          'px-5 py-2.5 text-sm gap-2': size === 'md',
          'px-7 py-3.5 text-base gap-2.5': size === 'lg',
        },
        className,
      )}
    >
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : children}
    </button>
  )
}
