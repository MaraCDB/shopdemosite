import { createFileRoute } from '@tanstack/react-router'
import { BeachBooking } from '@/demos/lido/components/BeachBooking'
import { parseBookingSearch } from '@/demos/lido/booking/search'

export const Route = createFileRoute('/demo/lido/prenota')({
  validateSearch: parseBookingSearch,
  component: LidoBookingPage,
})

function LidoBookingPage() {
  return <BeachBooking search={Route.useSearch()} />
}
