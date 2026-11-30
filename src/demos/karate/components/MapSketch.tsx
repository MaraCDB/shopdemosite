import { dojoContact } from '../contact'

/** Schematic inline map: a few streets, the name of Via dei Tigli and a seal-colored pin on the gym. */
export function MapSketch() {
  return (
    <svg className="karate-map" viewBox="0 0 400 300" role="img" aria-label={`Mappa schematica: ${dojoContact.address}`}>
      <rect width="400" height="300" className="karate-map__ground" />
      <rect x="40" y="40" width="130" height="64" rx="4" className="karate-map__block" />
      <rect x="210" y="40" width="90" height="64" rx="4" className="karate-map__block" />
      <rect x="40" y="176" width="130" height="64" rx="4" className="karate-map__block" />
      <rect x="210" y="176" width="150" height="64" rx="4" className="karate-map__block" />
      <path d="M0 140 H400" className="karate-map__road karate-map__road--main" />
      <path d="M190 0 V300" className="karate-map__road" />
      <path d="M320 0 V140" className="karate-map__road karate-map__road--minor" />
      <text x="40" y="150" className="karate-map__label">
        Via dei Tigli
      </text>
      <text x="198" y="26" className="karate-map__label karate-map__label--small">
        Via Roma
      </text>
      <path d="M255 134 C255 134 237 112 237 98 a18 18 0 1 1 36 0 C273 112 255 134 255 134 Z" className="karate-map__pin" />
      <circle cx="255" cy="98" r="6" className="karate-map__pin-dot" />
    </svg>
  )
}
