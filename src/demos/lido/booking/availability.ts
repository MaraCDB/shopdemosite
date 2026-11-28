import { ZONES } from './pricing'
import type { ZoneId } from './pricing'
import { isWeekend, periodOf } from './season'
import type { IsoDate, Period } from './season'

const BASE_OCCUPANCY: Record<Period, number> = { low: 0.35, mid: 0.6, high: 0.8 }
const WEEKEND_OCCUPANCY_BOOST = 0.15
const FRONT_ROW_OCCUPANCY_BOOST = 0.1
const FNV_OFFSET_BASIS = 0x811c9dc5
const FNV_PRIME = 0x01000193
const BOOKING_CODE_LENGTH = 6

/** FNV-1a 32 bit hash of a string, as an unsigned integer. */
export function hashString(value: string): number {
  let hash = FNV_OFFSET_BASIS
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), FNV_PRIME)
  }
  return hash >>> 0
}

/** Deterministic number of free spots in a zone on a date, from 0 to the zone capacity. */
export function freeSpots(date: IsoDate, zone: ZoneId): number {
  const capacity = ZONES.find((candidate) => candidate.id === zone)?.capacity ?? 0
  const dailyNoise = ((hashString(`${date}|${zone}`) % 21) - 10) / 100
  const occupancy =
    BASE_OCCUPANCY[periodOf(date)] +
    (isWeekend(date) ? WEEKEND_OCCUPANCY_BOOST : 0) +
    (zone === 'prima-fila' ? FRONT_ROW_OCCUPANCY_BOOST : 0) +
    dailyNoise
  return capacity - Math.round(capacity * Math.min(Math.max(occupancy, 0), 1))
}

/** Sum of the free spots of all zones on a date. */
export function totalFreeSpots(date: IsoDate): number {
  return ZONES.reduce((total, zone) => total + freeSpots(date, zone.id), 0)
}

/** Stable booking code like "MD-1A2B3C" derived from the booking details. */
export function bookingCode(parts: string[]): string {
  const hashSuffix = hashString(parts.join('|')).toString(36).toUpperCase().padStart(BOOKING_CODE_LENGTH, '0')
  return `MD-${hashSuffix.slice(-BOOKING_CODE_LENGTH)}`
}
