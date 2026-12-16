import { afterEach, describe, expect, it, vi } from 'vitest'

const labUrl = 'https://lab.maramelchiori.it/kokiword-learn/'

async function loadTools(kokiwordLearnUrl: string) {
  vi.stubEnv('VITE_KOKIWORD_LEARN_URL', kokiwordLearnUrl)
  vi.resetModules()
  return (await import('./tools')).tools
}

describe('tools', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('lists KoKiWord Learn with the lab link and a local image by default', async () => {
    const tools = await loadTools('')
    const kokiwordLearn = tools.find((tool) => tool.title === 'KoKiWord Learn')

    expect(kokiwordLearn).toBeDefined()
    expect(kokiwordLearn?.href).toBe(labUrl)
    expect(kokiwordLearn?.href.startsWith('https://lab.maramelchiori.it/')).toBe(true)
    expect(kokiwordLearn?.image.startsWith('/resources/')).toBe(true)
  })

  it('lists Studio Magico first, linked to the lab and marked as work in progress', async () => {
    const tools = await loadTools('')

    expect(tools[0].title).toBe('Studio Magico')
    expect(tools[0].href).toBe('https://lab.maramelchiori.it/studiomagico/')
    expect(tools[0].description).toContain('Lavori in corso.')
    expect(tools[0].image).toBe('/resources/studiomagico.webp')
  })

  it('uses the address from VITE_KOKIWORD_LEARN_URL when it is set', async () => {
    const tools = await loadTools('http://localhost:5182/')
    const kokiwordLearn = tools.find((tool) => tool.title === 'KoKiWord Learn')

    expect(kokiwordLearn?.href).toBe('http://localhost:5182/')
  })
})
