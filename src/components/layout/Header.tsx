import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wallet, User, LogOut, Menu, X, Palette } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../ui/Button'
import { SkinPicker } from './SkinPicker'

interface Props {
  onAuthOpen: (tab?: 'login' | 'register') => void
}

export function Header({ onAuthOpen }: Props) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [skinOpen, setSkinOpen] = useState(false)

  function handleLogout() {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  const NAV = [
    { to: '/',            label: 'Lobby' },
    { to: '/promotions',  label: 'Promotions' },
    { to: '/tournaments', label: 'Tournaments' },
  ]

  return (
    <>
      <header className="sticky top-0 z-40 bg-skin-surface/90 backdrop-blur-md border-b border-skin-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-skin-primary flex items-center justify-center text-skin-bg font-display font-bold text-sm">
              EK
            </div>
            <span className="font-display font-bold text-skin-primary text-xl hidden sm:block">EKG Casino</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map(n => (
              <Link
                key={n.to}
                to={n.to}
                className="px-4 py-2 text-sm font-medium text-skin-muted hover:text-skin-text hover:bg-skin-card rounded-lg transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSkinOpen(true)}
              className="p-2 rounded-lg text-skin-muted hover:text-skin-primary hover:bg-skin-card transition-colors"
              title="Change skin"
            >
              <Palette size={18} />
            </button>

            {user ? (
              <>
                <Link
                  to="/account"
                  className="hidden sm:flex items-center gap-2 bg-skin-card border border-skin-border rounded-lg px-3 py-1.5 text-sm hover:border-skin-primary transition-colors"
                >
                  <Wallet size={14} className="text-skin-primary" />
                  <span className="text-skin-text font-semibold">€{user.balance.toFixed(2)}</span>
                </Link>
                <Link to="/account" className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-skin-card transition-colors">
                  <User size={16} className="text-skin-muted" />
                  <span className="text-skin-muted text-sm">{user.username}</span>
                </Link>
                <button onClick={handleLogout} className="hidden sm:flex p-2 text-skin-muted hover:text-skin-danger transition-colors" title="Sign out">
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => onAuthOpen('login')} className="hidden sm:inline-flex">Sign In</Button>
                <Button size="sm" onClick={() => onAuthOpen('register')}>Join Now</Button>
              </>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              className="md:hidden p-2 rounded-lg text-skin-muted hover:text-skin-text hover:bg-skin-card transition-colors"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-skin-border bg-skin-surface px-4 py-3 flex flex-col gap-1">
            {NAV.map(n => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 text-sm text-skin-muted hover:text-skin-text hover:bg-skin-card rounded-lg transition-colors"
              >
                {n.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link to="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-3 py-2.5 text-sm text-skin-text hover:bg-skin-card rounded-lg">
                  <Wallet size={14} className="text-skin-primary" />
                  €{user.balance.toFixed(2)} · {user.username}
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2.5 text-sm text-skin-danger hover:bg-skin-card rounded-lg w-full text-left">
                  <LogOut size={14} /> Sign Out
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-1">
                <Button variant="outline" size="sm" onClick={() => { onAuthOpen('login'); setMenuOpen(false) }} className="flex-1">Sign In</Button>
                <Button size="sm" onClick={() => { onAuthOpen('register'); setMenuOpen(false) }} className="flex-1">Join Now</Button>
              </div>
            )}
          </div>
        )}
      </header>

      <SkinPicker open={skinOpen} onClose={() => setSkinOpen(false)} />
    </>
  )
}
