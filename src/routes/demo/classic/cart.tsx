import { Link, createFileRoute } from '@tanstack/react-router'
import { useCart } from '@/demos/classic/cart/CartContext'
import { useCartLines } from '@/demos/classic/cart/useCartLines'
import { MAX_CART_QUANTITY } from '@/demos/classic/cart/quantity'
import { CartLoading, EmptyCart } from '@/demos/classic/cart/EmptyCart'
import { FREE_SHIPPING_THRESHOLD, getShippingCost } from '@/demos/classic/cart/shipping'
import { formatPrice } from '@/demos/classic/lib/formatPrice'

export const Route = createFileRoute('/demo/classic/cart')({
  component: CartPage,
})

function CartPage() {
  const { subtotal, isLoaded, setQuantity, removeItem } = useCart()
  const lines = useCartLines()

  if (!isLoaded) {
    return (
      <div className="wrap cart-page">
        <CartLoading />
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="wrap cart-page">
        <EmptyCart />
      </div>
    )
  }

  const shipping = getShippingCost(subtotal)

  return (
    <div className="wrap cart-page">
      <h1 className="cart-title">Il tuo carrello</h1>
      <div className="cart-layout">
        <ul className="cart-lines">
          {lines.map(({ product, quantity, unitPrice, lineTotal }) => (
            <li key={product.id} className="cart-line">
              <img
                className="cart-line__image"
                src={product.image}
                alt=""
                width={120}
                height={90}
                loading="lazy"
              />
              <div className="cart-line__body">
                <Link
                  to="/demo/classic/products/$productId"
                  params={{ productId: String(product.id) }}
                  className="cart-line__name"
                >
                  {product.name}
                </Link>
                <span className="cart-line__unit">
                  {formatPrice(unitPrice)}
                  {product.salePrice !== undefined && (
                    <small> (Prezzo originario: {formatPrice(product.price)})</small>
                  )}
                </span>
                <div className="cart-line__controls">
                  <div className="qty" role="group" aria-label={`Quantità: ${product.name}`}>
                    <button
                      type="button"
                      className="qty__btn"
                      aria-label={`Diminuisci quantità: ${product.name}`}
                      disabled={quantity <= 1}
                      onClick={() => setQuantity(product.id, quantity - 1)}
                    >
                      −
                    </button>
                    <span className="qty__value" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      className="qty__btn"
                      aria-label={`Aumenta quantità: ${product.name}`}
                      disabled={quantity >= MAX_CART_QUANTITY}
                      onClick={() => setQuantity(product.id, quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="link-btn"
                    aria-label={`Rimuovi: ${product.name}`}
                    onClick={() => removeItem(product.id)}
                  >
                    Rimuovi
                  </button>
                </div>
              </div>
              <span className="cart-line__total">{formatPrice(lineTotal)}</span>
            </li>
          ))}
        </ul>

        <aside className="cart-summary" aria-label="Riepilogo ordine">
          <h2>Riepilogo</h2>
          <dl>
            <div>
              <dt>Subtotale</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Spedizione</dt>
              <dd>{shipping === 0 ? 'Gratuita' : formatPrice(shipping)}</dd>
            </div>
            <div className="cart-summary__total">
              <dt>Totale</dt>
              <dd>{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>
          {shipping > 0 && (
            <p className="cart-summary__hint">
              Spedizione gratuita da {formatPrice(FREE_SHIPPING_THRESHOLD)}.
            </p>
          )}
          <Link to="/demo/classic/checkout" className="btn cart-summary__cta">
            Procedi al checkout
          </Link>
        </aside>
      </div>
    </div>
  )
}
