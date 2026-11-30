import { Link } from '@tanstack/react-router'
import { MessageCircle } from 'lucide-react'
import { TRIAL_MESSAGE, whatsappLink } from '../whatsapp'
import { Seal } from './Seal'

const NAV_ITEMS = [
  { hash: 'corsi', label: 'Corsi' },
  { hash: 'maestri', label: 'Maestri' },
  { hash: 'facebook', label: 'Facebook' },
  { hash: 'contatti', label: 'Contatti' },
]

/** Sticky Dojo Kizuna header: seal and name, section links (hidden below 768px) and the free trial WhatsApp button. */
export function Header() {
  return (
    <header className="karate-header">
      <div className="karate-header__inner">
        <Link to="/demo/karate" className="karate-header__brand" aria-label="Dojo Kizuna, home">
          <Seal size="sm" />
          <span className="karate-header__name">Dojo Kizuna</span>
        </Link>
        <nav className="karate-header__nav" aria-label="Principale">
          {NAV_ITEMS.map((item) => (
            <Link key={item.hash} to="/demo/karate" hash={item.hash} className="karate-header__link">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={whatsappLink(TRIAL_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="karate-btn karate-header__cta"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Prova gratis
        </a>
      </div>
    </header>
  )
}
