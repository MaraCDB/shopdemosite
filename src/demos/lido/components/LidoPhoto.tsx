type LidoPhotoProps = {
  name: string
  alt: string
  width?: number
  height: number
  sizes: string
  className?: string
  eager?: boolean
}

/** Lido demo photo served from its 600w and 1200w WebP variants; width and height describe the large one. */
export function LidoPhoto({
  name,
  alt,
  width = 1200,
  height,
  sizes,
  className = 'lido-photo',
  eager = false,
}: LidoPhotoProps) {
  return (
    <img
      className={className}
      src={`/resources/lido/${name}-1200.webp`}
      srcSet={`/resources/lido/${name}-600.webp 600w, /resources/lido/${name}-1200.webp ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}
