import { Link } from '@tanstack/react-router'
import { useCarousel } from '@/demos/classic/useCarousel'
import products, { categories } from '@/demos/classic/data/products'
import { formatPrice } from '@/demos/classic/lib/formatPrice'
import { AddToCartButton } from '@/demos/classic/cart/AddToCartButton'

const productImagePositions: Record<number, string> = {
  1: '30% 35%',
  2: '68% 45%',
  5: '60% 40%',
  10: '28% 30%',
  11: '78% 22%',
  13: '20% 50%',
}

const categoryNames = new Map(categories.map((category) => [category.slug, category.name]))
const newProducts = products.filter((product) => product.isNew)

export function NewArrivals() {
  const { trackRef, wrapperProps, scrollBy } = useCarousel({
    itemSelector: '.card',
    autoScroll: true,
  })

  return (
    <section className="home-section home-section--new" aria-labelledby="new-arrivals-title">
      <div className="band">
        <img
          className="band__blur"
          src="/resources/classic_uomo.webp"
          alt=""
          aria-hidden="true"
          width={1600}
          height={893}
          loading="lazy"
        />
        <Link to="/demo/classic/products" className="band__photo">
          <img
            src="/resources/classic_uomo.webp"
            alt="Uomo in cappotto grigio per strada"
            width={1600}
            height={893}
            loading="lazy"
          />
          <div>
            <h2 id="new-arrivals-title">Nuovi arrivi</h2>
            <span>Vedi tutti</span>
          </div>
        </Link>
        <div className="rail" {...wrapperProps}>
          <button
            type="button"
            className="carousel-arrow carousel-arrow--prev"
            aria-label="Nuovi arrivi precedenti"
            onClick={() => scrollBy(-1)}
          >
            ‹
          </button>
          <div className="rail__track" ref={trackRef}>
            {newProducts.map((product) => {
              const isOnSale = product.salePrice !== undefined
              return (
                <div key={product.id} className="card">
                  <Link
                    to="/demo/classic/products/$productId"
                    params={{ productId: String(product.id) }}
                    className="card__link"
                  >
                    <div className="ph">
                      <img
                        src={product.image}
                        alt=""
                        width={1200}
                        height={896}
                        loading="lazy"
                        style={{ objectPosition: productImagePositions[product.id] }}
                      />
                      <span className="heart" aria-hidden="true">
                        ♡
                      </span>
                      {isOnSale && <span className="flag">OFFERTA</span>}
                    </div>
                    <div className="info">
                      <small>{categoryNames.get(product.category)}</small>
                      <h3>{product.name}</h3>
                      <span className={isOnSale ? 'price price--sale' : 'price'}>
                        {formatPrice(product.salePrice ?? product.price)}
                      </span>
                      {isOnSale && (
                        <span className="legal">
                          Prezzo originario: {formatPrice(product.price)}
                          <br />
                          Ultimo prezzo più basso:{' '}
                          {formatPrice(product.lowestPrice30d ?? product.salePrice ?? product.price)}
                        </span>
                      )}
                    </div>
                  </Link>
                  <AddToCartButton productId={product.id} productName={product.name} />
                </div>
              )
            })}
          </div>
          <button
            type="button"
            className="carousel-arrow carousel-arrow--next"
            aria-label="Nuovi arrivi successivi"
            onClick={() => scrollBy(1)}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}
