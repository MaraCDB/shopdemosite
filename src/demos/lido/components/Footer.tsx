import { Link } from '@tanstack/react-router'
import { DemoPrivacyNote } from '@/components/portfolio/DemoPrivacyNote'
import { lidoContact } from '../contact'
import { lidoHours, seasonLabel } from '../hours'

/** Lido footer: brand wordmark, opening hours, contacts, page links and the demo disclaimer. */
export function Footer() {
  return (
    <footer className="lido-footer">
      <div className="lido-container lido-footer__grid">
        <div>
          <p className="lido-footer__wordmark">Maredolce</p>
          <p className="lido-footer__tagline">RELAX BEACH FOOD &amp; DRINK</p>
        </div>
        <div>
          <h2 className="lido-footer__heading">Orari</h2>
          <p className="lido-footer__season">{seasonLabel}</p>
          <dl className="lido-footer__hours">
            {lidoHours.map((entry) => (
              <div key={entry.label} className="lido-footer__hours-row">
                <dt>{entry.label}</dt>
                <dd>{entry.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="lido-footer__heading">Contatti</h2>
          <address className="lido-footer__contacts">
            <span>{lidoContact.address}</span>
            <a href={lidoContact.phoneHref}>{lidoContact.phone}</a>
            <a href={`mailto:${lidoContact.email}`}>{lidoContact.email}</a>
          </address>
        </div>
        <div>
          <h2 className="lido-footer__heading">Il lido</h2>
          <ul className="lido-footer__links">
            <li>
              <Link to="/demo/lido/spiaggia">Spiaggia</Link>
            </li>
            <li>
              <Link to="/demo/lido/bar-ristorante">Bar &amp; Ristorante</Link>
            </li>
            <li>
              <Link to="/demo/lido/contatti">Contatti</Link>
            </li>
            <li>
              <Link to="/demo/lido/prenota" search={{}}>
                Prenota
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="lido-footer__disclaimer">
        Demo con dati fittizi. Le foto e il video sono generati con l&apos;intelligenza artificiale.
      </p>
      <DemoPrivacyNote />
    </footer>
  )
}
