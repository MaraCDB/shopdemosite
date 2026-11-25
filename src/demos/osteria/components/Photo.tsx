type PhotoProps = {
  name: string
  alt: string
  height: number
  sizes: string
  className?: string
}

/** Lazy-loaded Osteria demo photo served from its 600w and 1200w WebP variants; height is the 1200w one. */
export function Photo({ name, alt, height, sizes, className = 'photo' }: PhotoProps) {
  return (
    <img
      className={className}
      src={`/resources/osteria/${name}-1200.webp`}
      srcSet={`/resources/osteria/${name}-600.webp 600w, /resources/osteria/${name}-1200.webp 1200w`}
      sizes={sizes}
      width="1200"
      height={height}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  )
}
