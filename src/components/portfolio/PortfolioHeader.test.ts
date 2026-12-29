import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PortfolioHeader } from './PortfolioHeader'

describe('PortfolioHeader', () => {
  it('marks "Siti demo" as the current page only on the demo home', () => {
    const homeHtml = renderToStaticMarkup(createElement(PortfolioHeader, { isDemoHome: true }))
    const otherPageHtml = renderToStaticMarkup(createElement(PortfolioHeader))

    expect(homeHtml).toContain('<a href="/" aria-current="page" class="comic-header__link">Siti demo</a>')
    expect(otherPageHtml).toContain('<a href="/" class="comic-header__link">Siti demo</a>')
  })
})
