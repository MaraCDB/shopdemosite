import { createElement } from 'react'
import type { ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Route } from './routes/privacy'

describe('privacy page', () => {
  const html = renderToStaticMarkup(createElement(Route.options.component as ComponentType))

  it('names the owner with VAT number and email', () => {
    expect(html).toContain('Mara Melchiori, P. IVA 02815400227.')
    expect(html).toContain('<a href="mailto:mara.melchiori@gmail.com">mara.melchiori@gmail.com</a>')
  })

  it('has one main heading and one heading per section', () => {
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect([...html.matchAll(/<h2>(.*?)<\/h2>/g)].map((match) => match[1])).toEqual([
      'Chi gestisce il sito',
      'Cosa succede a quello che scrivi',
      'Cosa registra il server',
      'Servizi esterni',
      'Se mi contatti',
      'I tuoi diritti',
    ])
  })

  it.each([
    ['https://lab.maramelchiori.it/privacy/', 'la loro pagina privacy'],
    ['https://contabo.com/en/legal/privacy/', 'informativa'],
    ['https://osmfoundation.org/wiki/Privacy_Policy', 'informativa'],
    ['https://policies.google.com/privacy', 'Google'],
    ['https://www.whatsapp.com/legal/privacy-policy-eea', 'WhatsApp'],
    ['https://www.garanteprivacy.it/', 'Garante per la protezione dei dati personali'],
  ])('opens %s in a new tab', (href, label) => {
    expect(html).toContain(`<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`)
  })

  it('links back to the demo home without marking it as the current page', () => {
    expect(html).toContain('<a href="/" class="comic-pill comic-pill--sun">Torna ai siti demo</a>')
    expect(html).not.toContain('aria-current')
  })

  it('loads nothing from other sites', () => {
    expect(html).not.toMatch(/\ssrc=|url\(/)
  })
})
