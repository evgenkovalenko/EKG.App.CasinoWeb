import { clsx } from 'clsx'
import type { InputHTMLAttributes } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export function Input({ label, error, icon, className, ...rest }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-skin-muted">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-skin-muted">{icon}</span>}
        <input
          {...rest}
          className={clsx(
            'w-full bg-skin-surface border border-skin-border rounded-lg text-skin-text placeholder-skin-muted text-sm focus:outline-none focus:border-skin-primary transition-colors',
            icon ? 'pl-10 pr-4 py-2.5' : 'px-4 py-2.5',
            error && 'border-skin-danger',
            className,
          )}
        />
      </div>
      {error && <p className="text-xs text-skin-danger">{error}</p>}
    </div>
  )
}
