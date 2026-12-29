import { Link } from '@tanstack/react-router'
import { DemoPrivacyNote } from '@/components/portfolio/DemoPrivacyNote'
import { dojoContact } from '../contact'
import { Seal } from './Seal'

/** Dojo footer: name, fictitious contacts, demo disclaimer and copyright. */
export function Footer() {
  return (
    <footer className="karate-footer">
      <div className="karate-footer__inner">
        <div className="karate-footer__brand">
          <Seal size="sm" />
          <span className="karate-footer__name">Dojo Kizuna</span>
        </div>
        <address className="karate-footer__contacts">
          <span>{dojoContact.address}</span>
          <a href={dojoContact.phoneHref}>{dojoContact.phone}</a>
          <a href={`mailto:${dojoContact.email}`}>{dojoContact.email}</a>
          <Link to="/demo/karate/calendario" className="karate-footer__area">
            Calendario
          </Link>
          <Link to="/demo/karate/area" className="karate-footer__area">
            Area associazione
          </Link>
        </address>
        <DemoPrivacyNote />
        <div className="karate-footer__legal">
          <p>Demo con dati fittizi. Le foto sono generate con l&apos;intelligenza artificiale.</p>
          <p>© ASD Dojo Kizuna</p>
        </div>
      </div>
    </footer>
  )
}
