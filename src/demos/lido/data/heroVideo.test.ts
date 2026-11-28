import { describe, expect, it } from 'vitest'
import { getHeroVideoToggleLabel } from './heroVideo'

describe('getHeroVideoToggleLabel', () => {
  it('offers to pause while the video plays', () => {
    expect(getHeroVideoToggleLabel(false)).toBe('Metti in pausa il video')
  })

  it('offers to play while the video is paused', () => {
    expect(getHeroVideoToggleLabel(true)).toBe('Riproduci il video')
  })
})
