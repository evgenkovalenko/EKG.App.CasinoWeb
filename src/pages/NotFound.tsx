import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl font-display font-black text-skin-primary opacity-20 select-none">404</div>
      <h1 className="font-display text-3xl font-bold text-skin-text mt-4">Page Not Found</h1>
      <p className="text-skin-muted mt-2 mb-8">Looks like this card has been folded.</p>
      <Button as={Link} to="/">
        <Home size={16} /> Back to Lobby
      </Button>
    </div>
  )
}
