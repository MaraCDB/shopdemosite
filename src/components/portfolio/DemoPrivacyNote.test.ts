import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DemoPrivacyNote } from './DemoPrivacyNote'

const readFooterSource = (demo: string) =>
  readFileSync(join(process.cwd(), 'src/demos', demo, 'components/Footer.tsx'), 'utf8')

describe('DemoPrivacyNote', () => {
  it('shows the privacy link and the exact no-banner line', () => {
    const html = renderToStaticMarkup(createElement(DemoPrivacyNote))

    expect(html).toContain('<a href="/privacy">Privacy</a>')
    expect(html).toContain('<span>Nessun banner: questo sito non usa cookie di profilazione.</span>')
  })

  it.each(['classic', 'nature', 'essential', 'osteria', 'lido', 'karate'])('is used by the %s footer', (demo) => {
    const source = readFooterSource(demo)

    expect(source).toContain("import { DemoPrivacyNote } from '@/components/portfolio/DemoPrivacyNote'")
    expect(source).toContain('<DemoPrivacyNote />')
  })

  it('replaces the fake privacy and cookie links of the osteria footer', () => {
    const source = readFooterSource('osteria')

    expect(source).not.toContain('>Privacy</a>')
    expect(source).not.toContain('>Cookie</a>')
    expect(source).toContain('>Note legali</a>')
  })
})
