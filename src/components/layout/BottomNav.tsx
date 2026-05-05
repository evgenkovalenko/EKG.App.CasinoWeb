import { Link, useLocation } from 'react-router-dom'
import { Home, Gift, User, History } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

interface Props {
  onAuthOpen: () => void
}

export function BottomNav({ onAuthOpen }: Props) {
  const { user } = useAuth()
  const { pathname } = useLocation()

  const items = [
    { to: '/',             label: 'Lobby',      icon: Home,    auth: false },
    { to: '/promotions',   label: 'Promos',     icon: Gift,    auth: false },
    { to: '/account/history', label: 'History', icon: History, auth: true  },
    { to: '/account',      label: 'Account',    icon: User,    auth: true  },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-skin-surface/95 backdrop-blur-md border-t border-skin-border">
      <div className="grid grid-cols-4">
        {items.map(item => {
          const Icon = item.icon
          const active = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to))
          function handleClick(e: React.MouseEvent) {
            if (item.auth && !user) {
              e.preventDefault()
              onAuthOpen()
            }
          }
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={handleClick}
              className={`flex flex-col items-center justify-center py-3 gap-1 text-[10px] font-semibold transition-colors ${
                active ? 'text-skin-primary' : 'text-skin-muted'
              }`}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
