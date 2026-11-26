interface NaturePhotoProps {
  src: string
  alt: string
  height: number
  sizes: string
  className?: string
  eager?: boolean
}

/** Responsive Nature photo: `src` is the base path without the -600/-1200 suffix. */
export function NaturePhoto({ src, alt, height, sizes, className, eager = false }: NaturePhotoProps) {
  return (
    <img
      className={className}
      src={`${src}-1200.webp`}
      srcSet={`${src}-600.webp 600w, ${src}-1200.webp 1200w`}
      sizes={sizes}
      width="1200"
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}
