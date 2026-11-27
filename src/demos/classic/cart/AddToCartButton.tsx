import { useEffect, useRef, useState } from 'react'
import { useCart } from '@/demos/classic/cart/CartContext'

const FEEDBACK_DURATION_MS = 1500

export function AddToCartButton({
  productId,
  productName,
  className = '',
}: {
  productId: number
  productName: string
  className?: string
}) {
  const { addItem } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  function handleClick() {
    addItem(productId)
    setJustAdded(true)
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setJustAdded(false), FEEDBACK_DURATION_MS)
  }

  return (
    <>
      <button
        type="button"
        className={`add-btn ${className}`.trim()}
        aria-label={`Aggiungi al carrello: ${productName}`}
        onClick={handleClick}
      >
        {justAdded ? 'Aggiunto ✓' : 'Aggiungi al carrello'}
      </button>
      <span className="sr-only" aria-live="polite">
        {justAdded ? `${productName} aggiunto al carrello` : ''}
      </span>
    </>
  )
}
