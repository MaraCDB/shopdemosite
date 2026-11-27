import { Link } from '@tanstack/react-router'
import { Facebook, Instagram, Twitter, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/demos/classic/cart/CartContext'

const NAV_ITEMS = [
  { to: '/demo/classic', label: 'Home', exact: true },
  { to: '/demo/classic/products', label: 'Prodotti', exact: false },
  { to: '/demo/classic/offers', label: 'Offerte', exact: false },
  { to: '/demo/classic/contact', label: 'Contatti', exact: false },
  { to: '/demo/classic/download', label: 'Download', exact: false },
] as const

const SOCIAL_LINKS = [
  { href: 'https://facebook.com', label: 'Facebook', Icon: Facebook },
  { href: 'https://instagram.com', label: 'Instagram', Icon: Instagram },
  { href: 'https://twitter.com', label: 'Twitter / X', Icon: Twitter },
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { itemCount } = useCart()

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/demo/classic" className="site-brand">
          Small<i>.</i>Business
        </Link>

        <nav className="site-nav" aria-label="Menu principale">
          {NAV_ITEMS.map(({ to, label, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact }}
              activeProps={{ className: 'is-active' }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="site-actions">
          <div className="site-social">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon size={19} strokeWidth={1.8} />
              </a>
            ))}
          </div>
          <Link
            to="/demo/classic/cart"
            className="cart"
            aria-label={
              itemCount > 0
                ? `Carrello, ${itemCount} ${itemCount === 1 ? 'articolo' : 'articoli'}`
                : 'Carrello'
            }
          >
            Carrello
            {itemCount > 0 && (
              <span className="cart__badge" aria-hidden="true">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Chiudi il menù' : 'Apri il menù'}
            aria-expanded={menuOpen}
            aria-controls="classic-mobile-menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="classic-mobile-menu" className="mobile-menu" aria-label="Menu mobile">
          {NAV_ITEMS.map(({ to, label, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact }}
              activeProps={{ className: 'is-active' }}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
