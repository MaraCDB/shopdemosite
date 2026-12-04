import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { isBackToTopVisible, scrollBehaviorFor } from '../scroll'

/** Round arrow pinned bottom right that appears after scrolling and brings the visitor back to the top. */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(isBackToTopVisible(window.scrollY))
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!visible) return null

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: scrollBehaviorFor(prefersReducedMotion) })
  }

  return (
    <button type="button" className="karate-back-to-top" onClick={scrollToTop} aria-label="Torna in cima">
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  )
}
