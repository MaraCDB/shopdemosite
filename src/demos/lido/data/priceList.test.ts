import { describe, expect, it } from 'vitest'
import { PRICE_PERIODS, buildPriceNote, buildPriceRows, formatEuro } from './priceList'

describe('priceList', () => {
  it('labels the three periods as in the price list', () => {
    expect(PRICE_PERIODS.map((period) => period.label)).toEqual(['Giugno e 1–15 settembre', 'Luglio', 'Agosto'])
  })

  it('builds one row per zone with prices from low to high season', () => {
    const rows = buildPriceRows()
    expect(rows.map((row) => row.zoneId)).toEqual(['prima-fila', 'centrali', 'ultime'])
    expect(rows.map((row) => row.prices.map((entry) => entry.price))).toEqual([
      [25, 32, 40],
      [20, 26, 32],
      [16, 20, 25],
    ])
  })

  it('keeps the periods in the same order in every row', () => {
    for (const row of buildPriceRows()) {
      expect(row.prices.map((entry) => entry.period)).toEqual(['low', 'mid', 'high'])
    }
  })

  it('builds the note with the single-sunbed discount and the sunbed-only prices', () => {
    expect(buildPriceNote()).toBe('Ombrellone + 1 lettino: 5 € in meno. Solo lettino: 8 / 10 / 12 €.')
  })

  it('formats an amount in euro', () => {
    expect(formatEuro(40)).toBe('40 €')
  })
})
