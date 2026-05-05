# EKG Casino Web

A modern, mobile-first player-facing casino SPA built with React 18, TypeScript, and Vite. Features a full game lobby, player account management, multi-skin theming, and simulated gameplay.

---

## Features

- **Game Lobby** — 24 games across 6 categories (Slots, Live Casino, Table Games, Jackpots, Crash, New) with real-time category filter and search
- **Simulated Gameplay** — Spin mechanics with real balance deduction, bet controls, and session profit tracking
- **Player Authentication** — Login / registration modal with localStorage persistence
- **Account Dashboard** — Balance overview, stats, recent activity
- **Transaction History** — Paginated history with type filters (spins, wins, deposits, withdrawals, bonuses)
- **Cashier** — Deposit and withdrawal flows with 4 payment methods and quick-amount presets
- **Promotions** — 6 bonus offers with wagering details
- **5 Switchable Skins** — Instant theme switching, persisted across sessions
- **Mobile-first** — Responsive grid, bottom navigation bar, horizontal scroll category filter

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build tool | Vite 6 |
| Routing | React Router v6 |
| Styling | Tailwind CSS 3 (CSS-variable skin tokens) |
| Icons | Lucide React |
| State | React Context (Auth + Theme) |
| Fonts | Inter, Playfair Display (Google Fonts) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
npm install
npm run dev
```

App runs at **http://localhost:5174**

### Build for Production

```bash
npm run build       # outputs to dist/
npm run preview     # serve the production build locally
```

---

## Demo Credentials

| Email | Password | Notes |
|-------|----------|-------|
| `player@casino.com` | `Player123!` | Standard player account |
| `demo@casino.com` | `Demo1234!` | Alternative demo account |

> Registration with any valid email also works and creates a fresh account with zero balance.

---

## Skin System

Five themes are available, switchable via the palette icon (🎨) in the header:

| Skin | Primary Color |
|------|--------------|
| Dark Gold *(default)* | `#d4af37` |
| Crimson Night | `#e53e3e` |
| Ocean Blue | `#0ea5e9` |
| Emerald | `#10b981` |
| Royal Purple | `#8b5cf6` |

Skins are implemented via CSS custom properties on `:root`. Tailwind tokens (`skin-bg`, `skin-primary`, `skin-card`, etc.) map to these variables. The active skin is persisted in `localStorage` under the key `ekg_skin`.

**Adding a new skin:** add an entry to both `skins[]` and `skinVars` in `src/data/skins.ts` — no other files need changes.

---

## Project Structure

```
src/
├── components/
│   ├── auth/          # AuthModal (login + register tabs)
│   ├── games/         # GameCard, CategoryFilter
│   ├── layout/        # Header, Footer, BottomNav, SkinPicker
│   └── ui/            # Button, Input, Modal, Badge
├── contexts/
│   ├── AuthContext.tsx   # Auth state, login/logout/register
│   └── ThemeContext.tsx  # Skin switching, CSS var injection
├── data/
│   ├── mockData.ts    # 24 games, 60 transactions, promotions, mock user
│   └── skins.ts       # Skin definitions and CSS variable maps
├── pages/
│   ├── account/       # AccountLayout, Overview, History, Deposits, Profile
│   ├── Lobby.tsx
│   ├── GamePlay.tsx
│   ├── Promotions.tsx
│   └── NotFound.tsx
├── types/
│   └── index.ts       # All TypeScript interfaces
├── App.tsx            # Router + layout shell
├── main.tsx           # Entry point, context providers
└── index.css          # Tailwind directives, default CSS vars, scrollbar styles
```

---

## Pages

| Route | Page | Auth required |
|-------|------|:---:|
| `/` | Game Lobby | No |
| `/game/:id` | Game Play | Yes |
| `/promotions` | Promotions | No |
| `/tournaments` | Tournaments (coming soon) | No |
| `/account` | Account Overview | Yes |
| `/account/history` | Transaction History | Yes |
| `/account/deposits` | Cashier (Deposit / Withdraw) | Yes |
| `/account/profile` | Profile & Settings | Yes |

---

## Game Categories

| Category | Count | Description |
|----------|------:|-------------|
| Slots | 6 | Classic and video slots |
| Live Casino | 4 | Real dealer streams (Evolution, Pragmatic) |
| Table Games | 4 | Blackjack, Roulette, Poker |
| Jackpots | 3 | Progressive jackpot slots |
| Crash | 3 | Aviator-style multiplier games |
| New | 4 | Recently added titles |

---

## Notes

- All gameplay is **simulated** — no real money, no real RNG backend. Spin outcomes are random (45% win rate, 0.5–4× multiplier on wins).
- Balance changes are stored in `localStorage` and reset on registration.
- The project has no backend — everything is mock data designed to be replaced with real API calls.
