import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/lido/spiaggia')({
  component: LidoBeachPage,
})

function LidoBeachPage() {
  return (
    <section className="lido-section">
      <div className="lido-container">
        <h1 className="lido-title">La spiaggia</h1>
      </div>
    </section>
  )
}
