import { useState } from 'react'
import { Shield, Bell, Eye, EyeOff } from 'lucide-react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../contexts/AuthContext'

export function Profile() {
  const { user } = useAuth()
  const [saved, setSaved] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [limits, setLimits] = useState({ daily: '100', weekly: '500', monthly: '1000' })

  if (!user) return null

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    await new Promise(r => setTimeout(r, 700))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-skin-text">Profile & Settings</h2>

      {/* Personal info */}
      <form onSubmit={handleSave} className="bg-skin-card border border-skin-border rounded-2xl p-5 space-y-4">
        <h3 className="text-skin-text font-semibold flex items-center gap-2"><Shield size={16} className="text-skin-primary" /> Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Username" defaultValue={user.username} />
          <Input label="Email" type="email" defaultValue={user.email} />
          <Input label="Country" defaultValue={user.country} />
          <Input label="Currency" defaultValue={user.currency} disabled />
        </div>
        <div>
          <label className="text-sm font-medium text-skin-muted block mb-1.5">New Password</label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              placeholder="Leave blank to keep current"
              className="w-full bg-skin-surface border border-skin-border rounded-lg px-4 pr-10 py-2.5 text-sm text-skin-text placeholder-skin-muted focus:outline-none focus:border-skin-primary"
            />
            <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-skin-muted hover:text-skin-text">
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between pt-1">
          <Button type="submit" size="sm">{saved ? '✓ Saved!' : 'Save Changes'}</Button>
        </div>
      </form>

      {/* Responsible gaming limits */}
      <div className="bg-skin-card border border-skin-border rounded-2xl p-5 space-y-4">
        <h3 className="text-skin-text font-semibold flex items-center gap-2"><Bell size={16} className="text-skin-primary" /> Responsible Gaming Limits</h3>
        <p className="text-skin-muted text-sm">Set deposit limits to stay in control. Changes take 24h to reduce.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(['daily', 'weekly', 'monthly'] as const).map(period => (
            <div key={period}>
              <label className="text-skin-muted text-xs font-medium uppercase tracking-wide mb-1.5 block">{period} limit</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-skin-muted text-sm">€</span>
                <input
                  type="number"
                  value={limits[period]}
                  onChange={e => setLimits(l => ({ ...l, [period]: e.target.value }))}
                  className="w-full bg-skin-surface border border-skin-border rounded-lg pl-7 pr-3 py-2 text-sm text-skin-text focus:outline-none focus:border-skin-primary"
                />
              </div>
            </div>
          ))}
        </div>
        <Button size="sm" variant="outline" onClick={() => setSaved(true)}>Set Limits</Button>
      </div>

      {/* Notifications */}
      <div className="bg-skin-card border border-skin-border rounded-2xl p-5 space-y-4">
        <h3 className="text-skin-text font-semibold">Notifications</h3>
        {[
          { label: 'Promotional emails', desc: 'Bonuses, tournaments, special offers' },
          { label: 'Deposit confirmations', desc: 'Instant notification on deposits' },
          { label: 'Withdrawal updates', desc: 'Status changes on withdrawals' },
          { label: 'VIP status changes', desc: 'Level up notifications' },
        ].map(n => (
          <div key={n.label} className="flex items-center justify-between">
            <div>
              <p className="text-skin-text text-sm font-medium">{n.label}</p>
              <p className="text-skin-muted text-xs">{n.desc}</p>
            </div>
            <button
              className="w-11 h-6 bg-skin-primary rounded-full relative transition-all"
              onClick={() => {}}
            >
              <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
