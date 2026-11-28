import { describe, expect, it } from 'vitest'
import { nextTabIndex } from './tabNavigation'

describe('nextTabIndex', () => {
  it('moves right and wraps from the last tab to the first', () => {
    expect(nextTabIndex(0, 4, 'ArrowRight')).toBe(1)
    expect(nextTabIndex(3, 4, 'ArrowRight')).toBe(0)
  })

  it('moves left and wraps from the first tab to the last', () => {
    expect(nextTabIndex(2, 4, 'ArrowLeft')).toBe(1)
    expect(nextTabIndex(0, 4, 'ArrowLeft')).toBe(3)
  })

  it('jumps to the first and last tab with Home and End', () => {
    expect(nextTabIndex(2, 4, 'Home')).toBe(0)
    expect(nextTabIndex(1, 4, 'End')).toBe(3)
  })

  it('ignores other keys', () => {
    expect(nextTabIndex(1, 4, 'Enter')).toBeUndefined()
    expect(nextTabIndex(1, 4, 'ArrowDown')).toBeUndefined()
  })
})
