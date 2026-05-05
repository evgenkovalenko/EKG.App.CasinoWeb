# EKG Casino Web — Claude Instructions

## Project
Player-facing casino SPA. React 18 + TypeScript + Vite + Tailwind CSS + React Router v6.

## Commands
```
npm run dev      # dev server → http://localhost:5174
npm run build    # type-check + production build
```

## Architecture

### Theming (skin system)
All colors are CSS variables on `:root` — never hardcode colors. Use `text-skin-*`, `bg-skin-*`, `border-skin-*` Tailwind tokens. To add a skin: add entry to `src/data/skins.ts` (both `skins[]` and `skinVars`).

### Auth
`useAuth()` from `src/contexts/AuthContext.tsx`. `user` is null when logged out. Account routes (`/account/*`) redirect to `/` when unauthenticated — enforce via `<Navigate>` in the layout, not in individual pages.

### Data
All mock data lives in `src/data/mockData.ts` — `GAMES`, `TRANSACTIONS`, `PROMOTIONS`, `MOCK_USER`. No real backend; balance mutations go through `updateBalance(delta)` from `useAuth()`.

### Adding a page
1. Create `src/pages/MyPage.tsx`
2. Add `<Route>` in `src/App.tsx`
3. Add nav link to `Header.tsx` (desktop) and `BottomNav.tsx` (mobile) if it's a top-level page

### Component conventions
- UI primitives: `Button`, `Input`, `Modal`, `Badge` in `src/components/ui/`
- `Button` variant prop: `primary` | `outline` | `ghost` | `danger`
- `Modal` handles body scroll lock and backdrop click
- Use `clsx` for conditional classNames

## Key files
| File | Purpose |
|------|---------|
| `src/data/skins.ts` | Skin definitions + CSS variable maps |
| `src/contexts/ThemeContext.tsx` | Skin state + CSS var injection |
| `src/contexts/AuthContext.tsx` | Auth state, login/register/logout |
| `src/data/mockData.ts` | All mock data |
| `src/types/index.ts` | All TypeScript interfaces |
| `tailwind.config.js` | `skin-*` token definitions |
| `src/index.css` | Default CSS vars + Tailwind directives |

## Demo credentials
- `player@casino.com` / `Player123!`
- `demo@casino.com` / `Demo1234!`

## Mobile
The app is mobile-first. `BottomNav` is shown on `< md` screens; `Header` nav links are hidden on mobile. Always add `pb-24 md:pb-6` to page root divs so content isn't hidden behind the bottom nav.
