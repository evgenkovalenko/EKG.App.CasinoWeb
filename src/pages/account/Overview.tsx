import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, Wallet, ChevronRight, Gamepad2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { TRANSACTIONS, GAMES } from '../../data/mockData'
import { Badge } from '../../components/ui/Badge'

export function Overview() {
  const { user } = useAuth()
  if (!user) return null

  const recentTx = TRANSACTIONS.slice(0, 5)

  const totalWagered = TRANSACTIONS.filter(t => t.type === 'spin').reduce((s, t) => s + t.amount, 0)
  const totalWon = TRANSACTIONS.filter(t => t.type === 'win').reduce((s, t) => s + t.amount, 0)
  const netProfit = totalWon - totalWagered

  const favoriteGame = GAMES[3]

  const STATS = [
    { label: 'Total Wagered', value: `€${totalWagered.toFixed(0)}`, icon: Wallet, color: 'text-skin-primary' },
    { label: 'Total Won',     value: `€${totalWon.toFixed(0)}`,     icon: TrendingUp, color: 'text-skin-success' },
    { label: 'Net P&L',      value: `${netProfit >= 0 ? '+' : ''}€${netProfit.toFixed(0)}`, icon: netProfit >= 0 ? TrendingUp : TrendingDown, color: netProfit >= 0 ? 'text-skin-success' : 'text-skin-danger' },
    { label: 'Favourite Game',value: favoriteGame.name, icon: Gamepad2, color: 'text-skin-accent' },
  ]

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-skin-text">Account Overview</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STATS.map(stat => (
          <div key={stat.label} className="bg-skin-card border border-skin-border rounded-xl p-4">
            <stat.icon size={18} className={`${stat.color} mb-2`} />
            <p className="text-skin-text font-bold text-lg truncate">{stat.value}</p>
            <p className="text-skin-muted text-xs">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="bg-skin-card border border-skin-border rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-skin-border">
          <h3 className="font-semibold text-skin-text">Recent Activity</h3>
          <Link to="/account/history" className="text-skin-primary text-sm flex items-center gap-1 hover:underline">
            View all <ChevronRight size={14} />
          </Link>
        </div>
        {recentTx.map(tx => (
          <div key={tx.id} className="flex items-center justify-between px-5 py-3.5 border-b border-skin-border last:border-0 hover:bg-skin-surface transition-colors">
            <div>
              <p className="text-skin-text text-sm font-medium capitalize">
                {tx.gameName ? `${tx.type} — ${tx.gameName}` : tx.type}
              </p>
              <p className="text-skin-muted text-xs">{new Date(tx.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-sm font-bold ${tx.type === 'win' || tx.type === 'deposit' || tx.type === 'bonus' ? 'text-skin-success' : 'text-skin-danger'}`}>
                {tx.type === 'win' || tx.type === 'deposit' || tx.type === 'bonus' ? '+' : '-'}€{tx.amount.toFixed(2)}
              </span>
              <Badge color={tx.status === 'completed' ? 'success' : tx.status === 'pending' ? 'accent' : 'danger'}>
                {tx.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
