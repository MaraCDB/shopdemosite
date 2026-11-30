import { createFileRoute, Outlet } from '@tanstack/react-router'
import { DemoBar } from '@/components/portfolio/DemoBar'
import { Header } from '@/demos/karate/components/Header'
import { Footer } from '@/demos/karate/components/Footer'

export const Route = createFileRoute('/demo/karate')({
  head: () => ({
    meta: [
      { title: 'ASD Dojo Kizuna – Karate tradizionale' },
      {
        name: 'description',
        content: 'ASD Dojo Kizuna: karate tradizionale per bambini e adulti. Corsi, maestri e lezione di prova gratuita.',
      },
    ],
  }),
  component: KarateLayout,
})

function KarateLayout() {
  return (
    <div data-demo="karate">
      <DemoBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
