import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'

interface DemoCardBaseProps {
  title: string
  description: string
  image: string
}

type DemoCardProps =
  | (DemoCardBaseProps & { to: string; href?: never })
  | (DemoCardBaseProps & { href: string; to?: never })

/**
 * Ink-framed tile for one demo: a square photo panel above a caption panel.
 * Pass `to` for an in-app route or `href` for an external address.
 */
export function DemoCard({ to, href, title, description, image }: DemoCardProps) {
  const content = (
    <>
      <div className="comic-demo__photo">
        <img
          src={image}
          alt={title}
          loading="lazy"
          onError={(e) => {
            ;(e.target as HTMLImageElement).style.visibility = 'hidden'
          }}
        />
      </div>
      <div className="comic-demo__caption">
        <h3 className="comic-demo__title">
          {title}
          <ArrowUpRight size={18} aria-hidden="true" />
        </h3>
        <p className="comic-demo__text">{description}</p>
      </div>
    </>
  )

  return (
    <li data-reveal>
      {href === undefined ? (
        <Link to={to} className="comic-demo">
          {content}
        </Link>
      ) : (
        <a href={href} className="comic-demo">
          {content}
        </a>
      )}
    </li>
  )
}

/** Empty ink-framed tile that reserves a grid slot for a future demo. */
export function DemoPlaceholderCard() {
  return (
    <li data-reveal>
      <div className="comic-demo comic-demo--placeholder">
        <div className="comic-demo__photo">
          <div className="comic-demo__soon">
            <span className="comic-demo__badge">In arrivo</span>
          </div>
        </div>
        <div className="comic-demo__caption">
          <h3 className="comic-demo__title">Prossima demo</h3>
          <p className="comic-demo__text">Un nuovo progetto è in preparazione.</p>
        </div>
      </div>
    </li>
  )
}
