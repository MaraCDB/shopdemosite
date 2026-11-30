import { KARATE_PHOTOS } from '../photos'
import type { PhotoName } from '../photos'

interface KaratePhotoProps {
  name: PhotoName
  alt: string
  sizes: string
  className?: string
  loading?: 'lazy' | 'eager'
}

/** Renders a single responsive `<img>` (600w and 1200w WebP files) with intrinsic size taken from `KARATE_PHOTOS`. */
export function KaratePhoto({ name, alt, sizes, className, loading = 'lazy' }: KaratePhotoProps) {
  const { width, height } = KARATE_PHOTOS[name]
  return (
    <img
      className={className}
      src={`/resources/karate/${name}-1200.webp`}
      srcSet={`/resources/karate/${name}-600.webp 600w, /resources/karate/${name}-1200.webp ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      fetchPriority={loading === 'eager' ? 'high' : undefined}
      decoding="async"
    />
  )
}
