import { createFileRoute } from '@tanstack/react-router'
import { parseBookingSearch } from '@/demos/lido/booking/search'

export const Route = createFileRoute('/demo/lido/prenota')({
  validateSearch: parseBookingSearch,
  component: LidoBookingPage,
})

function LidoBookingPage() {
  return (
    <section className="lido-section">
      <div className="lido-container">
        <h1 className="lido-title">Prenota</h1>
      </div>
    </section>
  )
}
