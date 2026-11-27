import { Link } from '@tanstack/react-router'
import { useCarousel } from '@/demos/classic/useCarousel'
import { categories } from '@/demos/classic/data/products'

const categoryImagePositions: Record<string, string> = {
  'capispalla-giacche': '32% 50%',
  accessori: '55% 50%',
  'scarpe-borse': '30% 50%',
  'casa-tempo-libero': '72% 50%',
}

export function CategoryStrip() {
  const { trackRef, wrapperProps, scrollBy } = useCarousel({
    itemSelector: '.cat',
    autoScroll: true,
  })

  return (
    <section className="home-section" aria-labelledby="category-strip-title">
      <div className="wrap head">
        <h2 className="home-heading home-heading--script" id="category-strip-title">
          Acquista per categoria
        </h2>
        <Link to="/demo/classic/products">Tutti i prodotti</Link>
      </div>
      <div className="strip-wrap" {...wrapperProps}>
        <button
          type="button"
          className="carousel-arrow carousel-arrow--prev"
          aria-label="Categorie precedenti"
          onClick={() => scrollBy(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-arrow--next"
          aria-label="Categorie successive"
          onClick={() => scrollBy(1)}
        >
          ›
        </button>
        <div className="strip" ref={trackRef}>
          {categories.map((category) => (
            <Link
              key={category.slug}
              to="/demo/classic/products/category/$category"
              params={{ category: category.slug }}
              className="cat"
            >
              <img
                src={category.image}
                alt=""
                width={1200}
                height={896}
                loading="lazy"
                style={{ objectPosition: categoryImagePositions[category.slug] }}
              />
              <span className="cat__label">
                <b>{category.name}</b>
                <u>Esplora ora</u>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
