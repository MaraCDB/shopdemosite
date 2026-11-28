import { isFilled, isValidPhone } from './form'
import { formatDateIt, isBookable } from './season'
import type { IsoDate } from './season'

export const TABLE_TIMES: readonly string[] = ['12:30', '13:00', '13:30', '14:00']
export const MAX_PARTY_SIZE = 10
export const PARTY_SIZES: readonly number[] = Array.from({ length: MAX_PARTY_SIZE }, (_, index) => index + 1)

export type TableBookingField = 'date' | 'name' | 'phone'

export type TableBookingInput = {
  date: IsoDate
  name: string
  phone: string
  today: IsoDate
}

/** Lists the fields of a table request that are missing or not acceptable, in form order. */
export function findInvalidFields({ date, name, phone, today }: TableBookingInput): TableBookingField[] {
  const invalidFields: TableBookingField[] = []
  if (!date || !isBookable(date, today)) invalidFields.push('date')
  if (!isFilled(name)) invalidFields.push('name')
  if (!isValidPhone(phone)) invalidFields.push('phone')
  return invalidFields
}

/** Formats a party size in Italian: "1 persona", "4 persone". */
export function formatPartySize(partySize: number): string {
  return partySize === 1 ? '1 persona' : `${partySize} persone`
}

/** Builds the confirmation sentence shown after a valid table request. */
export function buildTableConfirmation(date: IsoDate, time: string, partySize: number): string {
  return `Tavolo per ${formatPartySize(partySize)}, ${formatDateIt(date)} alle ${time}.`
}
