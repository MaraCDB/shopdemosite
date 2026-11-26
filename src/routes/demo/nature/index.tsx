import { createFileRoute, Link } from '@tanstack/react-router'
import { natureProducts } from '@/demos/nature/data/products'
import { NaturePhoto } from '@/demos/nature/components/NaturePhoto'
import { HeroSlides } from '@/demos/nature/components/HeroSlides'

export const Route = createFileRoute('/demo/nature/')({
  component: NatureHome,
})

const heroSlides = [
  { name: 'benvenuti', alt: 'Benvenuti nella nostra bottega' },
  { name: 'prodotti', alt: 'I nostri prodotti' },
  { name: 'contattaci', alt: 'Vieni a trovarci' },
]

const values = [
  { title: 'Filiera corta', text: 'Conosciamo di persona ogni produttore con cui lavoriamo.' },
  { title: 'Biologico vero', text: 'Prodotti certificati, stagionali, selezionati per qualità.' },
  { title: 'Il territorio', text: 'Sapori che raccontano le valli e i pascoli intorno a noi.' },
]

const MARQUEE_TEXT = 'filiera corta · prodotti del territorio · biologico vero · '
const CHEESE_SIZES = '(min-width: 1024px) 50vw, 100vw'
const ARCH_SIZES = '(min-width: 1024px) 16vw, (min-width: 768px) 50vw, 100vw'
const WIDE_SIZES = '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'

function findProduct(id: string) {
  const product = natureProducts.find((candidate) => candidate.id === id)
  if (!product) throw new Error(`Unknown Nature product: ${id}`)
  return product
}

interface ProductTileProps {
  productId: string
  tileClass: string
  sizes: string
  label?: string
  caption?: string
}

function ProductTile({ productId, tileClass, sizes, label, caption }: ProductTileProps) {
  const product = findProduct(productId)
  return (
    <Link
      to="/demo/nature/prodotti/$id"
      params={{ id: product.id }}
      className={`nature-tile ${tileClass}`}
    >
      <NaturePhoto
        className="nature-tile-photo"
        src={product.image}
        alt={label || caption ? '' : product.name}
        height={product.imageHeight}
        sizes={sizes}
      />
      {label && <span className="nature-tile-label">{label}</span>}
      {caption && <span className="nature-tile-caption">{caption}</span>}
    </Link>
  )
}

function NatureHome() {
  return (
    <div className="nature-home">
      <section className="nature-hero">
        <HeroSlides slides={heroSlides} />
        <div className="nature-hero-copy">
          <p className="nature-hero-eyebrow">Bottega biologica · Rovereto</p>
          <h1 className="nature-hero-title">
            Il sapore
            <br />
            del territorio
          </h1>
          <Link to="/demo/nature/prodotti" className="nature-button">
            Scopri i prodotti
          </Link>
        </div>
      </section>

      <section className="nature-blocks" aria-label="I nostri prodotti">
        <ProductTile
          productId="formaggio-malga"
          tileClass="nature-tile-cheese"
          sizes={CHEESE_SIZES}
          caption="Il formaggio di malga, dal latte alla stagionatura"
        />
        <Link to="/demo/nature/ordina" className="nature-sticker">
          <b>Ordina</b>
          <span>
            e ritira
            <br />
            in bottega
          </span>
        </Link>
        <ProductTile productId="olio-evo" tileClass="nature-tile-oil" sizes={ARCH_SIZES} />
        <ProductTile
          productId="pasta-grani"
          tileClass="nature-tile-pasta"
          sizes={WIDE_SIZES}
          label="Pasta di grani antichi"
        />
        <ProductTile productId="confettura" tileClass="nature-tile-jam" sizes={ARCH_SIZES} />
        <div className="nature-marquee">
          <div className="nature-marquee-track">
            <span className="nature-marquee-copy">
              {MARQUEE_TEXT}
              <span className="nature-marquee-dup" aria-hidden="true">
                {MARQUEE_TEXT}
              </span>
            </span>
            <span className="nature-marquee-copy nature-marquee-dup" aria-hidden="true">
              {MARQUEE_TEXT}
              {MARQUEE_TEXT}
            </span>
          </div>
        </div>
        <ProductTile
          productId="sottolio-ortaggi"
          tileClass="nature-tile-veg"
          sizes={WIDE_SIZES}
          label="Verdure sott'olio"
        />
      </section>

      <section className="nature-values">
        {values.map((value, index) => (
          <article key={value.title} className="nature-value-card">
            <span className="nature-value-number">{`0${index + 1}`}</span>
            <h2>{value.title}</h2>
            <p>{value.text}</p>
          </article>
        ))}
      </section>

      <section className="nature-visit">
        <Link to="/demo/nature/contatti" className="nature-visit-link">
          <NaturePhoto
            className="nature-visit-photo"
            src="/resources/nature/cassa"
            alt="Vieni a trovarci in bottega"
            height={466}
            sizes="(min-width: 1024px) 80vw, 100vw"
          />
          <span className="nature-visit-copy">
            <span className="nature-visit-title">Vieni a trovarci in bottega</span>
            <span className="nature-visit-text">
              Ti accogliamo con i sapori del territorio. Scopri dove siamo.
            </span>
          </span>
        </Link>
      </section>
    </div>
  )
}
