import { describe, expect, it } from 'vitest'
import { MAX_CART_QUANTITY, normalizeQuantity } from './quantity'

describe('normalizeQuantity', () => {
  it('keeps a valid integer', () => expect(normalizeQuantity(3)).toBe(3))
  it('floors decimals', () => expect(normalizeQuantity(2.7)).toBe(2))
  it('maps NaN, Infinity and non-numbers to 0', () => {
    expect(normalizeQuantity(Number.NaN)).toBe(0)
    expect(normalizeQuantity(Number.POSITIVE_INFINITY)).toBe(0)
    expect(normalizeQuantity('4')).toBe(0)
    expect(normalizeQuantity(null)).toBe(0)
  })
  it('maps negatives to 0', () => expect(normalizeQuantity(-2)).toBe(0))
  it('caps at MAX_CART_QUANTITY', () => expect(normalizeQuantity(150)).toBe(MAX_CART_QUANTITY))
})
