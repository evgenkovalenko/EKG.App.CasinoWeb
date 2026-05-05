import { NavLink, Outlet, Navigate } from 'react-router-dom'
import { User, History, CreditCard, Shield, Star } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const VIP_COLORS = {
  bronze:   'text-amber-700',
  silver:   'text-gray-400',
  gold:     'text-amber-400',
  platinum: 'text-cyan-400',
  diamond:  'text-blue-400',
}

export function AccountLayout() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" replace />

  const xpPct = Math.round((user.xp / user.xpToNext) * 100)

  const NAV = [
    { to: '/account',          label: 'Overview',  icon: User,       end: true },
    { to: '/account/history',  label: 'History',   icon: History,    end: false },
    { to: '/account/deposits', label: 'Cashier',   icon: CreditCard, end: false },
    { to: '/account/profile',  label: 'Profile',   icon: Shield,     end: false },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 pb-24 md:pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="bg-skin-card border border-skin-border rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <img src={user.avatar} alt={user.username} className="w-14 h-14 rounded-full border-2 border-skin-primary" />
              <div>
                <p className="text-skin-text font-bold">{user.username}</p>
                <p className={`text-xs font-semibold flex items-center gap-1 ${VIP_COLORS[user.vipTier]}`}>
                  <Star size={11} /> {user.vipTier.toUpperCase()} VIP
                </p>
              </div>
            </div>
            <div className="space-y-1 mb-3">
              <div className="flex justify-between text-xs text-skin-muted">
                <span>Level {user.level}</span><span>{user.xp} / {user.xpToNext} XP</span>
              </div>
              <div className="h-2 bg-skin-surface rounded-full overflow-hidden">
                <div className="h-full bg-skin-primary rounded-full transition-all" style={{ width: `${xpPct}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-skin-surface rounded-xl p-3">
                <p className="text-skin-text font-bold">€{user.balance.toFixed(2)}</p>
                <p className="text-skin-muted text-[10px] uppercase tracking-wide">Balance</p>
              </div>
              <div className="bg-skin-surface rounded-xl p-3">
                <p className="text-skin-primary font-bold">€{user.bonusBalance.toFixed(2)}</p>
                <p className="text-skin-muted text-[10px] uppercase tracking-wide">Bonus</p>
              </div>
            </div>
          </div>

          <nav className="bg-skin-card border border-skin-border rounded-2xl overflow-hidden">
            {NAV.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-colors border-b border-skin-border last:border-0 ${
                    isActive ? 'bg-skin-primary/10 text-skin-primary' : 'text-skin-muted hover:text-skin-text hover:bg-skin-surface'
                  }`
                }
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
