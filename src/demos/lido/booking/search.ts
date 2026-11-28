import { z } from 'zod'
import { freeSpots } from './availability'
import type { ZoneId } from './pricing'
import { firstBookableDate, isBookable, isValidIsoDate } from './season'
import type { IsoDate } from './season'

export const bookingSearchSchema = z.object({
  data: z.string().refine(isValidIsoDate).optional().catch(undefined),
  zona: z.enum(['prima-fila', 'centrali', 'ultime']).optional().catch(undefined),
})

export type BookingSearch = { data?: IsoDate; zona?: ZoneId }

/** Parses the raw URL parameters, dropping every missing or invalid value. */
export function parseBookingSearch(raw: Record<string, unknown>): BookingSearch {
  const { data, zona } = bookingSearchSchema.parse(raw)
  return {
    ...(data !== undefined && { data }),
    ...(zona !== undefined && { zona }),
  }
}

/**
 * Resolves the date and zone the booking page starts from.
 * `adjusted` is true when the requested date was missing, invalid, out of season or in the past.
 * A zone with no free spots on the resolved date is dropped.
 */
export function resolveBookingStart(
  search: BookingSearch,
  today: IsoDate,
): { date: IsoDate; zone?: ZoneId; adjusted: boolean } {
  const requestedDate = search.data !== undefined && isBookable(search.data, today) ? search.data : undefined
  const date = requestedDate ?? firstBookableDate(today)
  const zone = search.zona !== undefined && freeSpots(date, search.zona) > 0 ? search.zona : undefined
  return { date, zone, adjusted: requestedDate === undefined }
}
