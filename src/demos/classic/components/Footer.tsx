import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react'
import { DemoPrivacyNote } from '@/components/portfolio/DemoPrivacyNote'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <h3 className="site-footer__name">Small Business</h3>
          <p>
            Prodotti e servizi di qualità per la nostra comunità. Qualità,
            cortesia e attenzione al cliente dal 2010.
          </p>
        </div>

        <div>
          <h3>Contatti</h3>
          <ul className="site-footer__contacts">
            <li>
              <MapPin size={16} />
              <span>Stazione FS di Rovereto<br />Piazzale Orsi, 38068 Rovereto (TN)</span>
            </li>
            <li>
              <Phone size={16} />
              <a href="tel:+15551234567">(555) 123-4567</a>
            </li>
            <li>
              <Mail size={16} />
              <a href="mailto:hello@smallbusiness.com">hello@smallbusiness.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h3>Orari</h3>
          <ul className="site-footer__hours">
            <li><span>Lun – Ven</span><span>9:00 – 18:00</span></li>
            <li><span>Sabato</span><span>10:00 – 16:00</span></li>
            <li><span>Domenica</span><span>Chiuso</span></li>
          </ul>
          <div className="site-footer__social">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={19} strokeWidth={1.8} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={19} strokeWidth={1.8} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">
              <Twitter size={19} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__legal">
        © {new Date().getFullYear()} Small Business. Tutti i diritti riservati. Demo con dati fittizi. Le foto sono
        generate con l'intelligenza artificiale.
        <DemoPrivacyNote />
      </div>
    </footer>
  )
}
