export const BACK_TO_TOP_THRESHOLD = 600

/** True once the page is scrolled past the threshold, so the back-to-top arrow is worth showing. */
export function isBackToTopVisible(scrollY: number): boolean {
  return scrollY > BACK_TO_TOP_THRESHOLD
}

/** Smooth scrolling unless the visitor asked for reduced motion. */
export function scrollBehaviorFor(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? 'auto' : 'smooth'
}
