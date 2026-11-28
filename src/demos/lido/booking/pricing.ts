import type { Period } from './season'

export type ZoneId = 'prima-fila' | 'centrali' | 'ultime'
export type SpotType = 'umbrella-2' | 'umbrella-1' | 'sunbed'

export const ZONES: readonly { id: ZoneId; label: string; rows: string; capacity: number }[] = [
  { id: 'prima-fila', label: 'Prima fila', rows: '1', capacity: 8 },
  { id: 'centrali', label: 'File centrali', rows: '2–3', capacity: 16 },
  { id: 'ultime', label: 'Ultime file', rows: '4–6', capacity: 24 },
]

export const SPOT_TYPES: readonly { id: SpotType; label: string }[] = [
  { id: 'umbrella-2', label: 'Ombrellone + 2 lettini' },
  { id: 'umbrella-1', label: 'Ombrellone + 1 lettino' },
  { id: 'sunbed', label: 'Solo lettino' },
]

const UMBRELLA_2_PRICES: Record<ZoneId, Record<Period, number>> = {
  'prima-fila': { low: 25, mid: 32, high: 40 },
  centrali: { low: 20, mid: 26, high: 32 },
  ultime: { low: 16, mid: 20, high: 25 },
}

const SUNBED_PRICES: Record<Period, number> = { low: 8, mid: 10, high: 12 }
const SINGLE_SUNBED_DISCOUNT = 5

/** Daily price in whole euros for a zone, spot type and period. */
export function priceFor(zone: ZoneId, spot: SpotType, period: Period): number {
  if (spot === 'sunbed') return SUNBED_PRICES[period]
  const umbrellaPrice = UMBRELLA_2_PRICES[zone][period]
  return spot === 'umbrella-1' ? umbrellaPrice - SINGLE_SUNBED_DISCOUNT : umbrellaPrice
}
