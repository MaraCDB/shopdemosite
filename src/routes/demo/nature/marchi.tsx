import { createFileRoute } from '@tanstack/react-router'
import { partners } from '@/demos/nature/data/partners'
import { NaturePhoto } from '@/demos/nature/components/NaturePhoto'

export const Route = createFileRoute('/demo/nature/marchi')({
  component: NaturePartners,
})

function NaturePartners() {
  return (
    <div className="nature-products">
      <h1 className="nature-products-title">I nostri marchi</h1>
      <p className="nature-products-intro">
        I produttori del territorio con cui collaboriamo. Persone vere, di cui ci fidiamo.
      </p>
      <ul className="nature-partners" role="list">
        {partners.map((partner) => (
          <li key={partner.id} className="nature-partner">
            <div className="nature-partner-photo">
              <NaturePhoto
                src={partner.photo}
                alt={partner.name}
                height={partner.photoHeight}
                sizes="96px"
              />
            </div>
            <div className="nature-partner-body">
              <h2 className="nature-partner-name">{partner.name}</h2>
              <p className="nature-partner-area">{partner.area}</p>
              <p className="nature-partner-text">{partner.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
