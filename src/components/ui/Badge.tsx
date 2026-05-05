import { clsx } from 'clsx'

interface Props {
  children: React.ReactNode
  color?: 'primary' | 'success' | 'danger' | 'muted' | 'accent'
  size?: 'xs' | 'sm'
}

export function Badge({ children, color = 'primary', size = 'xs' }: Props) {
  return (
    <span className={clsx(
      'inline-flex items-center font-bold uppercase tracking-wide rounded-md',
      {
        'text-skin-bg bg-skin-primary': color === 'primary',
        'text-white bg-skin-success':   color === 'success',
        'text-white bg-skin-danger':    color === 'danger',
        'text-skin-muted bg-skin-surface border border-skin-border': color === 'muted',
        'text-skin-bg bg-skin-accent':  color === 'accent',
      },
      size === 'xs' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-xs',
    )}>
      {children}
    </span>
  )
}
