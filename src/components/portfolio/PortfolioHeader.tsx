import { contactMailto, personalSiteUrl } from './contact'

/** Header shared by the demo home and its privacy page; `isDemoHome` marks "Siti demo" as the current page. */
export function PortfolioHeader({ isDemoHome = false }: { isDemoHome?: boolean }) {
  return (
    <header className="comic-header">
      <div className="comic-container comic-header__inner">
        <a href={personalSiteUrl} className="comic-header__brand">
          <span className="comic-header__name">Mara Melchiori</span>
          <span className="comic-header__tagline">Supporto digitale per piccole attività</span>
        </a>
        <nav aria-label="Menu principale">
          <ul className="comic-header__menu">
            <li>
              <a href={personalSiteUrl} className="comic-header__link">Home</a>
            </li>
            <li>
              <a href="/" aria-current={isDemoHome ? 'page' : undefined} className="comic-header__link">Siti demo</a>
            </li>
            <li>
              <a href={contactMailto} className="comic-header__link">Contatti</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
