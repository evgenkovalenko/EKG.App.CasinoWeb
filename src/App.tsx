import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { BottomNav } from './components/layout/BottomNav'
import { AuthModal } from './components/auth/AuthModal'
import { Lobby } from './pages/Lobby'
import { GamePlay } from './pages/GamePlay'
import { Promotions } from './pages/Promotions'
import { AccountLayout } from './pages/account/AccountLayout'
import { Overview } from './pages/account/Overview'
import { History } from './pages/account/History'
import { Deposits } from './pages/account/Deposits'
import { Profile } from './pages/account/Profile'
import { NotFound } from './pages/NotFound'

function Tournaments() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 pb-24 md:pb-16 text-center">
      <div className="text-7xl mb-4">🏆</div>
      <h1 className="font-display text-3xl font-bold text-skin-text mb-2">Tournaments</h1>
      <p className="text-skin-muted">Exciting slot tournaments coming soon. Stay tuned!</p>
    </div>
  )
}

export default function App() {
  const [authOpen, setAuthOpen] = useState(false)
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login')

  function openAuth(tab: 'login' | 'register' = 'login') {
    setAuthTab(tab)
    setAuthOpen(true)
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-skin-bg text-skin-text font-body">
        <Header onAuthOpen={openAuth} />

        <main className="flex-1">
          <Routes>
            <Route path="/"            element={<Lobby onAuthRequired={() => openAuth('register')} />} />
            <Route path="/game/:id"    element={<GamePlay />} />
            <Route path="/promotions"  element={<Promotions onAuthRequired={() => openAuth('register')} />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/account"     element={<AccountLayout />}>
              <Route index          element={<Overview />} />
              <Route path="history" element={<History />} />
              <Route path="deposits"element={<Deposits />} />
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <BottomNav onAuthOpen={() => openAuth('login')} />

        <AuthModal
          open={authOpen}
          onClose={() => setAuthOpen(false)}
          initialTab={authTab}
        />
      </div>
    </BrowserRouter>
  )
}
