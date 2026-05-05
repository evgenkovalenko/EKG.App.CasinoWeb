import { Link } from 'react-router-dom'
import { Shield, Lock, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-skin-surface border-t border-skin-border mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md bg-skin-primary flex items-center justify-center text-skin-bg font-bold text-xs">EK</div>
              <span className="font-display font-bold text-skin-primary">EKG Casino</span>
            </div>
            <p className="text-skin-muted text-sm leading-relaxed">
              A premium online gaming destination with hundreds of games and industry-leading security.
            </p>
          </div>
          <div>
            <h4 className="text-skin-text font-semibold mb-3 text-sm">Games</h4>
            <ul className="space-y-2">
              {['Slots','Live Casino','Table Games','Jackpots','Crash Games'].map(g => (
                <li key={g}><Link to="/" className="text-skin-muted text-sm hover:text-skin-primary transition-colors">{g}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-skin-text font-semibold mb-3 text-sm">Support</h4>
            <ul className="space-y-2">
              {['Help Center','Live Chat','Responsible Gaming','FAQ','Contact Us'].map(g => (
                <li key={g}><a href="#" className="text-skin-muted text-sm hover:text-skin-primary transition-colors">{g}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-skin-text font-semibold mb-3 text-sm">Legal</h4>
            <ul className="space-y-2">
              {['Terms of Service','Privacy Policy','Cookie Policy','AML Policy','Responsible Gaming'].map(g => (
                <li key={g}><a href="#" className="text-skin-muted text-sm hover:text-skin-primary transition-colors">{g}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-skin-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-skin-muted text-xs">
            <span className="flex items-center gap-1.5"><Shield size={12} /> Licensed & Regulated</span>
            <span className="flex items-center gap-1.5"><Lock size={12} /> SSL Secured</span>
            <span className="flex items-center gap-1.5 text-skin-danger"><Heart size={12} /> 18+ Only</span>
          </div>
          <p className="text-skin-muted text-xs">© 2026 EKG Casino. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
