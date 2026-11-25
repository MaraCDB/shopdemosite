import { useEffect, useState } from 'react'
import { scrollToSection } from '@/demos/osteria/scrollToSection'

/** Footer of the Osteria demo with address, opening hours, social links and legal notes. */
export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026)

  useEffect(() => setCurrentYear(new Date().getFullYear()), [])

  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <span className="logo">
              Hosteria<span>.</span>Demo
            </span>
            <p>
              Via Roma 1, 00100 Città (XX)
              <br />
              P.IVA 00000000000 · REA XX-0000000
            </p>
          </div>
          <div>
            <h4>Orari</h4>
            <ul>
              <li>Mar–Gio 12–14:30 · 19–23</li>
              <li>Ven–Sab 12–14:30 · 19–24</li>
              <li>Dom 12–15:30</li>
              <li>Lunedì chiuso</li>
            </ul>
          </div>
          <div>
            <h4>Seguici</h4>
            <ul>
              <li>Instagram @hosteriademo</li>
              <li>Facebook /hosteriademo</li>
              <li>info@esempio.it</li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {currentYear} Hosteria Demo. Demo con dati fittizi. Le foto sono generate con l'intelligenza artificiale.</span>
          <span>
            <a href="#top" onClick={scrollToSection}>Privacy</a> ·{' '}
            <a href="#top" onClick={scrollToSection}>Cookie</a> ·{' '}
            <a href="#top" onClick={scrollToSection}>Note legali</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
