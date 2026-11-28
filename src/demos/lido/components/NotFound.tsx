import { Link } from '@tanstack/react-router'

/** Lido not-found body, rendered inside the layout Outlet so the shell appears once. */
export function LidoNotFound() {
  return (
    <section className="lido-section">
      <div className="lido-container">
        <h1 className="lido-title">Pagina non trovata</h1>
        <p>La pagina che cerchi non esiste o è stata spostata. Torna al lido e riparti da lì.</p>
        <Link to="/demo/lido" className="lido-btn">
          Torna alla home del Lido
        </Link>
      </div>
    </section>
  )
}
