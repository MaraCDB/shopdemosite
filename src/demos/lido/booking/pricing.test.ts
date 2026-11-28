import { describe, expect, it } from 'vitest'
import { SPOT_TYPES, ZONES, priceFor } from './pricing'

describe('pricing', () => {
  it('prices the two-sunbed umbrella by zone and period', () => {
    expect(priceFor('prima-fila', 'umbrella-2', 'low')).toBe(25)
    expect(priceFor('prima-fila', 'umbrella-2', 'high')).toBe(40)
    expect(priceFor('centrali', 'umbrella-2', 'mid')).toBe(26)
    expect(priceFor('ultime', 'umbrella-2', 'high')).toBe(25)
  })

  it('takes five euros off the one-sunbed umbrella', () => {
    expect(priceFor('ultime', 'umbrella-1', 'low')).toBe(11)
    expect(priceFor('prima-fila', 'umbrella-1', 'high')).toBe(35)
  })

  it('prices the sunbed alone the same in every zone', () => {
    expect(priceFor('prima-fila', 'sunbed', 'high')).toBe(12)
    expect(priceFor('ultime', 'sunbed', 'low')).toBe(8)
    expect(priceFor('centrali', 'sunbed', 'mid')).toBe(10)
  })

  it('exposes zones and spot types', () => {
    expect(ZONES.map((zone) => zone.capacity)).toEqual([8, 16, 24])
    expect(ZONES.map((zone) => zone.id)).toEqual(['prima-fila', 'centrali', 'ultime'])
    expect(SPOT_TYPES.map((spot) => spot.id)).toEqual(['umbrella-2', 'umbrella-1', 'sunbed'])
  })
})
