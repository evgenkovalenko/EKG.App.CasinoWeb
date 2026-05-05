import { clsx } from 'clsx'
import { Layers, Flame, BarChart3, Grid, TrendingUp, Sparkles } from 'lucide-react'
import type { GameCategory } from '../../types'

const CATEGORIES: { id: GameCategory | 'all'; label: string; icon: React.ReactNode }[] = [
  { id: 'all',    label: 'All Games',    icon: <Grid size={16} /> },
  { id: 'slots',  label: 'Slots',        icon: <Layers size={16} /> },
  { id: 'live',   label: 'Live Casino',  icon: <Flame size={16} /> },
  { id: 'table',  label: 'Table Games',  icon: <BarChart3 size={16} /> },
  { id: 'jackpot',label: 'Jackpots',     icon: <TrendingUp size={16} /> },
  { id: 'crash',  label: 'Crash',        icon: <TrendingUp size={16} /> },
  { id: 'new',    label: 'New',          icon: <Sparkles size={16} /> },
]

interface Props {
  active: GameCategory | 'all'
  onChange: (c: GameCategory | 'all') => void
}

export function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide snap-x">
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={clsx(
            'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap snap-start transition-all duration-200 border',
            active === cat.id
              ? 'bg-skin-primary text-skin-bg border-skin-primary shadow-glow'
              : 'bg-skin-surface text-skin-muted border-skin-border hover:border-skin-primary hover:text-skin-text',
          )}
        >
          {cat.icon}
          {cat.label}
        </button>
      ))}
    </div>
  )
}
