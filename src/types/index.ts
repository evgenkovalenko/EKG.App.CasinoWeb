export type GameCategory = 'slots' | 'live' | 'table' | 'jackpot' | 'crash' | 'new'

export interface Game {
  id: string
  name: string
  provider: string
  category: GameCategory
  tags: string[]
  rtp: number
  volatility: 'low' | 'medium' | 'high'
  minBet: number
  maxBet: number
  thumb: string
  isNew?: boolean
  isHot?: boolean
  jackpot?: number
  demoUrl?: string        // iframe-embeddable fun-mode URL from the provider
  externalDemoUrl?: string // fallback: open in new tab on the provider's own site
  gameLaunchSlug?: string  // slug configured in EKG.App.GameLaunch appsettings
}

export interface GameLaunchGame {
  domainId: number
  gameSlug: string
  providerName: string
  hasJpeBar: boolean
}

export interface User {
  id: string
  username: string
  email: string
  balance: number
  currency: string
  avatar: string
  level: number
  xp: number
  xpToNext: number
  bonusBalance: number
  registeredAt: string
  country: string
  vipTier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond'
  sessionToken: string
}

export type TxType = 'spin' | 'win' | 'deposit' | 'withdrawal' | 'bonus'
export type TxStatus = 'completed' | 'pending' | 'failed'

export interface Transaction {
  id: string
  type: TxType
  amount: number
  currency: string
  gameId?: string
  gameName?: string
  status: TxStatus
  createdAt: string
}

export interface Promotion {
  id: string
  title: string
  subtitle: string
  badge: string
  badgeColor: string
  gradient: string
  validUntil: string
}

export type SkinId = 'dark-gold' | 'crimson-night' | 'ocean-blue' | 'emerald' | 'royal-purple'

export interface Skin {
  id: SkinId
  name: string
  preview: string[]
}
