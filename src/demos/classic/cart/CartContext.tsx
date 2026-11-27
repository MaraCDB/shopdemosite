import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import products from '@/demos/classic/data/products'
import { normalizeQuantity } from '@/demos/classic/cart/quantity'

export interface CartLine {
  productId: number
  quantity: number
}

interface CartContextValue {
  lines: Array<CartLine>
  isLoaded: boolean
  itemCount: number
  subtotal: number
  addItem: (productId: number) => void
  setQuantity: (productId: number, quantity: number) => void
  removeItem: (productId: number) => void
  clear: () => void
}

const STORAGE_KEY = 'classic-demo-cart'

const productById = new Map(products.map((product) => [product.id, product]))

function parseStoredLines(raw: string | null): Array<CartLine> {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (line): line is CartLine =>
        typeof line === 'object' &&
        line !== null &&
        productById.has((line as CartLine).productId) &&
        Number.isInteger((line as CartLine).quantity) &&
        (line as CartLine).quantity > 0,
    )
  } catch {
    return []
  }
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Array<CartLine>>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      setLines(parseStoredLines(window.localStorage.getItem(STORAGE_KEY)))
    } catch {
      setLines([])
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (!isLoaded) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      return
    }
  }, [lines, isLoaded])

  const addItem = useCallback((productId: number) => {
    setLines((current) =>
      current.some((line) => line.productId === productId)
        ? current.map((line) =>
            line.productId === productId
              ? { ...line, quantity: normalizeQuantity(line.quantity + 1) }
              : line,
          )
        : [...current, { productId, quantity: 1 }],
    )
  }, [])

  const setQuantity = useCallback((productId: number, quantity: number) => {
    const normalizedQuantity = normalizeQuantity(quantity)
    setLines((current) =>
      normalizedQuantity === 0
        ? current.filter((line) => line.productId !== productId)
        : current.map((line) =>
            line.productId === productId
              ? { ...line, quantity: normalizedQuantity }
              : line,
          ),
    )
  }, [])

  const removeItem = useCallback((productId: number) => {
    setLines((current) => current.filter((line) => line.productId !== productId))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const value = useMemo<CartContextValue>(() => {
    let itemCount = 0
    let subtotal = 0
    for (const line of lines) {
      const product = productById.get(line.productId)
      itemCount += line.quantity
      if (product) subtotal += (product.salePrice ?? product.price) * line.quantity
    }
    return {
      lines,
      isLoaded,
      itemCount,
      subtotal: Math.round(subtotal * 100) / 100,
      addItem,
      setQuantity,
      removeItem,
      clear,
    }
  }, [lines, isLoaded, addItem, setQuantity, removeItem, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
