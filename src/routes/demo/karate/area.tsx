import { createFileRoute } from '@tanstack/react-router'
import { AssociationArea } from '@/demos/karate/components/panel/AssociationArea'

export const Route = createFileRoute('/demo/karate/area')({
  component: AssociationArea,
})
