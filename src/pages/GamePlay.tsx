import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft, Maximize2, Minimize2, RefreshCw,
  TrendingUp, TrendingDown, ExternalLink, AlertTriangle, Loader2,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { useAuth } from '../contexts/AuthContext'
import { GAMES } from '../data/mockData'
import { GAME_LAUNCH_URL, DOMAIN_ID } from '../config'

// ---------------------------------------------------------------------------
// GameLaunch iframe — full loader page served by EKG.App.GameLaunch
// ---------------------------------------------------------------------------
function GameLaunchFrame({ domainId, gameSlug, sessionToken, lang }: {
  domainId: number
  gameSlug: string
  sessionToken: string
  lang?: string
}) {
  const [status, setStatus] = useState<'loading' | 'loaded'>('loading')
  const src = `${GAME_LAUNCH_URL}/loader/${domainId}/${gameSlug}?sid=${encodeURIComponent(sessionToken)}&lang=${lang ?? 'en'}`

  return (
    <div className="bg-skin-card border border-skin-border rounded-2xl overflow-hidden flex flex-col">
      <div className="relative w-full" style={{ aspectRatio: '16/9', minHeight: 340 }}>
        {status === 'loading' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-skin-bg gap-3 z-10">
            <Loader2 size={36} className="text-skin-primary animate-spin" />
            <p className="text-skin-muted text-sm">Loading game…</p>
          </div>
        )}
        <iframe
          src={src}
          title="Game"
          allow="fullscreen; autoplay"
          className={`w-full h-full border-0 transition-opacity duration-300 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setStatus('loaded')}
        />
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Real-game iframe player
// ---------------------------------------------------------------------------
function RealGameFrame({ demoUrl, externalDemoUrl, gameName, provider }: {
  demoUrl: string
  externalDemoUrl?: string
  gameName: string
  provider: string
}) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'blocked'>('loading')
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // After the iframe fires `load`, give it 400 ms to paint something.
  // If the document is still empty (blocked by X-Frame-Options / CSP) we
  // can't read it cross-origin — we just show the game and trust the provider.
  function handleLoad() {
    setStatus('loaded')
  }

  function handleError() {
    setStatus('blocked')
  }

  return (
    <div className="bg-skin-card border border-skin-border rounded-2xl overflow-hidden flex flex-col">
      {/* Provider bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-skin-border bg-skin-surface/60">
        <div className="flex items-center gap-2">
          <span className="text-skin-muted text-xs">Powered by</span>
          <span className="text-skin-primary text-xs font-bold">{provider}</span>
          <Badge color="success" size="xs">FUN MODE</Badge>
        </div>
        <div className="flex items-center gap-2">
          {externalDemoUrl && (
            <a
              href={externalDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-skin-muted hover:text-skin-primary text-xs transition-colors"
              title="Open on provider site"
            >
              <ExternalLink size={13} /> Open in new tab
            </a>
          )}
        </div>
      </div>

      {/* Frame area */}
      <div className="relative w-full" style={{ aspectRatio: '16/9', minHeight: 340 }}>
        {status === 'loading' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-skin-bg gap-3 z-10">
            <Loader2 size={36} className="text-skin-primary animate-spin" />
            <p className="text-skin-muted text-sm">Loading {gameName}…</p>
            <p className="text-skin-muted text-xs">from {provider}</p>
          </div>
        )}

        {status === 'blocked' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-skin-bg gap-4 px-6 text-center z-10">
            <AlertTriangle size={40} className="text-amber-400" />
            <div>
              <p className="text-skin-text font-semibold mb-1">Game blocked by browser</p>
              <p className="text-skin-muted text-sm">
                {provider} prevents embedding from this domain.<br />
                Play the demo directly on their site:
              </p>
            </div>
            {externalDemoUrl && (
              <a href={externalDemoUrl} target="_blank" rel="noopener noreferrer">
                <Button size="md">
                  <ExternalLink size={15} /> Play on {provider} site
                </Button>
              </a>
            )}
          </div>
        )}

        <iframe
          ref={iframeRef}
          src={demoUrl}
          title={gameName}
          allow="fullscreen; autoplay"
          className={`w-full h-full border-0 transition-opacity duration-300 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
          onLoad={handleLoad}
          onError={handleError}
        />
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Simulated game (fallback for games without a real demoUrl)
// ---------------------------------------------------------------------------
function SimulatedGame({ game }: { game: typeof GAMES[0] }) {
  const { user, updateBalance } = useAuth()
  const [bet, setBet] = useState(game.minBet)
  const [spinning, setSpinning] = useState(false)
  const [lastResult, setLastResult] = useState<{ amount: number; win: boolean } | null>(null)
  const [sessionProfit, setSessionProfit] = useState(0)

  if (!user) return null

  async function spin() {
    if (!user || spinning || user.balance < bet) return
    setSpinning(true)
    updateBalance(-bet)
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800))
    const win = Math.random() < 0.45
    const winAmount = win ? parseFloat((bet * (0.5 + Math.random() * 4)).toFixed(2)) : 0
    if (win) updateBalance(winAmount)
    const net = win ? winAmount - bet : -bet
    setSessionProfit(p => parseFloat((p + net).toFixed(2)))
    setLastResult({ amount: win ? winAmount : bet, win })
    setSpinning(false)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
      {/* Fake reel display */}
      <div className="bg-skin-card border border-skin-border rounded-2xl overflow-hidden">
        <div className="relative bg-gradient-to-br from-skin-bg to-skin-card flex flex-col items-center justify-center min-h-[340px] sm:min-h-[460px]">
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'repeating-linear-gradient(45deg,var(--color-primary) 0,var(--color-primary) 1px,transparent 0,transparent 50%)',
            backgroundSize: '20px 20px',
          }} />
          <div className="relative text-center px-8">
            <div className="text-8xl mb-6 select-none">
              {spinning ? '🎰' : lastResult ? (lastResult.win ? '🎉' : '😔') : '♠'}
            </div>
            {spinning && (
              <div className="flex gap-3 justify-center text-4xl animate-bounce">
                <span>🍒</span><span>⭐</span><span>💎</span>
              </div>
            )}
            {!spinning && lastResult && (
              <div className={`text-2xl font-display font-bold ${lastResult.win ? 'text-skin-success' : 'text-skin-danger'}`}>
                {lastResult.win ? `+€${lastResult.amount.toFixed(2)}` : `-€${lastResult.amount.toFixed(2)}`}
              </div>
            )}
            <p className="text-skin-muted text-sm mt-2">{game.name}</p>
            <p className="text-skin-muted text-xs">{game.provider}</p>
            <Badge color="muted" size="xs">Simulated demo</Badge>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4">
        <div className="bg-skin-card border border-skin-border rounded-xl p-4">
          <p className="text-skin-muted text-xs mb-1">Balance</p>
          <p className="text-skin-text font-display font-bold text-2xl">€{user.balance.toFixed(2)}</p>
          <p className={`text-xs mt-1 flex items-center gap-1 ${sessionProfit >= 0 ? 'text-skin-success' : 'text-skin-danger'}`}>
            {sessionProfit >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            Session: {sessionProfit >= 0 ? '+' : ''}€{sessionProfit.toFixed(2)}
          </p>
        </div>

        <div className="bg-skin-card border border-skin-border rounded-xl p-4 space-y-4">
          <div>
            <label className="text-skin-muted text-xs mb-2 block">Bet Amount</label>
            <div className="flex items-center gap-2">
              <button onClick={() => setBet(b => Math.max(game.minBet, parseFloat((b / 2).toFixed(2))))}
                className="px-3 py-1.5 bg-skin-surface border border-skin-border rounded-lg text-skin-text text-sm hover:border-skin-primary transition-colors">½</button>
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-skin-muted text-sm">€</span>
                <input type="number" value={bet} min={game.minBet} max={Math.min(game.maxBet, user.balance)} step={game.minBet}
                  onChange={e => setBet(Math.max(game.minBet, Math.min(game.maxBet, parseFloat(e.target.value) || game.minBet)))}
                  className="w-full bg-skin-surface border border-skin-border rounded-lg pl-7 pr-3 py-2 text-sm text-skin-text focus:outline-none focus:border-skin-primary" />
              </div>
              <button onClick={() => setBet(b => Math.min(game.maxBet, user.balance, parseFloat((b * 2).toFixed(2))))}
                className="px-3 py-1.5 bg-skin-surface border border-skin-border rounded-lg text-skin-text text-sm hover:border-skin-primary transition-colors">2×</button>
            </div>
            <div className="flex gap-1.5 mt-2">
              {[game.minBet, 1, 5, 25, 100].filter(v => v <= Math.min(game.maxBet, user.balance)).map(v => (
                <button key={v} onClick={() => setBet(v)}
                  className={`flex-1 py-1 text-xs rounded-md transition-colors ${bet === v ? 'bg-skin-primary text-skin-bg' : 'bg-skin-surface text-skin-muted hover:text-skin-text border border-skin-border'}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <Button onClick={spin} loading={spinning} disabled={user.balance < bet} size="lg" className="w-full">
            {spinning ? 'Spinning…' : <><RefreshCw size={16} /> Spin</>}
          </Button>
          {user.balance < bet && <p className="text-xs text-skin-danger text-center">Insufficient balance</p>}
        </div>

        <div className="bg-skin-card border border-skin-border rounded-xl p-4 text-sm space-y-2">
          <div className="flex justify-between text-skin-muted"><span>Provider</span><span className="text-skin-text">{game.provider}</span></div>
          <div className="flex justify-between text-skin-muted"><span>RTP</span><span className="text-skin-text">{game.rtp}%</span></div>
          <div className="flex justify-between text-skin-muted"><span>Min Bet</span><span className="text-skin-text">€{game.minBet}</span></div>
          <div className="flex justify-between text-skin-muted"><span>Max Bet</span><span className="text-skin-text">€{game.maxBet}</span></div>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page shell
// ---------------------------------------------------------------------------
export function GamePlay() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const navigate = useNavigate()
  const game = GAMES.find(g => g.id === id)
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    if (!user) navigate('/')
  }, [user, navigate])

  if (!game || !user) return null

  const hasRealGame = Boolean(game.gameLaunchSlug || game.demoUrl || game.externalDemoUrl)

  return (
    <div className={fullscreen ? 'fixed inset-0 z-50 bg-skin-bg overflow-auto p-4' : 'max-w-5xl mx-auto px-4 py-6 pb-24 md:pb-6'}>
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <Link to="/" className="flex items-center gap-2 text-skin-muted hover:text-skin-text transition-colors text-sm">
          <ArrowLeft size={16} /> Back to Lobby
        </Link>
        <div className="flex items-center gap-3">
          <h1 className="text-skin-text font-display font-bold text-lg hidden sm:block">{game.name}</h1>
          <Badge color={game.volatility === 'high' ? 'danger' : game.volatility === 'medium' ? 'accent' : 'success'}>
            {game.volatility} vol
          </Badge>
          {hasRealGame && <Badge color="success">Real Game</Badge>}
          <button onClick={() => setFullscreen(f => !f)}
            className="p-2 rounded-lg text-skin-muted hover:text-skin-text hover:bg-skin-surface transition-colors">
            {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </div>

      {/* Content */}
      {game.gameLaunchSlug ? (
        <GameLaunchFrame
          domainId={DOMAIN_ID}
          gameSlug={game.gameLaunchSlug}
          sessionToken={user.sessionToken}
          lang="en"
        />
      ) : game.demoUrl ? (
        <RealGameFrame
          demoUrl={game.demoUrl}
          externalDemoUrl={game.externalDemoUrl}
          gameName={game.name}
          provider={game.provider}
        />
      ) : game.externalDemoUrl ? (
        /* Has external link but no embeddable URL (e.g. Quickspin) */
        <div className="bg-skin-card border border-skin-border rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-skin-border bg-skin-surface/60">
            <div className="flex items-center gap-2">
              <span className="text-skin-muted text-xs">Powered by</span>
              <span className="text-skin-primary text-xs font-bold">{game.provider}</span>
              <Badge color="success" size="xs">FUN MODE</Badge>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-6 px-6 text-center">
            <div className="text-7xl">🎰</div>
            <div>
              <h2 className="text-skin-text font-display font-bold text-2xl mb-2">{game.name}</h2>
              <p className="text-skin-primary font-semibold text-sm mb-1">{game.provider}</p>
              <p className="text-skin-muted text-sm max-w-sm">
                {game.provider} games cannot be embedded from external sites — their platform
                requires a direct operator integration. Play the demo for free on their official site:
              </p>
            </div>
            <a href={game.externalDemoUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg">
                <ExternalLink size={16} /> Play {game.name} Demo on {game.provider}
              </Button>
            </a>
            <div className="grid grid-cols-3 gap-4 text-center text-xs text-skin-muted pt-2">
              <div><p className="text-skin-text font-bold text-base">{game.rtp}%</p><p>RTP</p></div>
              <div><p className={`font-bold text-base ${game.volatility === 'high' ? 'text-skin-danger' : game.volatility === 'medium' ? 'text-amber-400' : 'text-skin-success'}`}>{game.volatility}</p><p>Volatility</p></div>
              <div><p className="text-skin-text font-bold text-base">€{game.minBet}</p><p>Min Bet</p></div>
            </div>
          </div>
        </div>
      ) : (
        <SimulatedGame game={game} />
      )}
    </div>
  )
}
