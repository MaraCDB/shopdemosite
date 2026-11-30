interface SealProps {
  size: 'sm' | 'lg'
}

/** Red square seal with the kanji 絆 (bond), decorative: the dojo name always sits next to it. */
export function Seal({ size }: SealProps) {
  return (
    <span className={`karate-seal karate-seal--${size}`} aria-hidden="true">
      絆
    </span>
  )
}
