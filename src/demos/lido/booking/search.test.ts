import { describe, expect, it } from 'vitest'
import { freeSpots } from './availability'
import { parseBookingSearch, resolveBookingStart } from './search'
import { nextBookableDates } from './season'

describe('parseBookingSearch', () => {
  it('keeps valid parameters', () => {
    expect(parseBookingSearch({ data: '2027-07-13', zona: 'centrali' })).toEqual({ data: '2027-07-13', zona: 'centrali' })
  })

  it('drops invalid parameters without throwing', () => {
    expect(parseBookingSearch({ data: '2027-02-30', zona: 'vip' })).toEqual({})
    expect(parseBookingSearch({ data: 42 })).toEqual({})
    expect(parseBookingSearch({})).toEqual({})
  })

  it('keeps a valid parameter next to an invalid one', () => {
    expect(parseBookingSearch({ data: 'oggi', zona: 'ultime' })).toEqual({ zona: 'ultime' })
  })

  it('does not leave undefined keys', () => {
    expect(Object.keys(parseBookingSearch({ data: 42, zona: 'vip' }))).toEqual([])
  })
})

describe('resolveBookingStart', () => {
  it('starts from the next season when there is no date', () => {
    expect(resolveBookingStart({}, '2026-11-27')).toEqual({ date: '2027-06-01', zone: undefined, adjusted: true })
  })

  it('moves an out-of-season date to the first bookable date', () => {
    expect(resolveBookingStart({ data: '2027-05-20' }, '2026-11-27')).toEqual({
      date: '2027-06-01',
      zone: undefined,
      adjusted: true,
    })
  })

  it('keeps a bookable date and zone', () => {
    expect(resolveBookingStart({ data: '2027-07-13', zona: 'ultime' }, '2027-07-01')).toEqual({
      date: '2027-07-13',
      zone: 'ultime',
      adjusted: false,
    })
  })

  it('accepts a date in a future season', () => {
    expect(resolveBookingStart({ data: '2028-07-13' }, '2027-07-01')).toEqual({ date: '2028-07-13', adjusted: false })
  })

  it('drops a sold-out zone', () => {
    const soldOutDate = nextBookableDates('2027-08-01', 31).find((date) => freeSpots(date, 'prima-fila') === 0)
    expect(soldOutDate).toBeDefined()
    const result = resolveBookingStart({ data: soldOutDate, zona: 'prima-fila' }, '2027-07-01')
    expect(result.zone).toBeUndefined()
    expect(result.date).toBe(soldOutDate)
    expect(result.adjusted).toBe(false)
  })

  it('moves a past in-season date to today', () => {
    const result = resolveBookingStart({ data: '2027-07-02' }, '2027-07-10')
    expect(result.date).toBe('2027-07-10')
    expect(result.adjusted).toBe(true)
  })

  it('starts from today when the date parameter is a non-ISO string', () => {
    const result = resolveBookingStart(parseBookingSearch({ data: 'ieri' }), '2027-07-10')
    expect(result.date).toBe('2027-07-10')
    expect(result.adjusted).toBe(true)
  })

  it('starts from today when the date is past and out of season', () => {
    const result = resolveBookingStart({ data: '2026-12-25' }, '2027-07-10')
    expect(result.date).toBe('2027-07-10')
    expect(result.adjusted).toBe(true)
  })
})
