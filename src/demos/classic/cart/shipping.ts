export const FREE_SHIPPING_THRESHOLD = 59
export const SHIPPING_COST = 6.9

export function getShippingCost(subtotal: number, isPickup = false): number {
  if (isPickup || subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return SHIPPING_COST
}
