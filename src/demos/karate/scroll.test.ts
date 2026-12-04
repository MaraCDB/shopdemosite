import { describe, expect, it } from 'vitest'
import { BACK_TO_TOP_THRESHOLD, isBackToTopVisible, scrollBehaviorFor } from './scroll'

describe('isBackToTopVisible', () => {
  it('hides the arrow at the top and up to the threshold', () => {
    expect(isBackToTopVisible(0)).toBe(false)
    expect(isBackToTopVisible(BACK_TO_TOP_THRESHOLD)).toBe(false)
  })

  it('shows the arrow past the threshold', () => {
    expect(isBackToTopVisible(BACK_TO_TOP_THRESHOLD + 1)).toBe(true)
  })
})

describe('scrollBehaviorFor', () => {
  it('scrolls smoothly by default', () => {
    expect(scrollBehaviorFor(false)).toBe('smooth')
  })

  it('jumps instantly with reduced motion', () => {
    expect(scrollBehaviorFor(true)).toBe('auto')
  })
})
