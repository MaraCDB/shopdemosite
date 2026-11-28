import { useEffect, useState } from 'react'

const DESKTOP_QUERY = '(min-width: 768px)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** Hero background: responsive photo before mounting and on small or reduced-motion screens, muted looping video otherwise. */
export function HeroMedia() {
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    setShowVideo(window.matchMedia(DESKTOP_QUERY).matches && !window.matchMedia(REDUCED_MOTION_QUERY).matches)
  }, [])

  return (
    <div className="lido-hero__media">
      {showVideo ? (
        <video
          className="lido-hero__video"
          autoPlay
          muted
          loop
          playsInline
          width={1280}
          height={732}
          poster="/resources/lido/hero-1376.webp"
          aria-hidden="true"
        >
          <source src="/resources/lido/hero.webm" type="video/webm" />
          <source src="/resources/lido/hero.mp4" type="video/mp4" />
        </video>
      ) : (
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/resources/lido/hero-mobile-480.webp 480w, /resources/lido/hero-mobile-768.webp 768w"
            sizes="100vw"
          />
          <img
            className="lido-hero__image"
            src="/resources/lido/hero-1376.webp"
            srcSet="/resources/lido/hero-960.webp 960w, /resources/lido/hero-1376.webp 1376w"
            sizes="100vw"
            width={1376}
            height={768}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      )}
    </div>
  )
}
