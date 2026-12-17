import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { Route } from './routes/__root'

describe('root favicon links', () => {
  const head = Route.options.head?.({} as never) as { links?: Array<{ rel: string; href: string }> }
  const links = head?.links ?? []

  it('declares the ico, svg and apple touch icons', () => {
    expect(links.map((link) => link.href)).toEqual([
      '/favicon.ico',
      '/favicon.svg',
      '/apple-touch-icon.png',
    ])
  })

  it('points every icon link to a file in public', () => {
    for (const link of links) {
      expect(existsSync(join(process.cwd(), 'public', link.href))).toBe(true)
    }
  })
})
