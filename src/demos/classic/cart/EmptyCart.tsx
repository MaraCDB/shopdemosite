import { Link } from '@tanstack/react-router'

export function EmptyCart() {
  return (
    <div className="cart-empty">
      <h1 className="cart-title">Il carrello è vuoto</h1>
      <p>Non hai ancora aggiunto nessun prodotto.</p>
      <Link to="/demo/classic/products" className="btn">
        Vai ai prodotti
      </Link>
    </div>
  )
}

export function CartLoading() {
  return <div className="cart-loading" aria-hidden="true" />
}
