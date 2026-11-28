import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/lido/')({
  component: LidoHomePage,
})

function LidoHomePage() {
  return (
    <section className="lido-section">
      <div className="lido-container">
        <h1 className="lido-title">Lido Maredolce</h1>
      </div>
    </section>
  )
}
