import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '@/demos/karate/components/Hero'

export const Route = createFileRoute('/demo/karate/')({
  component: KarateHomePage,
})

function KarateHomePage() {
  return <Hero />
}
