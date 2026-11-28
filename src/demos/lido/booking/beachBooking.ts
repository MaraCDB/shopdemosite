import { freeSpots, bookingCode } from './availability'
import { isFilled, isValidPhone } from './form'
import { SPOT_TYPES, ZONES, priceFor } from './pricing'
import type { SpotType, ZoneId } from './pricing'
import { parseBookingSearch, resolveBookingStart } from './search'
import type { BookingSearch } from './search'
import {
  bookableRange,
  firstBookableDate,
  formatDateIt,
  isBookable,
  isInSeason,
  periodOf,
  seasonEnd,
} from './season'
import type { IsoDate } from './season'

export type BookingField = 'name' | 'phone'

export type BeachSelection = { date: IsoDate; zone?: ZoneId; spot: SpotType }
export type CompleteBeachSelection = BeachSelection & { zone: ZoneId }

export type ZoneOption = {
  id: ZoneId
  label: string
  rows: string
  freeSpotCount: number
  price: number
  isFull: boolean
}

export type SpotOption = { id: SpotType; label: string; price: number }

export type BookingConfirmation = {
  code: string
  name: string
  dateLabel: string
  zoneLabel: string
  spotLabel: string
  totalLabel: string
}

export const DEFAULT_SPOT: SpotType = 'umbrella-2'
export const DATE_ERROR_EMPTY = 'Scegli un giorno.'
export const DATE_ERROR_OUT_OF_RANGE = 'Scegli un giorno tra il 1° giugno e il 15 settembre, da oggi in poi.'
export const NAME_ERROR = 'Scrivi il tuo nome.'
export const PHONE_ERROR = 'Controlla il numero di telefono: servono da 6 a 13 cifre.'

export const SHORTCUT_COUNT = 4
const HEADLINE_SPOT: SpotType = 'umbrella-2'

/** Formats a price in whole euros, for example "€ 40". */
export function formatPrice(price: number): string {
  return `€ ${price}`
}

/** Formats the number of free spots, for example "3 posti liberi", or "Completo" when none is left. */
export function formatFreeSpots(freeSpotCount: number): string {
  if (freeSpotCount === 0) return 'Completo'
  return freeSpotCount === 1 ? '1 posto libero' : `${freeSpotCount} posti liberi`
}

/** Latest date the date field accepts: the season end of the chosen date when it lies beyond the first season. */
export function dateInputMax(date: IsoDate, today: IsoDate): IsoDate {
  const { max } = bookableRange(today)
  return date > max ? seasonEnd(Number(date.slice(0, 4))) : max
}

/** Error text for a date typed in the date field, or undefined when the date can be booked. */
export function dateError(value: string, today: IsoDate): string | undefined {
  if (value === '') return DATE_ERROR_EMPTY
  return isBookable(value, today) ? undefined : DATE_ERROR_OUT_OF_RANGE
}

/** Zone cards for a date, with free spots and the price of the headline spot type. */
export function zoneOptions(date: IsoDate): ZoneOption[] {
  const period = periodOf(date)
  return ZONES.map((zone) => {
    const freeSpotCount = freeSpots(date, zone.id)
    return {
      id: zone.id,
      label: zone.label,
      rows: zone.rows,
      freeSpotCount,
      price: priceFor(zone.id, HEADLINE_SPOT, period),
      isFull: freeSpotCount === 0,
    }
  })
}

/** Spot type options with their price for the date and zone. */
export function spotOptions(date: IsoDate, zone: ZoneId): SpotOption[] {
  const period = periodOf(date)
  return SPOT_TYPES.map((spot) => ({ id: spot.id, label: spot.label, price: priceFor(zone, spot.id, period) }))
}

/** Italian label of a zone with its rows, for example "File centrali (2–3)". */
export function zoneLabelWithRows(zone: ZoneId): string {
  const found = ZONES.find((candidate) => candidate.id === zone)
  return found ? `${found.label} (${found.rows})` : zone
}

/** Italian label of a spot type. */
export function spotLabel(spot: SpotType): string {
  return SPOT_TYPES.find((candidate) => candidate.id === spot)?.label ?? spot
}

/** Notice shown when a requested or selected zone is full on the chosen date. */
export function fullZoneNotice(zone: ZoneId): string {
  const label = ZONES.find((candidate) => candidate.id === zone)?.label ?? zone
  return `Nel giorno scelto la zona «${label}» è completa: scegline un'altra.`
}

/** Notice shown when today is outside the season and the page starts from the opening day. */
export function seasonOpeningNotice(today: IsoDate, adjusted: boolean): string | undefined {
  if (!adjusted || isInSeason(today)) return undefined
  const year = firstBookableDate(today).slice(0, 4)
  return `La stagione apre il 1° giugno ${year}: puoi già scegliere il tuo posto.`
}

/** Selection and notices the booking page starts from, given the URL search and today. The search is re-parsed so unvalidated values never reach the notices. */
export function buildStartState(
  search: BookingSearch,
  today: IsoDate,
): { selection: BeachSelection; seasonNotice?: string; zoneNotice?: string } {
  const validSearch = parseBookingSearch(search)
  const { date, zone, adjusted } = resolveBookingStart(validSearch, today)
  return {
    selection: { date, zone, spot: DEFAULT_SPOT },
    seasonNotice: seasonOpeningNotice(today, adjusted),
    zoneNotice: validSearch.zona !== undefined && zone === undefined ? fullZoneNotice(validSearch.zona) : undefined,
  }
}

/** Moves the selection to another date and deselects the zone when it is full on that date. */
export function changeDate(
  selection: BeachSelection,
  date: IsoDate,
): { selection: BeachSelection; clearedZone?: ZoneId } {
  const zoneIsFull = selection.zone !== undefined && freeSpots(date, selection.zone) === 0
  if (!zoneIsFull) return { selection: { ...selection, date } }
  return { selection: { ...selection, date, zone: undefined }, clearedZone: selection.zone }
}

/** True when the selection has a zone: steps 3 and 4 need one. */
export function hasZone(selection: BeachSelection): selection is CompleteBeachSelection {
  return selection.zone !== undefined
}

/** Total price in whole euros for a complete selection. */
export function totalPrice(selection: CompleteBeachSelection): number {
  return priceFor(selection.zone, selection.spot, periodOf(selection.date))
}

/** The fields of the summary step that are empty or invalid. */
export function findInvalidBookingFields(input: { name: string; phone: string }): BookingField[] {
  const invalidFields: BookingField[] = []
  if (!isFilled(input.name)) invalidFields.push('name')
  if (!isValidPhone(input.phone)) invalidFields.push('phone')
  return invalidFields
}

/** Frozen confirmation content for a submitted booking request. */
export function buildBookingConfirmation(selection: CompleteBeachSelection, name: string): BookingConfirmation {
  const trimmedName = name.trim()
  return {
    code: bookingCode([selection.date, selection.zone, selection.spot, trimmedName]),
    name: trimmedName,
    dateLabel: formatDateIt(selection.date),
    zoneLabel: zoneLabelWithRows(selection.zone),
    spotLabel: spotLabel(selection.spot),
    totalLabel: formatPrice(totalPrice(selection)),
  }
}
