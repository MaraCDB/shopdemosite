import { useEffect, useState } from 'react'

/** Header of the Essential demo with mobile menu toggle and compact-on-scroll state. */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={isScrolled ? 'header header--scrolled' : 'header'} id="header">
      <div className="container header__inner">
        <a href="#" className="header__brand">
          <img
            className="header__logo"
            src="/resources/essential/logo.webp"
            alt="Studio Aurora – Consulenza fiscale e contabile"
            width={802}
            height={169}
          />
        </a>
        <nav
          className={isMenuOpen ? 'header__nav header__nav--open' : 'header__nav'}
          id="nav"
          aria-label="Navigazione principale"
        >
          <ul className="header__menu">
            <li><a href="#servizi" className="header__link" onClick={closeMenu}>Servizi</a></li>
            <li><a href="#metodo" className="header__link" onClick={closeMenu}>Come lavoriamo</a></li>
            <li><a href="#lo-studio" className="header__link" onClick={closeMenu}>Lo studio</a></li>
            <li><a href="#zone" className="header__link" onClick={closeMenu}>Dove siamo</a></li>
            <li>
              <a href="#contatti" className="header__link header__link--cta" onClick={closeMenu}>
                Contattaci
              </a>
            </li>
          </ul>
        </nav>
        <button
          className="header__toggle"
          id="menu-toggle"
          aria-label="Apri menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
