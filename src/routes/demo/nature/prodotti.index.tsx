import { createFileRoute, Link } from '@tanstack/react-router'
import { MessageCircle } from 'lucide-react'
import { natureProducts } from '@/demos/nature/data/products'
import { NaturePhoto } from '@/demos/nature/components/NaturePhoto'
import { AVAILABILITY_MESSAGE, whatsappLink } from '@/demos/nature/contact'

export const Route = createFileRoute('/demo/nature/prodotti/')({
  component: NatureProducts,
})

function NatureProducts() {
  return (
    <div className="nature-products">
      <h1 className="nature-products-title">I nostri prodotti</h1>
      <p className="nature-products-intro">
        Una selezione curata di prodotti biologici e del territorio, dai nostri produttori di fiducia.
      </p>
      <a
        className="nature-wa-button"
        href={whatsappLink(AVAILABILITY_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" size={20} />
        Chiedi la disponibilità di oggi
      </a>
      <div className="nature-products-grid">
        {natureProducts.map((product) => (
          <Link
            key={product.id}
            to="/demo/nature/prodotti/$id"
            params={{ id: product.id }}
            className="nature-product-card"
          >
            <NaturePhoto
              src={product.image}
              alt={product.name}
              height={product.imageHeight}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="nature-product-photo"
            />
            <span className="nature-product-body">
              <span className="nature-product-name">{product.name}</span>
              <span className="nature-product-text">{product.shortDescription}</span>
              <span className="nature-product-price">{product.price.toLocaleString('it-IT')} €</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
