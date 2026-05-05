import { Gift, Clock, ChevronRight } from 'lucide-react'
import { PROMOTIONS } from '../data/mockData'
import { Button } from '../components/ui/Button'

interface Props { onAuthRequired: () => void }

const EXTENDED = [
  { id: 'pe1', title: 'First Deposit Bonus', subtitle: '100% match up to €1,000', desc: 'Make your first deposit and we\'ll double it instantly. Wager 30x on slots to release.', badge: 'WELCOME', badgeColor: 'bg-green-600', gradient: 'from-green-900/50 to-green-700/20', wagering: '30x', minDeposit: '€20' },
  { id: 'pe2', title: '200 Free Spins', subtitle: 'On Golden Pharaoh slot', desc: 'Get 200 free spins credited in batches of 20 per day over 10 days. Winnings wagered 40x.', badge: 'FREE SPINS', badgeColor: 'bg-amber-600', gradient: 'from-amber-900/50 to-amber-700/20', wagering: '40x', minDeposit: '€10' },
  { id: 'pe3', title: 'Friday Reload', subtitle: '50% up to €500 every Friday', desc: 'Reload your balance every Friday and get a 50% bonus. Must opt-in before depositing.', badge: 'WEEKLY', badgeColor: 'bg-blue-600', gradient: 'from-blue-900/50 to-blue-700/20', wagering: '25x', minDeposit: '€20' },
  { id: 'pe4', title: 'VIP Cashback', subtitle: 'Up to 20% weekly cashback', desc: 'VIP Gold and above receive weekly cashback on net losses. No wagering on cashback funds.', badge: 'VIP', badgeColor: 'bg-purple-600', gradient: 'from-purple-900/50 to-purple-700/20', wagering: 'None', minDeposit: 'N/A' },
  { id: 'pe5', title: 'Refer a Friend', subtitle: '€50 for you, €50 for them', desc: 'Invite a friend to register and deposit. Both receive €50 bonus when they make their first deposit.', badge: 'REFERRAL', badgeColor: 'bg-rose-600', gradient: 'from-rose-900/50 to-rose-700/20', wagering: '20x', minDeposit: '€20' },
  { id: 'pe6', title: 'Loyalty Points', subtitle: 'Earn points on every bet', desc: 'Collect loyalty points for every €10 wagered. Redeem for cash, free spins, or VIP rewards.', badge: 'LOYALTY', badgeColor: 'bg-skin-primary bg-amber-600', gradient: 'from-amber-900/50 to-amber-800/20', wagering: 'None', minDeposit: 'N/A' },
]

export function Promotions({ onAuthRequired }: Props) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 pb-24 md:pb-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-skin-primary/20 flex items-center justify-center">
          <Gift size={20} className="text-skin-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-skin-text">Promotions & Bonuses</h1>
          <p className="text-skin-muted text-sm">Exclusive offers for new and existing players</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {EXTENDED.map(promo => (
          <div key={promo.id} className={`rounded-2xl bg-gradient-to-br ${promo.gradient} border border-skin-border overflow-hidden flex flex-col`}>
            <div className="p-5 flex-1">
              <span className={`inline-block text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${promo.badgeColor} mb-3`}>
                {promo.badge}
              </span>
              <h3 className="font-display font-bold text-skin-text text-xl mb-1">{promo.title}</h3>
              <p className="text-skin-primary font-semibold text-sm mb-3">{promo.subtitle}</p>
              <p className="text-skin-muted text-sm leading-relaxed">{promo.desc}</p>

              <div className="mt-4 flex gap-4 text-xs text-skin-muted">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} /> Wagering: <span className="text-skin-text font-medium">{promo.wagering}</span>
                </span>
                <span>Min deposit: <span className="text-skin-text font-medium">{promo.minDeposit}</span></span>
              </div>
            </div>
            <div className="px-5 pb-5">
              <Button onClick={onAuthRequired} size="sm" className="w-full">
                Claim Bonus <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
