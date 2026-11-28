import { useEffect, useRef, useState } from 'react'
import { getHeroVideoToggleLabel } from '../data/heroVideo'

const DESKTOP_QUERY = '(min-width: 768px)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** Hero background: responsive photo before mounting and on small or reduced-motion screens, muted looping video with a pause/play button otherwise. */
export function HeroMedia() {
  const [showVideo, setShowVideo] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    setShowVideo(window.matchMedia(DESKTOP_QUERY).matches && !window.matchMedia(REDUCED_MOTION_QUERY).matches)
  }, [])

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
    } else {
      video.pause()
    }
  }

  return (
    <div className="lido-hero__media">
      {showVideo ? (
        <>
          <video
            ref={videoRef}
            className="lido-hero__video"
            autoPlay
            muted
            loop
            playsInline
            width={1280}
            height={732}
            poster="/resources/lido/hero-1376.webp"
            aria-hidden="true"
            onPlay={() => setIsPaused(false)}
            onPause={() => setIsPaused(true)}
          >
            <source src="/resources/lido/hero.webm" type="video/webm" />
            <source src="/resources/lido/hero.mp4" type="video/mp4" />
          </video>
          <button
            type="button"
            className="lido-hero__video-toggle"
            aria-label={getHeroVideoToggleLabel(isPaused)}
            onClick={togglePlayback}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
              {isPaused ? (
                <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
              ) : (
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
              )}
            </svg>
          </button>
        </>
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
