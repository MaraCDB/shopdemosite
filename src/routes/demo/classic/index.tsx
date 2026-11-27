import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '@/demos/classic/components/Hero'
import { ServiceBand } from '@/demos/classic/components/ServiceBand'
import { CategoryStrip } from '@/demos/classic/components/CategoryStrip'
import { NewArrivals } from '@/demos/classic/components/NewArrivals'
import { OffersBand } from '@/demos/classic/components/OffersBand'
import { GiftBanner } from '@/demos/classic/components/GiftBanner'
import { VisitSection } from '@/demos/classic/components/VisitSection'
import { BrandsMarquee } from '@/demos/classic/components/BrandsMarquee'

export const Route = createFileRoute('/demo/classic/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="home">
      <Hero />
      <ServiceBand />
      <CategoryStrip />
      <NewArrivals />
      <OffersBand />
      <GiftBanner />
      <VisitSection />
      <BrandsMarquee />
    </div>
  )
}
