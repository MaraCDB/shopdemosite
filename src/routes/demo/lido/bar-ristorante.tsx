import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/lido/bar-ristorante')({
  component: LidoBarRestaurantPage,
})

function LidoBarRestaurantPage() {
  return (
    <section className="lido-section">
      <div className="lido-container">
        <h1 className="lido-title">Bar e Ristorante</h1>
        <div id="tavolo" />
      </div>
    </section>
  )
}
