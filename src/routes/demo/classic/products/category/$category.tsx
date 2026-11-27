import { createFileRoute, Link } from '@tanstack/react-router'
import products, { categories } from '@/demos/classic/data/products'
import { ArrowLeft } from 'lucide-react'
import { formatPrice } from '@/demos/classic/lib/formatPrice'
import { AddToCartButton } from '@/demos/classic/cart/AddToCartButton'
import { SalePriceNote } from '@/demos/classic/components/SalePriceNote'

export const Route = createFileRoute('/demo/classic/products/category/$category')({
  component: CategoryPage,
  loader: ({ params }) => {
    const category = categories.find((c) => c.slug === params.category)
    if (!category) {
      throw new Error('Category not found')
    }
    const categoryProducts = products.filter(
      (p) => p.category === params.category,
    )
    return { category, products: categoryProducts }
  },
})

function CategoryPage() {
  const { category, products } = Route.useLoaderData()

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link
        to="/demo/classic/products"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--mute)] hover:text-[var(--ink)] transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        Tutte le Categorie
      </Link>

      <h1 className="font-[family-name:var(--script)] text-3xl font-semibold text-[var(--ink)] mb-2">{category.name}</h1>
      <p className="text-[var(--mute)] mb-10 max-w-xl">{category.description}</p>

      {products.length === 0 ? (
        <div className="text-center py-20 text-[var(--mute)]">
          <p className="text-lg">Nessun prodotto in questa categoria al momento.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col rounded-xl border border-[var(--line)] overflow-hidden hover:shadow-md transition-shadow bg-[var(--paper)]"
            >
              <Link
                to="/demo/classic/products/$productId"
                params={{ productId: product.id.toString() }}
                className="group block flex-1 product-card__link"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[var(--line)]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 pb-2">
                  <h3 className="font-semibold text-[var(--ink)]">{product.name}</h3>
                  <p className="text-sm text-[var(--mute)] mt-1 line-clamp-2">
                    {product.shortDescription}
                  </p>
                  <p
                    className={`text-lg font-bold mt-2 ${
                      product.salePrice !== undefined ? 'text-[var(--sale)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    {formatPrice(product.salePrice ?? product.price)}
                  </p>
                  <SalePriceNote product={product} />
                </div>
              </Link>
              <div className="px-4 pb-4">
                <AddToCartButton productId={product.id} productName={product.name} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
