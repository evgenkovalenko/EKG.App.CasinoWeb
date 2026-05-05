import { useState } from 'react'
import { Play, Zap, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../ui/Badge'
import { useAuth } from '../../contexts/AuthContext'
import type { Game } from '../../types'

interface Props {
  game: Game
  onAuthRequired: () => void
}

export function GameCard({ game, onAuthRequired }: Props) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [hovered, setHovered] = useState(false)

  function handlePlay() {
    if (!user) { onAuthRequired(); return }
    navigate(`/game/${game.id}`)
  }

  return (
    <div
      className="relative group rounded-xl overflow-hidden bg-skin-card border border-skin-border cursor-pointer transition-all duration-300 hover:border-skin-primary hover:shadow-glow hover:-translate-y-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handlePlay}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={game.thumb}
          alt={game.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-skin-card/90 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
          {game.isNew  && <Badge color="success">New</Badge>}
          {game.isHot  && <Badge color="danger"><Zap size={8} className="inline" /> Hot</Badge>}
          {game.jackpot && <Badge color="accent"><Star size={8} className="inline" /> JP</Badge>}
        </div>

        {/* Play overlay */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="bg-skin-primary rounded-full p-4 shadow-glow">
            <Play size={24} className="text-skin-bg fill-current" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-skin-text font-semibold text-sm truncate">{game.name}</p>
        <p className="text-skin-muted text-xs mt-0.5">{game.provider}</p>
        {game.jackpot && (
          <p className="text-skin-accent text-xs font-bold mt-1">
            JP: €{game.jackpot.toLocaleString()}
          </p>
        )}
        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px] text-skin-muted uppercase tracking-wide">
            RTP {game.rtp}%
          </span>
          <span className={`text-[10px] uppercase tracking-wide font-semibold ${
            game.volatility === 'high' ? 'text-skin-danger' :
            game.volatility === 'medium' ? 'text-amber-400' : 'text-skin-success'
          }`}>
            {game.volatility}
          </span>
        </div>
      </div>
    </div>
  )
}
