import { useEffect, useState } from 'react'

const SLIDE_INTERVAL_MS = 6000
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

interface HeroSlide {
  name: string
  alt: string
}

/** Crossfading hero photos with a 6s auto-advance and dot buttons. */
export function HeroSlides({ slides }: { slides: Array<HeroSlide> }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY)
    setPrefersReducedMotion(query.matches)
    const handleChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || slides.length < 2) return
    const timer = window.setTimeout(
      () => setActiveIndex((current) => (current + 1) % slides.length),
      SLIDE_INTERVAL_MS,
    )
    return () => window.clearTimeout(timer)
  }, [activeIndex, prefersReducedMotion, slides.length])

  return (
    <div className="nature-hero-slides">
      {slides.map((slide, index) => (
        <img
          key={slide.name}
          className={index === activeIndex ? 'nature-hero-slide is-active' : 'nature-hero-slide'}
          src={`/resources/nature/hero-${slide.name}-1584.webp`}
          srcSet={`/resources/nature/hero-${slide.name}-960.webp 960w, /resources/nature/hero-${slide.name}-1584.webp 1584w`}
          sizes="100vw"
          width="1584"
          height="615"
          alt={slide.alt}
          aria-hidden={index === activeIndex ? undefined : true}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : undefined}
          decoding="async"
        />
      ))}
      <div className="nature-hero-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.name}
            type="button"
            className="nature-hero-dot"
            aria-label={`Mostra immagine ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}
