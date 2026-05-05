import type { Game, Transaction, Promotion, User } from '../types'

export const GAMES: Game[] = [
  // Slots
  { id: 'g1',  name: 'Golden Pharaoh',    provider: 'EKG Studios', category: 'slots',   tags: ['egypt','adventure'],  rtp: 96.5, volatility: 'high',   minBet: 0.20, maxBet: 500, thumb: 'https://picsum.photos/seed/g1/300/200',  isHot: true },
  { id: 'g2',  name: 'Lucky 7s Ultra',    provider: 'NetEnt',      category: 'slots',   tags: ['classic','fruit'],    rtp: 97.1, volatility: 'low',    minBet: 0.10, maxBet: 200, thumb: 'https://picsum.photos/seed/g2/300/200' },
  {
    id: 'g3', name: 'Dragon\'s Fortune', provider: 'Pragmatic Play', category: 'slots',
    tags: ['asia', 'dragon'], rtp: 96.0, volatility: 'medium', minBet: 0.25, maxBet: 1000,
    thumb: 'https://picsum.photos/seed/g3/300/200', isNew: true,
    demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?gameSymbol=vs25dragonkingdoms&websiteUrl=https://www.pragmaticplay.com&jurisdiction=99&lobby_url=https://www.pragmaticplay.com&lang=en_US&cur=USD',
    externalDemoUrl: 'https://www.pragmaticplay.com/en/games/dragon-kingdom/',
    gameLaunchSlug: 'fish',
  },
  {
    id: 'g25', name: 'Sakura Fortune', provider: 'Quickspin', category: 'slots',
    tags: ['japan', 'asia', 'fortune'], rtp: 96.6, volatility: 'high', minBet: 0.25, maxBet: 100,
    thumb: 'https://picsum.photos/seed/g25/300/200', isHot: true,
    demoUrl: 'https://d1oij17g4yikkz.cloudfront.net/casino/launcher.html?partner=jetbull&gameid=sakurafortune&channel=mobile&partnerid=35&mode=prod&clientid=35&moneymode=fun&lang=en&language=en',
    externalDemoUrl: 'https://quickspin.com/game-demo/',
    gameLaunchSlug: 'sakura',
  },
  { id: 'g4',  name: 'Wild West Riches',  provider: 'EKG Studios', category: 'slots',   tags: ['western','cowboy'],   rtp: 95.8, volatility: 'high',   minBet: 0.20, maxBet: 400, thumb: 'https://picsum.photos/seed/g4/300/200' },
  { id: 'g5',  name: 'Neon Nights',       provider: 'Play\'n GO',  category: 'slots',   tags: ['retro','neon'],       rtp: 96.3, volatility: 'medium', minBet: 0.10, maxBet: 300, thumb: 'https://picsum.photos/seed/g5/300/200',  isNew: true, gameLaunchSlug: 'book' },
  { id: 'g6',  name: 'Fruit Mania',       provider: 'NetEnt',      category: 'slots',   tags: ['fruit','classic'],    rtp: 97.5, volatility: 'low',    minBet: 0.10, maxBet: 150, thumb: 'https://picsum.photos/seed/g6/300/200' },

  // Live Casino
  { id: 'g7',  name: 'Live Blackjack VIP',  provider: 'Evolution', category: 'live',    tags: ['blackjack','vip'],    rtp: 99.5, volatility: 'low',    minBet: 10,   maxBet: 5000,thumb: 'https://picsum.photos/seed/g7/300/200',  isHot: true },
  { id: 'g8',  name: 'Lightning Roulette',  provider: 'Evolution', category: 'live',    tags: ['roulette','live'],    rtp: 97.3, volatility: 'medium', minBet: 0.20, maxBet: 2000,thumb: 'https://picsum.photos/seed/g8/300/200',  isHot: true },
  { id: 'g9',  name: 'Live Baccarat',       provider: 'Pragmatic', category: 'live',    tags: ['baccarat','classic'], rtp: 98.9, volatility: 'low',    minBet: 1,    maxBet: 1000,thumb: 'https://picsum.photos/seed/g9/300/200' },
  { id: 'g10', name: 'Crazy Time',          provider: 'Evolution', category: 'live',    tags: ['game-show','bonus'],  rtp: 96.1, volatility: 'high',   minBet: 0.10, maxBet: 1000,thumb: 'https://picsum.photos/seed/g10/300/200', isNew: true },

  // Table Games
  { id: 'g11', name: 'Classic Blackjack',   provider: 'EKG Studios',category: 'table',  tags: ['blackjack','cards'],  rtp: 99.6, volatility: 'low',    minBet: 1,    maxBet: 1000,thumb: 'https://picsum.photos/seed/g11/300/200' },
  { id: 'g12', name: 'European Roulette',   provider: 'NetEnt',     category: 'table',  tags: ['roulette'],           rtp: 97.3, volatility: 'medium', minBet: 0.10, maxBet: 500, thumb: 'https://picsum.photos/seed/g12/300/200' },
  { id: 'g13', name: 'Texas Hold\'em',      provider: 'EKG Studios',category: 'table',  tags: ['poker','texas'],      rtp: 98.5, volatility: 'medium', minBet: 1,    maxBet: 2000,thumb: 'https://picsum.photos/seed/g13/300/200', isHot: true },
  { id: 'g14', name: 'Casino Hold\'em',     provider: 'Pragmatic',  category: 'table',  tags: ['poker','casino'],     rtp: 97.8, volatility: 'medium', minBet: 0.50, maxBet: 1000,thumb: 'https://picsum.photos/seed/g14/300/200' },

  // Jackpot
  { id: 'g15', name: 'Mega Fortune',        provider: 'NetEnt',     category: 'jackpot', tags: ['progressive','luxury'], rtp: 96.4, volatility: 'low',  minBet: 0.25, maxBet: 1000,thumb: 'https://picsum.photos/seed/g15/300/200', jackpot: 4_528_100, isHot: true },
  { id: 'g16', name: 'Divine Fortune',      provider: 'NetEnt',     category: 'jackpot', tags: ['progressive','greek'], rtp: 96.6, volatility: 'medium',minBet: 0.20, maxBet: 400, thumb: 'https://picsum.photos/seed/g16/300/200', jackpot: 892_450 },
  { id: 'g17', name: 'Wheel of Wishes',     provider: 'Microgaming',category: 'jackpot', tags: ['progressive','wheel'], rtp: 96.4, volatility: 'medium',minBet: 0.25, maxBet: 300, thumb: 'https://picsum.photos/seed/g17/300/200', jackpot: 1_235_600 },

  // Crash
  { id: 'g18', name: 'Aviator',             provider: 'Spribe',     category: 'crash',   tags: ['crash','multiplier'], rtp: 97.0, volatility: 'high',   minBet: 0.10, maxBet: 1000,thumb: 'https://picsum.photos/seed/g18/300/200', isHot: true },
  { id: 'g19', name: 'JetX',                provider: 'Smartsoft',  category: 'crash',   tags: ['crash','jet'],        rtp: 97.0, volatility: 'high',   minBet: 0.10, maxBet: 500, thumb: 'https://picsum.photos/seed/g19/300/200' },
  { id: 'g20', name: 'Cash or Crash',       provider: 'Evolution',  category: 'crash',   tags: ['crash','live'],       rtp: 97.4, volatility: 'high',   minBet: 0.10, maxBet: 2000,thumb: 'https://picsum.photos/seed/g20/300/200', isNew: true },

  // New
  { id: 'g21', name: 'Space Odyssey',       provider: 'EKG Studios',category: 'new',     tags: ['space','sci-fi'],     rtp: 96.8, volatility: 'high',   minBet: 0.20, maxBet: 600, thumb: 'https://picsum.photos/seed/g21/300/200', isNew: true },
  { id: 'g22', name: 'Samurai\'s Honor',    provider: 'Pragmatic',  category: 'new',     tags: ['japan','samurai'],    rtp: 96.2, volatility: 'high',   minBet: 0.25, maxBet: 800, thumb: 'https://picsum.photos/seed/g22/300/200', isNew: true },
  { id: 'g23', name: 'Northern Lights',     provider: 'Play\'n GO', category: 'new',     tags: ['nordic','nature'],    rtp: 95.9, volatility: 'medium', minBet: 0.10, maxBet: 300, thumb: 'https://picsum.photos/seed/g23/300/200', isNew: true },
  { id: 'g24', name: 'Aztec Gold Rush',     provider: 'EKG Studios',category: 'new',     tags: ['aztec','treasure'],   rtp: 96.7, volatility: 'high',   minBet: 0.25, maxBet: 700, thumb: 'https://picsum.photos/seed/g24/300/200', isNew: true },
]

export const PROMOTIONS: Promotion[] = [
  {
    id: 'p1',
    title: 'Welcome Bonus',
    subtitle: '100% up to €1000 + 200 Free Spins',
    badge: 'NEW PLAYERS',
    badgeColor: 'bg-green-500',
    gradient: 'from-amber-900/80 to-amber-600/40',
    validUntil: '2026-12-31',
  },
  {
    id: 'p2',
    title: 'Weekend Reload',
    subtitle: '50% Reload Bonus every Friday up to €500',
    badge: 'WEEKLY',
    badgeColor: 'bg-blue-500',
    gradient: 'from-blue-900/80 to-blue-600/40',
    validUntil: '2026-12-31',
  },
  {
    id: 'p3',
    title: 'VIP Cashback',
    subtitle: 'Get up to 20% cashback on your losses',
    badge: 'VIP ONLY',
    badgeColor: 'bg-purple-500',
    gradient: 'from-purple-900/80 to-purple-600/40',
    validUntil: '2026-12-31',
  },
]

export const MOCK_USER: User = {
  id: 'u1',
  username: 'LuckyPlayer',
  email: 'player@example.com',
  balance: 1_240.50,
  bonusBalance: 350.00,
  currency: 'EUR',
  avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=LuckyPlayer',
  level: 14,
  xp: 3420,
  xpToNext: 5000,
  registeredAt: '2024-03-15',
  country: 'DE',
  vipTier: 'gold',
}

function randomDate(start: Date, end: Date) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString()
}

const txTypes = ['spin', 'win', 'deposit', 'withdrawal', 'bonus'] as const
const txStatuses = ['completed', 'completed', 'completed', 'pending', 'failed'] as const

export const TRANSACTIONS: Transaction[] = Array.from({ length: 60 }, (_, i) => {
  const type = txTypes[Math.floor(Math.random() * txTypes.length)]
  const game = GAMES[Math.floor(Math.random() * GAMES.length)]
  const isGameTx = type === 'spin' || type === 'win'
  return {
    id: `tx${i + 1}`,
    type,
    amount: parseFloat((Math.random() * (type === 'deposit' ? 500 : 200) + 0.5).toFixed(2)),
    currency: 'EUR',
    gameId:   isGameTx ? game.id   : undefined,
    gameName: isGameTx ? game.name : undefined,
    status: txStatuses[Math.floor(Math.random() * txStatuses.length)],
    createdAt: randomDate(new Date('2026-01-01'), new Date('2026-04-28')),
  }
}).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
