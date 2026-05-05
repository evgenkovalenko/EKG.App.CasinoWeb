import { useState, useMemo } from 'react'
import { Search, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GameCard } from '../components/games/GameCard'
import { CategoryFilter } from '../components/games/CategoryFilter'
import { Badge } from '../components/ui/Badge'
import { GAMES, PROMOTIONS } from '../data/mockData'
import type { GameCategory } from '../types'

interface Props {
  onAuthRequired: () => void
}

export function Lobby({ onAuthRequired }: Props) {
  const [category, setCategory] = useState<GameCategory | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    let list = GAMES
    if (category !== 'all') list = list.filter(g => g.category === category)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(g => g.name.toLowerCase().includes(q) || g.provider.toLowerCase().includes(q))
    }
    return list
  }, [category, search])

  const hotGames = GAMES.filter(g => g.isHot).slice(0, 6)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-24 md:pb-6 space-y-10">

      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden h-52 sm:h-72 bg-skin-gradient flex items-center">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, var(--color-primary) 0%, transparent 60%)' }} />
        <div className="relative z-10 px-8 sm:px-12 max-w-xl">
          <Badge color="accent" size="sm">Welcome Bonus</Badge>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-skin-text mt-3 leading-tight">
            Play & Win<br />
            <span className="text-skin-primary">Big Today</span>
          </h1>
          <p className="text-skin-muted mt-2 text-sm sm:text-base">100% bonus up to €1000 + 200 Free Spins</p>
          <button
            onClick={onAuthRequired}
            className="mt-5 inline-flex items-center gap-2 bg-skin-primary text-skin-bg font-bold px-6 py-3 rounded-xl shadow-glow hover:bg-skin-primary2 transition-all text-sm"
          >
            Claim Bonus <ChevronRight size={16} />
          </button>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 text-[15rem] font-display font-black text-skin-primary leading-none select-none">
          ♠
        </div>
      </div>

      {/* Promotions strip */}
      <section>
        <h2 className="text-skin-text font-display font-bold text-xl mb-4">Promotions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PROMOTIONS.map(promo => (
            <div key={promo.id} className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${promo.gradient} border border-skin-border p-5`}>
              <span className={`inline-block text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded ${promo.badgeColor} mb-2`}>
                {promo.badge}
              </span>
              <h3 className="text-skin-text font-display font-bold text-lg">{promo.title}</h3>
              <p className="text-skin-muted text-sm mt-1">{promo.subtitle}</p>
              <Link to="/promotions" className="mt-3 inline-flex items-center gap-1 text-skin-primary text-xs font-semibold hover:underline">
                Learn more <ChevronRight size={12} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Hot Games */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-skin-text font-display font-bold text-xl">🔥 Hot Right Now</h2>
          <button onClick={() => setCategory('all')} className="text-skin-primary text-sm font-semibold hover:underline">See all</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {hotGames.map(game => (
            <GameCard key={game.id} game={game} onAuthRequired={onAuthRequired} />
          ))}
        </div>
      </section>

      {/* All Games with filter */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h2 className="text-skin-text font-display font-bold text-xl">Game Lobby</h2>
          <div className="relative w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-skin-muted" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search games…"
              className="w-full bg-skin-surface border border-skin-border rounded-lg pl-9 pr-4 py-2 text-sm text-skin-text placeholder-skin-muted focus:outline-none focus:border-skin-primary transition-colors"
            />
          </div>
        </div>

        <CategoryFilter active={category} onChange={setCategory} />

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filtered.map(game => (
            <GameCard key={game.id} game={game} onAuthRequired={onAuthRequired} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16 text-skin-muted">
              No games found for "{search}"
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
