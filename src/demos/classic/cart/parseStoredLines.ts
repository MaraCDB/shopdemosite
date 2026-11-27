import products from '../data/products'
import { normalizeQuantity } from './quantity'
import type { CartLine } from './CartContext'

const knownProductIds = new Set(products.map((product) => product.id))

/**
 * Parses the cart JSON saved in localStorage into valid cart lines. Lines with
 * an unknown product or a quantity that normalises to 0 are dropped, other
 * quantities are floored and capped at MAX_CART_QUANTITY. Invalid JSON yields
 * an empty cart.
 */
export function parseStoredLines(raw: string | null): Array<CartLine> {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((line: unknown): Array<CartLine> => {
      if (typeof line !== 'object' || line === null) return []
      const { productId, quantity } = line as Record<string, unknown>
      const normalizedQuantity = normalizeQuantity(quantity)
      if (
        typeof productId !== 'number' ||
        !knownProductIds.has(productId) ||
        normalizedQuantity === 0
      ) {
        return []
      }
      return [{ productId, quantity: normalizedQuantity }]
    })
  } catch {
    return []
  }
}
