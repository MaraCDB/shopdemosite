import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Link, useLocation } from '@tanstack/react-router'

const BAR_RESTAURANT_PATH = '/demo/lido/bar-ristorante'
const NAV_PANEL_ID = 'lido-nav-panel'

/** Sticky Lido header: logo, page links (a keyboard-accessible panel below 820px) and a booking button that depends on the current page. */
export function Header() {
  const pathname = useLocation({ select: (location) => location.pathname })
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const isBarRestaurantPage = pathname.replace(/\/$/, '') === BAR_RESTAURANT_PATH

  useEffect(() => {
    setIsPanelOpen(false)
  }, [pathname])

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isPanelOpen) {
      setIsPanelOpen(false)
      toggleButtonRef.current?.focus()
    }
  }

  return (
    <header className="lido-header" onKeyDown={handleKeyDown}>
      <div className="lido-header__inner">
        <Link to="/demo/lido" className="lido-header__logo" aria-label="Lido Maredolce, home">
          <img src="/resources/lido/logo-600.webp" width="600" height="184" alt="" />
        </Link>
        {isBarRestaurantPage ? (
          <a href="#tavolo" className="lido-btn lido-header__cta">
            <span>
              Prenota<span className="lido-header__cta-extra"> un tavolo</span>
            </span>
          </a>
        ) : (
          <Link to="/demo/lido/prenota" search={{}} className="lido-btn lido-header__cta">
            Prenota
          </Link>
        )}
        <button
          ref={toggleButtonRef}
          type="button"
          className="lido-header__toggle"
          aria-expanded={isPanelOpen}
          aria-controls={NAV_PANEL_ID}
          onClick={() => setIsPanelOpen((current) => !current)}
        >
          <span className="lido-header__toggle-label">{isPanelOpen ? 'Chiudi' : 'Menu'}</span>
          <span className="lido-header__toggle-bars" aria-hidden="true" />
        </button>
        <nav id={NAV_PANEL_ID} className="lido-header__nav" data-open={isPanelOpen} aria-label="Principale">
          <Link to="/demo/lido/spiaggia" className="lido-header__link">
            Spiaggia
          </Link>
          <Link to="/demo/lido/bar-ristorante" className="lido-header__link">
            Bar &amp; Ristorante
          </Link>
          <Link to="/demo/lido/contatti" className="lido-header__link">
            Contatti
          </Link>
        </nav>
      </div>
    </header>
  )
}
