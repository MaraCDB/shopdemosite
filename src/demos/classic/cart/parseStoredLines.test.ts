import { describe, expect, it } from 'vitest'
import products from '../data/products'
import { MAX_CART_QUANTITY } from './quantity'
import { parseStoredLines } from './parseStoredLines'

const knownProductId = products[0].id
const unknownProductId = Math.max(...products.map((product) => product.id)) + 1000

function store(...lines: Array<unknown>): string {
  return JSON.stringify(lines)
}

describe('parseStoredLines', () => {
  it('keeps a valid line', () => {
    expect(parseStoredLines(store({ productId: knownProductId, quantity: 3 }))).toEqual([
      { productId: knownProductId, quantity: 3 },
    ])
  })
  it('caps a stored quantity above the maximum', () => {
    expect(parseStoredLines(store({ productId: knownProductId, quantity: 150 }))).toEqual([
      { productId: knownProductId, quantity: MAX_CART_QUANTITY },
    ])
  })
  it('floors a stored decimal quantity', () => {
    expect(parseStoredLines(store({ productId: knownProductId, quantity: 2.5 }))).toEqual([
      { productId: knownProductId, quantity: 2 },
    ])
  })
  it('drops zero, string and negative quantities', () => {
    expect(
      parseStoredLines(
        store(
          { productId: knownProductId, quantity: 0 },
          { productId: knownProductId, quantity: '3' },
          { productId: knownProductId, quantity: -1 },
        ),
      ),
    ).toEqual([])
  })
  it('drops unknown products and non-object entries', () => {
    expect(
      parseStoredLines(store({ productId: unknownProductId, quantity: 1 }, null, 'x')),
    ).toEqual([])
  })
  it('returns an empty cart for missing or invalid JSON', () => {
    expect(parseStoredLines(null)).toEqual([])
    expect(parseStoredLines('{not json')).toEqual([])
    expect(parseStoredLines('{"productId":1}')).toEqual([])
  })
})
