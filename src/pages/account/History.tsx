import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { TRANSACTIONS } from '../../data/mockData'
import { Badge } from '../../components/ui/Badge'
import type { TxType } from '../../types'

const TYPE_OPTIONS: { value: TxType | 'all'; label: string }[] = [
  { value: 'all',        label: 'All' },
  { value: 'spin',       label: 'Spins' },
  { value: 'win',        label: 'Wins' },
  { value: 'deposit',    label: 'Deposits' },
  { value: 'withdrawal', label: 'Withdrawals' },
  { value: 'bonus',      label: 'Bonuses' },
]

const PAGE_SIZE = 15

export function History() {
  const [typeFilter, setTypeFilter] = useState<TxType | 'all'>('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = TRANSACTIONS
    if (typeFilter !== 'all') list = list.filter(t => t.type === typeFilter)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(t => t.gameName?.toLowerCase().includes(q) || t.type.includes(q))
    }
    return list
  }, [typeFilter, search])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function changeFilter(v: TxType | 'all') { setTypeFilter(v); setPage(1) }
  function changeSearch(v: string) { setSearch(v); setPage(1) }

  return (
    <div className="space-y-5">
      <h2 className="font-display text-2xl font-bold text-skin-text">Game History</h2>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {TYPE_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => changeFilter(opt.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors border ${
                typeFilter === opt.value
                  ? 'bg-skin-primary text-skin-bg border-skin-primary'
                  : 'bg-skin-surface text-skin-muted border-skin-border hover:border-skin-primary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="relative sm:ml-auto sm:w-52">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-skin-muted" />
          <input
            value={search}
            onChange={e => changeSearch(e.target.value)}
            placeholder="Search…"
            className="w-full bg-skin-surface border border-skin-border rounded-lg pl-8 pr-3 py-1.5 text-xs text-skin-text placeholder-skin-muted focus:outline-none focus:border-skin-primary"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-skin-card border border-skin-border rounded-2xl overflow-hidden">
        {/* Desktop table header */}
        <div className="hidden sm:grid grid-cols-[1fr_100px_100px_100px_100px] px-5 py-3 border-b border-skin-border text-skin-muted text-xs uppercase tracking-wide font-semibold">
          <span>Game / Type</span><span>Date</span><span className="text-right">Amount</span><span className="text-right">Status</span><span className="text-right">ID</span>
        </div>

        {paged.length === 0 ? (
          <p className="text-center text-skin-muted py-12 text-sm">No transactions found</p>
        ) : paged.map(tx => (
          <div key={tx.id} className="grid grid-cols-1 sm:grid-cols-[1fr_100px_100px_100px_100px] items-center px-5 py-3.5 border-b border-skin-border last:border-0 hover:bg-skin-surface transition-colors gap-1 sm:gap-0">
            <div>
              <p className="text-skin-text text-sm font-medium capitalize">
                {tx.gameName ? `${tx.gameName}` : tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
              </p>
              <p className="text-skin-muted text-xs capitalize sm:hidden">{tx.type} · {new Date(tx.createdAt).toLocaleDateString()}</p>
              <p className="text-skin-muted text-xs capitalize hidden sm:block">{tx.type}</p>
            </div>
            <p className="text-skin-muted text-xs hidden sm:block">{new Date(tx.createdAt).toLocaleDateString()}</p>
            <p className={`text-sm font-bold sm:text-right ${tx.type === 'win' || tx.type === 'deposit' || tx.type === 'bonus' ? 'text-skin-success' : 'text-skin-danger'}`}>
              {tx.type === 'win' || tx.type === 'deposit' || tx.type === 'bonus' ? '+' : '-'}€{tx.amount.toFixed(2)}
            </p>
            <div className="sm:flex sm:justify-end">
              <Badge color={tx.status === 'completed' ? 'success' : tx.status === 'pending' ? 'accent' : 'danger'}>
                {tx.status}
              </Badge>
            </div>
            <p className="text-skin-muted text-[10px] sm:text-right hidden sm:block">#{tx.id}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 text-xs bg-skin-surface border border-skin-border rounded-lg text-skin-muted hover:border-skin-primary disabled:opacity-40 transition-colors">Prev</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-8 h-8 text-xs rounded-lg transition-colors ${p === page ? 'bg-skin-primary text-skin-bg font-bold' : 'bg-skin-surface border border-skin-border text-skin-muted hover:border-skin-primary'}`}
            >
              {p}
            </button>
          ))}
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1.5 text-xs bg-skin-surface border border-skin-border rounded-lg text-skin-muted hover:border-skin-primary disabled:opacity-40 transition-colors">Next</button>
        </div>
      )}
    </div>
  )
}
