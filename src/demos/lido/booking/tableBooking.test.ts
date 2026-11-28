import { describe, expect, it } from 'vitest'
import {
  PARTY_SIZES,
  TABLE_TIMES,
  buildTableConfirmation,
  findInvalidFields,
  formatPartySize,
} from './tableBooking'

const today = '2026-07-10'
const valid = { date: '2026-07-12', name: 'Giulia Rossi', phone: '+39 333 123 4567', today }

describe('findInvalidFields', () => {
  it('accepts a complete valid request', () => {
    expect(findInvalidFields(valid)).toEqual([])
  })

  it('rejects an invalid phone such as "abc"', () => {
    expect(findInvalidFields({ ...valid, phone: 'abc' })).toEqual(['phone'])
  })

  it('rejects a name made of spaces only', () => {
    expect(findInvalidFields({ ...valid, name: '   ' })).toEqual(['name'])
  })

  it('rejects an empty date, a past date and a date out of season', () => {
    expect(findInvalidFields({ ...valid, date: '' })).toEqual(['date'])
    expect(findInvalidFields({ ...valid, date: '2026-07-09' })).toEqual(['date'])
    expect(findInvalidFields({ ...valid, date: '2026-10-01' })).toEqual(['date'])
  })

  it('accepts today when it is in season', () => {
    expect(findInvalidFields({ ...valid, date: today })).toEqual([])
  })

  it('lists every invalid field in form order', () => {
    expect(findInvalidFields({ date: '', name: '', phone: '12', today })).toEqual(['date', 'name', 'phone'])
  })
})

describe('table booking options', () => {
  it('offers the four lunch times', () => {
    expect(TABLE_TIMES).toEqual(['12:30', '13:00', '13:30', '14:00'])
  })

  it('offers party sizes from 1 to 10', () => {
    expect(PARTY_SIZES[0]).toBe(1)
    expect(PARTY_SIZES).toHaveLength(10)
    expect(PARTY_SIZES[9]).toBe(10)
  })
})

describe('confirmation text', () => {
  it('uses the singular for one person', () => {
    expect(formatPartySize(1)).toBe('1 persona')
    expect(formatPartySize(4)).toBe('4 persone')
  })

  it('builds the sentence with the long Italian date, time and party size', () => {
    expect(buildTableConfirmation('2026-07-12', '13:00', 4)).toBe('Tavolo per 4 persone, domenica 12 luglio 2026 alle 13:00.')
  })
})
