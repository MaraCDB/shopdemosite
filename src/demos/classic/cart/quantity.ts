/** Highest quantity a single cart line can hold. */
export const MAX_CART_QUANTITY = 99

/**
 * Coerces any value into a valid cart quantity: non-finite or non-number
 * values and negatives become 0, decimals are floored, and the result is
 * capped at MAX_CART_QUANTITY.
 */
export function normalizeQuantity(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0
  return Math.min(Math.max(Math.floor(value), 0), MAX_CART_QUANTITY)
}
