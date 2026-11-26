import { Link } from '@tanstack/react-router'

/** Nature not-found body, rendered inside the layout Outlet so the shell appears once. */
export function NatureNotFound() {
  return (
    <div className="nature-products nature-notfound">
      <h1 className="nature-products-title">Pagina non trovata</h1>
      <p className="nature-products-intro">
        La pagina che cerchi non esiste o è stata spostata. Torna alla bottega e scegli da lì.
      </p>
      <Link to="/demo/nature" className="nature-notfound-link">
        Torna alla home di Nature
      </Link>
    </div>
  )
}
