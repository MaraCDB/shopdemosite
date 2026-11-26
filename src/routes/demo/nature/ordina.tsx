import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/nature/ordina')({
  component: NatureOrder,
})

function NatureOrder() {
  return <h1>Ordina e ritira in bottega</h1>
}
