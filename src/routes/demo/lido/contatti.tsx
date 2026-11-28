import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/lido/contatti')({
  component: LidoContactsPage,
})

function LidoContactsPage() {
  return (
    <section className="lido-section">
      <div className="lido-container">
        <h1 className="lido-title">Contatti</h1>
      </div>
    </section>
  )
}
