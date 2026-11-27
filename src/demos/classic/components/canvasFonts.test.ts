import { describe, expect, it } from 'vitest'
import { loadCanvasFonts } from './canvasFonts'

describe('loadCanvasFonts', () => {
  it('loads every spec', async () => {
    const loadedSpecs: Array<string> = []
    const fakeFontSet = {
      load: (spec: string) => {
        loadedSpecs.push(spec)
        return Promise.resolve([])
      },
    }
    const specs = ['italic 600 48px "Classic Cormorant"', '16px "Classic Jost"']
    await loadCanvasFonts(specs, fakeFontSet)
    expect(loadedSpecs).toEqual(specs)
  })

  it('resolves when a font fails', async () => {
    const fakeFontSet = {
      load: () => Promise.reject(new Error('network')),
    }
    await expect(
      loadCanvasFonts(['16px "Classic Jost"'], fakeFontSet),
    ).resolves.toBeUndefined()
  })
})
