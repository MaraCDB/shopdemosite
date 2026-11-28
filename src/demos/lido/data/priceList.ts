import { SPOT_TYPES, ZONES, priceFor } from '../booking/pricing'
import type { SpotType, ZoneId } from '../booking/pricing'
import type { Period } from '../booking/season'

export const PRICE_PERIODS: readonly { id: Period; label: string }[] = [
  { id: 'low', label: 'Giugno e 1–15 settembre' },
  { id: 'mid', label: 'Luglio' },
  { id: 'high', label: 'Agosto' },
]

export type PriceRow = {
  zoneId: ZoneId
  label: string
  rows: string
  prices: { period: Period; price: number }[]
}

const REFERENCE_ZONE: ZoneId = ZONES[0].id
const REFERENCE_PERIOD: Period = PRICE_PERIODS[0].id
const PRICE_SPOT: SpotType = SPOT_TYPES[0].id

/** Formats a whole-euro amount as "40 €". */
export function formatEuro(amount: number): string {
  return `${amount} €`
}

/** Builds one price row per zone with the two-sunbed umbrella price for every period. */
export function buildPriceRows(): PriceRow[] {
  return ZONES.map((zone) => ({
    zoneId: zone.id,
    label: zone.label,
    rows: zone.rows,
    prices: PRICE_PERIODS.map(({ id }) => ({ period: id, price: priceFor(zone.id, PRICE_SPOT, id) })),
  }))
}

/** Builds the note under the price table: single-sunbed discount and sunbed-only prices. */
export function buildPriceNote(): string {
  const discount =
    priceFor(REFERENCE_ZONE, 'umbrella-2', REFERENCE_PERIOD) - priceFor(REFERENCE_ZONE, 'umbrella-1', REFERENCE_PERIOD)
  const sunbedPrices = PRICE_PERIODS.map(({ id }) => priceFor(REFERENCE_ZONE, 'sunbed', id)).join(' / ')
  return `Ombrellone + 1 lettino: ${discount} € in meno. Solo lettino: ${sunbedPrices} €.`
}
