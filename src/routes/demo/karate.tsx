import { createFileRoute, Outlet } from '@tanstack/react-router'
import { DemoBar } from '@/components/portfolio/DemoBar'
import { BackToTop } from '@/demos/karate/components/BackToTop'
import { Header } from '@/demos/karate/components/Header'
import { Footer } from '@/demos/karate/components/Footer'

export const Route = createFileRoute('/demo/karate')({
  head: () => ({
    meta: [
      { title: 'ASD Dojo Kizuna · Karate' },
      {
        name: 'description',
        content: 'Karate tradizionale dal 1998: corsi per bambini, ragazzi e adulti, orari aggiornati e lezione di prova gratuita su WhatsApp.',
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
      <BackToTop />
    </div>
  )
}
