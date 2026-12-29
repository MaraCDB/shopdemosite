import { MapPin, Clock } from 'lucide-react'
import { DemoPrivacyNote } from '@/components/portfolio/DemoPrivacyNote'

/** Nature footer with logo, address, opening hours and the demo disclaimer. */
export function Footer() {
  return (
    <footer className="nature-footer">
      <div className="nature-footer-inner">
        <div>
          <span className="nature-footer-logo">
            <img src="/resources/nature/logo.webp" width="320" height="251" alt="Nature — Bottega biologica" />
          </span>
          <p>
            Cibo curato, biologico e del territorio. Selezioniamo ogni giorno il
            meglio dai piccoli produttori locali.
          </p>
        </div>
        <div>
          <h2 className="nature-footer-label"><MapPin size={16} /> Dove siamo</h2>
          <p>Stazione FS di Rovereto<br />Piazzale Orsi, 38068 Rovereto (TN)</p>
        </div>
        <div>
          <h2 className="nature-footer-label"><Clock size={16} /> Orari</h2>
          <ul>
            <li>Mar – Sab: 8:30 – 19:00</li>
            <li>Domenica: 9:00 – 13:00</li>
            <li>Lunedì: Chiuso</li>
          </ul>
        </div>
      </div>
      <p className="nature-footer-disclaimer">
        © {new Date().getFullYear()} Bottega Nature — demo con dati fittizi. Le
        foto sono generate con l'intelligenza artificiale.
      </p>
      <DemoPrivacyNote />
    </footer>
  )
}
