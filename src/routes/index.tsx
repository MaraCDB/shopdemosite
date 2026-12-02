import { useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { DemoCard, DemoPlaceholderCard } from '@/components/portfolio/DemoCard'
import { tools } from '@/components/portfolio/tools'
import { useReveal } from '@/components/portfolio/useReveal'

export const Route = createFileRoute('/')({
  component: PortfolioHome,
})

const personalSiteUrl = 'https://maramelchiori.it/'
const contactMailto = 'mailto:mara.melchiori@gmail.com'
const whatsappUrl = 'https://wa.me/393494960228'

const demos = [
  {
    to: '/demo/classic',
    title: 'Classic — Negozio locale',
    description:
      'Storefront pulito e versatile per una piccola impresa: catalogo, categorie, offerte, contatti.',
    image: '/resources/classic.webp',
  },
  {
    to: '/demo/nature',
    title: 'Nature — Bottega bio',
    description:
      'Negozio di cibo curato, biologico e del territorio. Stile botanico, caldo ed editoriale.',
    image: '/resources/nature.webp',
  },
  {
    to: '/demo/essential',
    title: 'Essential — Studio fiscale',
    description:
      'Sito vetrina sobrio per uno studio di consulenza fiscale e contabile: servizi, metodo, lo studio e contatti.',
    image: '/resources/essential.webp',
  },
  {
    to: '/demo/osteria',
    title: 'Hosteria — Ristorante',
    description:
      'Sito per un ristorante di cucina casalinga: menu, prenotazione del tavolo, eventi, orari e contatti WhatsApp.',
    image: '/resources/osteria.png',
  },
  {
    to: '/demo/lido',
    title: 'Lido Maredolce — Spiaggia, bar e ristorante',
    description:
      'Sito per uno stabilimento balneare con bar e ristorante: prenotazione dell’ombrellone per zona, menu, tavolo e aperitivo al tramonto.',
    image: '/resources/lido.webp',
  },
  {
    to: '/demo/karate',
    title: 'Dojo Kizuna — Associazione di karate',
    description:
      'Sito per un’associazione sportiva: corsi e orari sempre aggiornati, maestri, post Facebook e un pannello per cambiare avviso e orari dal telefono.',
    image: '/resources/karate.webp',
  },
]

const desktopColumns = 3
const placeholderCount = (desktopColumns - (demos.length % desktopColumns)) % desktopColumns
const upcomingToolsCount = 3

function PortfolioHome() {
  const pageRef = useRef<HTMLDivElement>(null)
  useReveal(pageRef)

  return (
    <div ref={pageRef} className="comic-home">
      <header className="comic-header">
        <div className="comic-container comic-header__inner">
          <a href={personalSiteUrl} className="comic-header__brand">
            <span className="comic-header__name">Mara Melchiori</span>
            <span className="comic-header__tagline">Supporto digitale per piccole attività</span>
          </a>
          <nav aria-label="Menu principale">
            <ul className="comic-header__menu">
              <li>
                <a href={personalSiteUrl} className="comic-header__link">Home</a>
              </li>
              <li>
                <a href="/" aria-current="page" className="comic-header__link">Siti demo</a>
              </li>
              <li>
                <a href={contactMailto} className="comic-header__link">Contatti</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <section className="comic-hero">
        <div className="comic-container comic-hero__inner">
          <div className="comic-hero__bubble">
            <h1 className="comic-hero__title">Siti demo</h1>
            <p className="comic-hero__text">
              Una raccolta di <strong>siti dimostrativi</strong> che ho realizzato. Ogni
              demo mostra uno stile e un'impostazione diversa. Dai un'occhiata. Hai in
              mente qualcosa? Descrivimi le tue <strong>esigenze</strong> e troviamo
              insieme la <strong>soluzione</strong> ideale per te e la <strong>tua attività</strong>.
            </p>
          </div>
          <figure className="comic-hero__figure">
            <img
              src="/img/mara-hero-760.webp"
              width={760}
              height={413}
              alt="Fumetto: Mara alla scrivania, davanti ai monitor con le demo, si gira e dice: «Cosa posso fare per te? Guarda le demo e poi scrivimi con la tua idea!»"
            />
          </figure>
        </div>
      </section>

      <main>
        <section className="comic-band" aria-labelledby="band-web">
          <div className="comic-container comic-band__inner">
            <h2 id="band-web" className="comic-band__title">Siti web, webapp e ecommerce</h2>
            <ul className="comic-demos">
              {demos.map((demo) => (
                <DemoCard key={demo.to} {...demo} />
              ))}
              {Array.from({ length: placeholderCount }, (_, index) => (
                <DemoPlaceholderCard key={`web-placeholder-${index}`} />
              ))}
            </ul>
          </div>
        </section>

        <section className="comic-band comic-band--alt" aria-labelledby="band-tools">
          <div className="comic-container comic-band__inner">
            <h2 id="band-tools" className="comic-band__title">Giochi e utilità</h2>
            <ul className="comic-demos">
              <li data-reveal>
                <a href="/studiomagico/index.html" className="comic-demo">
                  <div className="comic-demo__photo">
                    <img src="/studiomagico/assets/ui/logo.png" alt="Studio Magico" loading="lazy" />
                  </div>
                  <div className="comic-demo__caption">
                    <h3 className="comic-demo__title">
                      Studio Magico
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </h3>
                    <p className="comic-demo__text">
                      Biglietti, inviti e disegni da colorare per bambini da 3 a 7 anni. Lavori in corso.
                    </p>
                  </div>
                </a>
              </li>
              {tools.map((tool) => (
                <DemoCard key={tool.href} {...tool} />
              ))}
              {Array.from({ length: upcomingToolsCount - 1 - tools.length }, (_, index) => (
                <DemoPlaceholderCard key={`tools-placeholder-${index}`} />
              ))}
            </ul>
          </div>
        </section>
      </main>

      <nav aria-label="Contatti" className="comic-dock">
        <div className="comic-container comic-dock__inner">
          <p className="comic-dock__place">Supporto digitale per piccole attività</p>
          <div className="comic-dock__actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="comic-pill comic-pill--whatsapp"
            >
              <MessageCircle aria-hidden="true" />
              <span className="comic-dock__label">WhatsApp</span>
            </a>
            <a href={personalSiteUrl} className="comic-pill">Il mio sito</a>
            <a href={contactMailto} className="comic-pill comic-pill--sun">Contattami</a>
          </div>
        </div>
      </nav>
    </div>
  )
}
