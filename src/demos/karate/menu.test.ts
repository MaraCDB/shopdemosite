import { describe, expect, it } from 'vitest'
import { isOutsidePress } from './menu'

const insideTarget = {} as Node
const outsideTarget = {} as Node
const container = { contains: (node: Node | null) => node === insideTarget }

describe('isOutsidePress', () => {
  it('reports a press outside the container', () => {
    expect(isOutsidePress(container, outsideTarget)).toBe(true)
  })

  it('ignores a press inside the container', () => {
    expect(isOutsidePress(container, insideTarget)).toBe(false)
  })

  it('treats a press without a target as outside', () => {
    expect(isOutsidePress(container, null)).toBe(true)
  })

  it('ignores presses while the container is not mounted', () => {
    expect(isOutsidePress(null, outsideTarget)).toBe(false)
  })
})
