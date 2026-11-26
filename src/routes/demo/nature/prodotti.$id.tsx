import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { MessageCircle } from 'lucide-react'
import { natureProducts } from '@/demos/nature/data/products'
import { partners } from '@/demos/nature/data/partners'
import { NaturePhoto } from '@/demos/nature/components/NaturePhoto'
import { AVAILABILITY_MESSAGE, whatsappLink } from '@/demos/nature/contact'
import { NatureNotFound } from '@/demos/nature/components/NotFound'

export const Route = createFileRoute('/demo/nature/prodotti/$id')({
  component: NatureProductDetail,
  notFoundComponent: NatureNotFound,
  loader: ({ params }) => {
    const product = natureProducts.find((p) => p.id === params.id)
    if (!product) throw notFound()
    const producer = partners.find((p) => p.id === product.producerId) ?? null
    return { product, producer }
  },
})

function NatureProductDetail() {
  const { product, producer } = Route.useLoaderData()
  return (
    <div className="nature-products">
      <Link to="/demo/nature/prodotti" className="nature-product-back">
        &larr; Torna ai prodotti
      </Link>
      <div className="nature-detail">
        <NaturePhoto
          src={product.image}
          alt={product.name}
          height={product.imageHeight}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="nature-detail-photo"
          eager
        />
        <div>
          <h1 className="nature-products-title">{product.name}</h1>
          <p className="nature-detail-text">{product.description}</p>
          {producer && (
            <p className="nature-detail-producer">
              Produttore:{' '}
              <Link to="/demo/nature/marchi" className="nature-detail-producer-link">
                {producer.name}
              </Link>{' '}
              — {producer.area}
            </p>
          )}
          <p className="nature-detail-price">{product.price.toLocaleString('it-IT')} €</p>
          <div className="nature-detail-actions">
            <a
              className="nature-wa-button"
              href={whatsappLink(AVAILABILITY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" size={20} />
              Chiedi la disponibilità di oggi
            </a>
            <Link to="/demo/nature/ordina" className="nature-detail-order">
              Ordina e ritira in bottega
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
