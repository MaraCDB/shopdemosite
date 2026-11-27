import { useMemo } from 'react'
import { useCart } from '@/demos/classic/cart/CartContext'
import products from '@/demos/classic/data/products'
import type { Product } from '@/demos/classic/data/products'

const productById = new Map(products.map((product) => [product.id, product]))

export interface DetailedCartLine {
  product: Product
  quantity: number
  unitPrice: number
  lineTotal: number
}

export function useCartLines(): Array<DetailedCartLine> {
  const { lines } = useCart()
  return useMemo(
    () =>
      lines.flatMap((line) => {
        const product = productById.get(line.productId)
        if (!product) return []
        const unitPrice = product.salePrice ?? product.price
        return [
          {
            product,
            quantity: line.quantity,
            unitPrice,
            lineTotal: Math.round(unitPrice * line.quantity * 100) / 100,
          },
        ]
      }),
    [lines],
  )
}
