import { Link } from '@tanstack/react-router'
import { useCallback, useEffect, useRef, useState } from 'react'

const panelLinks = [
  { to: '/demo/nature', label: 'Home', exact: true },
  { to: '/demo/nature/prodotti', label: 'Prodotti', exact: false },
  { to: '/demo/nature/ordina', label: 'Ordina', exact: false },
  { to: '/demo/nature/marchi', label: 'Marchi', exact: false },
  { to: '/demo/nature/storia', label: 'La nostra storia', exact: false },
  { to: '/demo/nature/contatti', label: 'Contatti', exact: false },
] as const

const FOCUSABLE_SELECTOR = 'a[href], button'

/** Side rail (top bar on mobile) with the hamburger button and the sliding menu panel. */
export function Rail() {
  const [isOpen, setIsOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const closePanel = useCallback(() => {
    setIsOpen(false)
    burgerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const panel = panelRef.current
    if (!panel) return
    panel.querySelector<HTMLElement>('a')?.focus()
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePanel()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousBodyOverflow
    }
  }, [isOpen, closePanel])

  return (
    <header className="nature-rail">
      <Link to="/demo/nature" className="nature-rail-home" aria-label="Nature, Bottega biologica: home">
        <img
          className="nature-rail-mark"
          src="/resources/nature/logo-mark.webp"
          width="160"
          height="160"
          alt=""
          loading="lazy"
        />
        <img
          className="nature-rail-logo"
          src="/resources/nature/logo.webp"
          width="320"
          height="251"
          alt=""
          loading="lazy"
        />
      </Link>
      <button
        ref={burgerRef}
        type="button"
        className="nature-burger"
        aria-label="Menù"
        aria-expanded={isOpen}
        aria-controls="nature-panel"
        onClick={() => (isOpen ? closePanel() : setIsOpen(true))}
      >
        <span className="nature-burger-lines" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="nature-burger-text" aria-hidden="true">
          Menù
        </span>
      </button>
      <span className="nature-rail-label" aria-hidden="true">
        Bottega biologica
      </span>
      {isOpen && <div className="nature-scrim" aria-hidden="true" onClick={closePanel} />}
      <div
        id="nature-panel"
        ref={panelRef}
        className="nature-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Menù"
        hidden={!isOpen}
      >
        <button type="button" className="nature-panel-close" aria-label="Chiudi il menù" onClick={closePanel}>
          ×
        </button>
        <nav className="nature-panel-nav" aria-label="Menù principale">
          <div className="nature-panel-links">
            {panelLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="nature-panel-link"
                activeProps={{ className: 'is-active' }}
                activeOptions={{ exact: link.exact }}
                onClick={closePanel}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="nature-panel-info">
            <p>
              Stazione FS di Rovereto
              <br />
              Piazzale Orsi, 38068 Rovereto (TN)
            </p>
            <p>
              Mar – Sab: 8:30 – 19:00
              <br />
              Domenica: 9:00 – 13:00
              <br />
              Lunedì: Chiuso
            </p>
            <Link to="/" className="nature-panel-demos" onClick={closePanel}>
              Tutte le demo
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
