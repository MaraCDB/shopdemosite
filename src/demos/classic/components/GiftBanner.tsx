import { Link } from '@tanstack/react-router'

function GiftIcon({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={mirrored ? 'gift__icon gift__icon--r' : 'gift__icon'}
      viewBox="0 0 120 80"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="8"
        width="112"
        height="64"
        rx="8"
        fill="var(--brass)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      <path d="M4 34h112M70 8v64" stroke="var(--ink)" strokeWidth="3" fill="none" />
      <path
        d="M70 34c-10-16-26-14-22-4 3 7 16 5 22 4zM70 34c10-16 26-14 22-4-3 7-16 5-22 4z"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
    </svg>
  )
}

export function GiftBanner() {
  return (
    <section className="gift" aria-labelledby="gift-title">
      <GiftIcon />
      <div className="gift__text">
        <p>L'idea perfetta?</p>
        <h2 className="home-heading home-heading--script" id="gift-title">
          Small Business Gift Card
        </h2>
        <Link to="/demo/classic/offers" className="gift__btn">
          Acquista ora <span aria-hidden="true">→</span>
        </Link>
      </div>
      <GiftIcon mirrored />
    </section>
  )
}
