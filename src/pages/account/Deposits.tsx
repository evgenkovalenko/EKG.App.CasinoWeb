import { useState } from 'react'
import { CreditCard, Landmark, Smartphone, Bitcoin, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { useAuth } from '../../contexts/AuthContext'
import { Modal } from '../../components/ui/Modal'

const METHODS = [
  { id: 'card',   label: 'Credit / Debit Card', icon: CreditCard, min: 20, max: 5000 },
  { id: 'bank',   label: 'Bank Transfer',        icon: Landmark,   min: 50, max: 10000 },
  { id: 'ewallet',label: 'e-Wallet',             icon: Smartphone, min: 10, max: 3000 },
  { id: 'crypto', label: 'Cryptocurrency',       icon: Bitcoin,    min: 20, max: 50000 },
]

const QUICK_AMOUNTS = [20, 50, 100, 250, 500]

type Mode = 'deposit' | 'withdrawal'

export function Deposits() {
  const { user, updateBalance } = useAuth()
  const [mode, setMode] = useState<Mode>('deposit')
  const [method, setMethod] = useState('card')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  if (!user) return null

  const selected = METHODS.find(m => m.id === method)!
  const numAmount = parseFloat(amount) || 0

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (numAmount < selected.min || numAmount > selected.max) return
    if (mode === 'withdrawal' && numAmount > user!.balance) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    updateBalance(mode === 'deposit' ? numAmount : -numAmount)
    setLoading(false)
    setSuccess(true)
    setAmount('')
  }

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-skin-text">Cashier</h2>

      {/* Mode toggle */}
      <div className="flex rounded-xl overflow-hidden border border-skin-border bg-skin-surface">
        {(['deposit', 'withdrawal'] as Mode[]).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold transition-colors ${
              mode === m ? 'bg-skin-primary text-skin-bg' : 'text-skin-muted hover:text-skin-text'
            }`}
          >
            {m === 'deposit' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      {/* Balance info */}
      <div className="bg-skin-card border border-skin-border rounded-xl p-4 flex items-center justify-between">
        <span className="text-skin-muted text-sm">Available Balance</span>
        <span className="text-skin-text font-bold text-xl">€{user.balance.toFixed(2)}</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Payment method */}
        <div>
          <p className="text-skin-muted text-sm font-medium mb-3">Payment Method</p>
          <div className="grid grid-cols-2 gap-2">
            {METHODS.map(m => {
              const Icon = m.icon
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm transition-all ${
                    method === m.id
                      ? 'border-skin-primary bg-skin-primary/10 text-skin-primary'
                      : 'border-skin-border bg-skin-surface text-skin-muted hover:border-skin-primary/60'
                  }`}
                >
                  <Icon size={16} className="shrink-0" />
                  <span className="font-medium text-xs leading-tight">{m.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Amount */}
        <div>
          <p className="text-skin-muted text-sm font-medium mb-3">Amount</p>
          <div className="flex gap-2 mb-3 flex-wrap">
            {QUICK_AMOUNTS.map(a => (
              <button
                key={a}
                type="button"
                onClick={() => setAmount(String(a))}
                className={`px-4 py-1.5 text-sm rounded-lg border transition-colors ${
                  amount === String(a) ? 'bg-skin-primary text-skin-bg border-skin-primary' : 'bg-skin-surface border-skin-border text-skin-muted hover:border-skin-primary'
                }`}
              >
                €{a}
              </button>
            ))}
          </div>
          <Input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder={`Min €${selected.min} · Max €${selected.max}`}
            min={selected.min}
            max={mode === 'withdrawal' ? Math.min(selected.max, user.balance) : selected.max}
            step="0.01"
            error={
              numAmount > 0 && numAmount < selected.min
                ? `Minimum ${mode} is €${selected.min}`
                : mode === 'withdrawal' && numAmount > user.balance
                ? 'Insufficient balance'
                : undefined
            }
          />
        </div>

        <Button type="submit" size="lg" loading={loading} className="w-full" disabled={!numAmount || numAmount < selected.min}>
          {mode === 'deposit' ? `Deposit €${numAmount || '0'}` : `Withdraw €${numAmount || '0'}`}
        </Button>
      </form>

      <Modal open={success} onClose={() => setSuccess(false)} title="Success!">
        <div className="text-center py-4">
          <div className="text-6xl mb-4">{mode === 'deposit' ? '💰' : '✅'}</div>
          <p className="text-skin-text font-semibold mb-1">
            {mode === 'deposit' ? 'Deposit Successful' : 'Withdrawal Requested'}
          </p>
          <p className="text-skin-muted text-sm">
            {mode === 'deposit'
              ? 'Your balance has been updated immediately.'
              : 'Your withdrawal is being processed (1-3 business days).'}
          </p>
          <Button onClick={() => setSuccess(false)} className="mt-6 w-full">Close</Button>
        </div>
      </Modal>
    </div>
  )
}
