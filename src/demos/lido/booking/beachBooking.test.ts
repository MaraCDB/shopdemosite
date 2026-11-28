import { describe, expect, it } from 'vitest'
import { freeSpots } from './availability'
import {
  DATE_ERROR_EMPTY,
  DATE_ERROR_OUT_OF_RANGE,
  DEFAULT_SPOT,
  buildBookingConfirmation,
  buildStartState,
  changeDate,
  dateError,
  dateInputMax,
  findInvalidBookingFields,
  formatFreeSpots,
  formatPrice,
  fullZoneNotice,
  hasZone,
  seasonOpeningNotice,
  spotOptions,
  totalPrice,
  zoneLabelWithRows,
  zoneOptions,
} from './beachBooking'
import type { BookingSearch } from './search'

const OFF_SEASON_TODAY = '2027-01-15'
const IN_SEASON_TODAY = '2027-07-01'
const FRONT_ROW_FULL_DATE = '2027-07-31'
const FRONT_ROW_FREE_DATE = '2027-07-13'

describe('beachBooking fixtures', () => {
  it('rely on the deterministic availability', () => {
    expect(freeSpots(FRONT_ROW_FULL_DATE, 'prima-fila')).toBe(0)
    expect(freeSpots(FRONT_ROW_FREE_DATE, 'prima-fila')).toBeGreaterThan(0)
    expect(freeSpots(FRONT_ROW_FULL_DATE, 'centrali')).toBeGreaterThan(0)
  })
})

describe('formatting', () => {
  it('formats prices and free spots', () => {
    expect(formatPrice(40)).toBe('€ 40')
    expect(formatFreeSpots(0)).toBe('Completo')
    expect(formatFreeSpots(1)).toBe('1 posto libero')
    expect(formatFreeSpots(11)).toBe('11 posti liberi')
  })
})

describe('zoneOptions and spotOptions', () => {
  it('lists the three zones with the headline price and the full flag', () => {
    const options = zoneOptions(FRONT_ROW_FULL_DATE)
    expect(options.map((option) => option.id)).toEqual(['prima-fila', 'centrali', 'ultime'])
    expect(options[0]).toMatchObject({ freeSpotCount: 0, isFull: true, price: 32 })
    expect(options[1].isFull).toBe(false)
    expect(options[1].price).toBe(26)
  })

  it('prices every spot type for the date and zone', () => {
    expect(spotOptions('2027-08-10', 'prima-fila').map((option) => option.price)).toEqual([40, 35, 12])
    expect(spotOptions('2027-06-10', 'ultime').map((option) => option.price)).toEqual([16, 11, 8])
  })
})

describe('buildStartState', () => {
  it('starts from the first bookable date out of season, with the opening notice', () => {
    const start = buildStartState({}, OFF_SEASON_TODAY)
    expect(start.selection).toEqual({ date: '2027-06-01', zone: undefined, spot: DEFAULT_SPOT })
    expect(start.seasonNotice).toBe('La stagione apre il 1° giugno 2027: puoi già scegliere il tuo posto.')
    expect(start.zoneNotice).toBeUndefined()
  })

  it('shows no opening notice when today is in season', () => {
    expect(buildStartState({}, IN_SEASON_TODAY).seasonNotice).toBeUndefined()
    expect(buildStartState({ data: '2027-06-01' }, IN_SEASON_TODAY).seasonNotice).toBeUndefined()
  })

  it('shows no opening notice when the requested date was kept', () => {
    expect(buildStartState({ data: '2027-07-13' }, OFF_SEASON_TODAY).seasonNotice).toBeUndefined()
  })

  it('preselects a free requested zone', () => {
    const start = buildStartState({ data: FRONT_ROW_FREE_DATE, zona: 'ultime' }, OFF_SEASON_TODAY)
    expect(start.selection).toMatchObject({ date: FRONT_ROW_FREE_DATE, zone: 'ultime' })
    expect(start.zoneNotice).toBeUndefined()
  })

  it('drops a full requested zone and says so', () => {
    const start = buildStartState({ data: FRONT_ROW_FULL_DATE, zona: 'prima-fila' }, OFF_SEASON_TODAY)
    expect(start.selection.zone).toBeUndefined()
    expect(start.zoneNotice).toBe(fullZoneNotice('prima-fila'))
  })

  it('ignores an unvalidated zone string: no zone and no notice', () => {
    const rawSearch = { data: FRONT_ROW_FULL_DATE, zona: 'xyz' } as unknown as BookingSearch
    const start = buildStartState(rawSearch, OFF_SEASON_TODAY)
    expect(start.selection.zone).toBeUndefined()
    expect(start.zoneNotice).toBeUndefined()
  })

  it('ignores an impossible raw date together with an unvalidated zone', () => {
    const rawSearch = { data: '2027-02-30', zona: 'vip' } as unknown as BookingSearch
    const start = buildStartState(rawSearch, OFF_SEASON_TODAY)
    expect(start.selection).toEqual({ date: '2027-06-01', zone: undefined, spot: DEFAULT_SPOT })
    expect(start.zoneNotice).toBeUndefined()
  })
})

describe('changeDate', () => {
  it('keeps a zone that still has free spots', () => {
    const result = changeDate({ date: '2027-07-01', zone: 'centrali', spot: 'sunbed' }, FRONT_ROW_FULL_DATE)
    expect(result.selection).toEqual({ date: FRONT_ROW_FULL_DATE, zone: 'centrali', spot: 'sunbed' })
    expect(result.clearedZone).toBeUndefined()
  })

  it('deselects a zone that is full on the new date', () => {
    const result = changeDate({ date: FRONT_ROW_FREE_DATE, zone: 'prima-fila', spot: 'umbrella-1' }, FRONT_ROW_FULL_DATE)
    expect(result.selection).toEqual({ date: FRONT_ROW_FULL_DATE, zone: undefined, spot: 'umbrella-1' })
    expect(result.clearedZone).toBe('prima-fila')
  })

  it('changes the date when no zone was chosen', () => {
    const result = changeDate({ date: '2027-07-01', spot: DEFAULT_SPOT }, '2027-07-02')
    expect(result.selection.date).toBe('2027-07-02')
    expect(result.clearedZone).toBeUndefined()
  })
})

describe('hasZone', () => {
  it('is true only when a zone is selected', () => {
    expect(hasZone({ date: '2027-07-13', spot: DEFAULT_SPOT })).toBe(false)
    expect(hasZone({ date: '2027-07-13', zone: 'centrali', spot: DEFAULT_SPOT })).toBe(true)
  })
})

describe('date field', () => {
  it('extends the maximum to the season of a date chosen in a later year', () => {
    expect(dateInputMax('2027-07-13', OFF_SEASON_TODAY)).toBe('2027-09-15')
    expect(dateInputMax('2028-06-01', '2027-09-20')).toBe('2028-09-15')
    expect(dateInputMax('2028-07-01', '2027-07-01')).toBe('2028-09-15')
  })

  it('accepts bookable dates and rejects the others', () => {
    expect(dateError('2027-07-13', OFF_SEASON_TODAY)).toBeUndefined()
    expect(dateError('2027-05-31', OFF_SEASON_TODAY)).toBe(DATE_ERROR_OUT_OF_RANGE)
    expect(dateError('2027-09-16', OFF_SEASON_TODAY)).toBe(DATE_ERROR_OUT_OF_RANGE)
    expect(dateError('2027-06-20', '2027-07-01')).toBe(DATE_ERROR_OUT_OF_RANGE)
    expect(dateError('', OFF_SEASON_TODAY)).toBe(DATE_ERROR_EMPTY)
  })
})

describe('seasonOpeningNotice', () => {
  it('names the opening year, also after the end of the season', () => {
    expect(seasonOpeningNotice('2027-09-20', true)).toBe(
      'La stagione apre il 1° giugno 2028: puoi già scegliere il tuo posto.',
    )
    expect(seasonOpeningNotice('2027-09-20', false)).toBeUndefined()
  })
})

describe('summary', () => {
  const selection = { date: '2027-08-10', zone: 'prima-fila' as const, spot: 'umbrella-1' as const }

  it('totals the price for the zone, spot and period', () => {
    expect(totalPrice(selection)).toBe(35)
    expect(totalPrice({ ...selection, spot: 'sunbed' })).toBe(12)
  })

  it('flags empty names and invalid phones', () => {
    expect(findInvalidBookingFields({ name: 'Anna', phone: '+39 333 123 4567' })).toEqual([])
    expect(findInvalidBookingFields({ name: '   ', phone: 'abc' })).toEqual(['name', 'phone'])
    expect(findInvalidBookingFields({ name: 'Anna', phone: '12' })).toEqual(['phone'])
  })

  it('builds a stable confirmation from the trimmed name', () => {
    const confirmation = buildBookingConfirmation(selection, '  Anna  ')
    expect(confirmation).toEqual({
      code: buildBookingConfirmation(selection, 'Anna').code,
      name: 'Anna',
      dateLabel: 'martedì 10 agosto 2027',
      zoneLabel: 'Prima fila (1)',
      spotLabel: 'Ombrellone + 1 lettino',
      totalLabel: '€ 35',
    })
    expect(confirmation.code).toMatch(/^MD-[0-9A-Z]{6}$/)
    expect(buildBookingConfirmation({ ...selection, zone: 'ultime' }, 'Anna').code).not.toBe(confirmation.code)
  })

  it('labels zones with their rows', () => {
    expect(zoneLabelWithRows('centrali')).toBe('File centrali (2–3)')
  })
})
