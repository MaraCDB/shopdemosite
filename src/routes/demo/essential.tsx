import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Header } from '@/demos/essential/components/Header'
import { Footer } from '@/demos/essential/components/Footer'
import { DemoBar } from '@/components/portfolio/DemoBar'

export const Route = createFileRoute('/demo/essential')({
  head: () => ({
    meta: [
      { title: 'Studio Aurora – Consulenza fiscale e contabile' },
      {
        name: 'description',
        content:
          'Studio Aurora — Consulenza fiscale e contabile per privati, liberi professionisti e piccole imprese: dichiarazioni, contabilità, partita IVA e paghe, in studio in centro città o online.',
      },
    ],
  }),
  component: EssentialLayout,
})

function EssentialLayout() {
  return (
    <div data-demo="essential">
      <DemoBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
