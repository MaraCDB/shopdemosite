import { createFileRoute } from '@tanstack/react-router'
import { CalendarPage } from '@/demos/karate/components/CalendarPage'

export const Route = createFileRoute('/demo/karate/calendario')({
  component: CalendarPage,
})
