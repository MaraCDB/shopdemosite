import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { dojoContact } from '../contact'
import { isOutsidePress } from '../menu'
import { TRIAL_MESSAGE, whatsappLink } from '../whatsapp'
import { Seal } from './Seal'

const NAV_ITEMS = [
  { hash: 'corsi', label: 'Corsi' },
  { hash: 'maestri', label: 'Maestri' },
  { hash: 'facebook', label: 'Facebook' },
  { hash: 'contatti', label: 'Contatti' },
]

const MOBILE_MENU_ID = 'karate-mobile-menu'

/** Sticky Dojo Kizuna header: seal and name, section links (menu button below 768px), call link and the free trial WhatsApp button. */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (isOutsidePress(headerRef.current, event.target)) setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsidePress)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header ref={headerRef} className="karate-header">
      <div className="karate-header__inner">
        <Link to="/demo/karate" className="karate-header__brand" aria-label="Dojo Kizuna, home" onClick={closeMenu}>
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
        <div className="karate-header__actions">
          <a
            href={dojoContact.phoneHref}
            className="karate-header__call"
            aria-label={`Chiama ${dojoContact.phone}`}
          >
            <Phone size={18} aria-hidden="true" />
            <span className="karate-header__call-label">Chiama</span>
          </a>
          <a
            href={whatsappLink(TRIAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="karate-btn karate-header__cta"
            aria-label="Prova gratis su WhatsApp"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span className="karate-header__cta-label">Prova gratis</span>
          </a>
          <button
            type="button"
            className="karate-header__menu-button"
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? 'Chiudi il menù' : 'Apri il menù'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id={MOBILE_MENU_ID} className="karate-header__menu" aria-label="Menù" hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.hash}
            to="/demo/karate"
            hash={item.hash}
            className="karate-header__menu-link"
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
