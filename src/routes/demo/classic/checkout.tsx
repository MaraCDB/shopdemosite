import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useCart } from '@/demos/classic/cart/CartContext'
import { useCartLines } from '@/demos/classic/cart/useCartLines'
import { CartLoading, EmptyCart } from '@/demos/classic/cart/EmptyCart'
import { getShippingCost } from '@/demos/classic/cart/shipping'
import { formatPrice } from '@/demos/classic/lib/formatPrice'

export const Route = createFileRoute('/demo/classic/checkout')({
  component: CheckoutPage,
})

type DeliveryMethod = 'shipping' | 'pickup'

interface Confirmation {
  customerName: string
  orderNumber: string
}

function generateOrderNumber(): string {
  return `SB-${String(Math.floor(Math.random() * 1_000_000)).padStart(6, '0')}`
}

function CheckoutPage() {
  const { subtotal, isLoaded, clear } = useCart()
  const lines = useCartLines()
  const [delivery, setDelivery] = useState<DeliveryMethod>('shipping')
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (confirmation) confirmationHeadingRef.current?.focus()
  }, [confirmation])

  if (confirmation) {
    return (
      <div className="wrap cart-page">
        <div className="cart-empty" role="status">
          <h1 ref={confirmationHeadingRef} tabIndex={-1} className="cart-title">
            Grazie, {confirmation.customerName}! Ordine n. {confirmation.orderNumber} ricevuto.
          </h1>
          <p>Questa è una demo: nessun pagamento è stato effettuato e nessun dato è stato inviato.</p>
          <Link to="/demo/classic" className="btn">
            Torna al negozio
          </Link>
        </div>
      </div>
    )
  }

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

  const isPickup = delivery === 'pickup'
  const shipping = getShippingCost(subtotal, isPickup)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fullName = String(new FormData(event.currentTarget).get('fullName') ?? '').trim()
    setConfirmation({ customerName: fullName, orderNumber: generateOrderNumber() })
    clear()
  }

  return (
    <div className="wrap cart-page">
      <h1 className="cart-title">Checkout</h1>
      <p className="checkout-note">Demo: nessun pagamento reale, nessun dato viene inviato.</p>
      <div className="cart-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Nome e cognome</span>
            <input
              name="fullName"
              type="text"
              autoComplete="name"
              pattern=".*\S.*"
              title="Inserisci il tuo nome"
              required
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Telefono (facoltativo)</span>
            <input name="phone" type="tel" autoComplete="tel" />
          </label>

          <fieldset className="field-group">
            <legend>Consegna</legend>
            <label className="radio">
              <input
                type="radio"
                name="delivery"
                value="shipping"
                checked={!isPickup}
                onChange={() => setDelivery('shipping')}
              />
              <span>Spedizione a domicilio</span>
            </label>
            <label className="radio">
              <input
                type="radio"
                name="delivery"
                value="pickup"
                checked={isPickup}
                onChange={() => setDelivery('pickup')}
              />
              <span>Ritiro in negozio (Stazione FS di Rovereto)</span>
            </label>
          </fieldset>

          {!isPickup && (
            <>
              <label className="field">
                <span>Indirizzo</span>
                <input name="address" type="text" autoComplete="street-address" required />
              </label>
              <div className="field-row">
                <label className="field">
                  <span>CAP</span>
                  <input
                    name="postalCode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    pattern="[0-9]{5}"
                    title="Cinque cifre"
                    required
                  />
                </label>
                <label className="field">
                  <span>Città</span>
                  <input name="city" type="text" autoComplete="address-level2" required />
                </label>
              </div>
            </>
          )}

          <button type="submit" className="btn checkout-form__submit">
            Conferma ordine
          </button>
        </form>

        <aside className="cart-summary" aria-label="Riepilogo ordine">
          <h2>Riepilogo</h2>
          <ul className="summary-items">
            {lines.map(({ product, quantity, lineTotal }) => (
              <li key={product.id}>
                <span>
                  {product.name} × {quantity}
                </span>
                <span>{formatPrice(lineTotal)}</span>
              </li>
            ))}
          </ul>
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
        </aside>
      </div>
    </div>
  )
}
