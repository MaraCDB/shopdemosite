import { useEffect, useState } from 'react'
import { Facebook, Instagram } from 'lucide-react'
import type { MouseEvent } from 'react'
import { scrollToSection } from '@/demos/osteria/scrollToSection'

const navigationItems = [
  { href: '#menu', label: 'Menù' },
  { href: '#prenota', label: 'Prenota' },
  { href: '#eventi', label: 'Eventi' },
  { href: '#location', label: 'Dove siamo' },
  { href: '#contatti', label: 'Contatti' },
]

/** Header of the Osteria demo: fixed left column with the navigation on desktop, hamburger drop-down menu on small screens. */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const openClass = isMenuOpen ? ' menu-open' : ''

  const goToSection = (event: MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false)
    scrollToSection(event)
  }

  return (
    <>
      <header className={`site-header${openClass}`}>
        <div className="wrap bar">
          <a className="logo" href="#top" onClick={goToSection}>
            <img src="/resources/osteria/logo.webp" alt="Hosteria Demo" width="240" height="128" />
          </a>
          <nav className="nav-inline" aria-label="Navigazione principale">
            {navigationItems.map((item) => (
              <a key={item.href} href={item.href} onClick={goToSection}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="social">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram aria-hidden="true" />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook aria-hidden="true" />
            </a>
          </div>
          <button
            className="burger"
            type="button"
            aria-label={isMenuOpen ? 'Chiudi il menu di navigazione' : 'Apri il menu di navigazione'}
            aria-expanded={isMenuOpen}
            aria-controls="drop"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i></i>
            <i></i>
            <i></i>
          </button>
        </div>
        <div className="drop" id="drop">
          <div className="wrap">
            <nav aria-label="Navigazione principale">
              {navigationItems.map((item) => (
                <a key={item.href} href={item.href} onClick={goToSection}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>
      <div className={`scrim${openClass}`} onClick={() => setIsMenuOpen(false)}></div>
    </>
  )
}
