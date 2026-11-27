import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import products, { categories } from '@/demos/classic/data/products'
import { formatPrice } from '@/demos/classic/lib/formatPrice'
import { AddToCartButton } from '@/demos/classic/cart/AddToCartButton'
import { SalePriceNote } from '@/demos/classic/components/SalePriceNote'

export const Route = createFileRoute('/demo/classic/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw notFound()
    }
    const category = categories.find((c) => c.slug === product.category)
    return { product, category }
  },
})

function RouteComponent() {
  const { product, category } = Route.useLoaderData()

  return (
    <div className="flex flex-col md:flex-row gap-8 p-5">
      <div className="w-full md:w-[55%]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl object-cover"
        />
      </div>

      <div className="w-full md:w-[45%] p-8">
        {category ? (
          <Link
            to="/demo/classic/products/category/$category"
            params={{ category: category.slug }}
            className="inline-block mb-4 text-[var(--mute)] hover:text-[var(--ink)] transition-colors"
          >
            &larr; Torna a {category.name}
          </Link>
        ) : (
          <Link to="/demo/classic/products" className="inline-block mb-4 text-[var(--mute)] hover:text-[var(--ink)] transition-colors">
            &larr; Torna ai prodotti
          </Link>
        )}
        <h1 className="font-[family-name:var(--script)] text-3xl font-semibold text-[var(--ink)] mb-2">{product.name}</h1>
        <p className="mb-6">{product.description}</p>
        <div
          className={`text-2xl font-bold ${
            product.salePrice !== undefined ? 'text-[var(--sale)]' : ''
          }`}
        >
          {formatPrice(product.salePrice ?? product.price)}
        </div>
        <SalePriceNote product={product} className="text-sm" />
        <div className="mt-6">
          <AddToCartButton productId={product.id} productName={product.name} />
        </div>
      </div>
    </div>
  )
}
