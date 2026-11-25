import type { MouseEvent } from 'react'

/** Smoothly scrolls to the section targeted by an in-page link without changing the URL hash. */
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById(event.currentTarget.hash.slice(1))
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
