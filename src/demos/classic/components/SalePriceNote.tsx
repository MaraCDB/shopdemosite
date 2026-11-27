import { formatPrice } from '@/demos/classic/lib/formatPrice'
import type { Product } from '@/demos/classic/data/products'

export function SalePriceNote({
  product,
  className = 'text-xs',
}: {
  product: Product
  className?: string
}) {
  if (product.salePrice === undefined) return null

  return (
    <p className={`${className} text-[var(--mute)] mt-1`}>
      Prezzo originario: {formatPrice(product.price)}
      <br />
      Ultimo prezzo più basso: {formatPrice(product.lowestPrice30d ?? product.salePrice)}
    </p>
  )
}
