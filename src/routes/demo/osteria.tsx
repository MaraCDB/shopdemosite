import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Header } from '@/demos/osteria/components/Header'
import { Footer } from '@/demos/osteria/components/Footer'
import { ContactDock } from '@/demos/osteria/components/ContactDock'
import { DemoBar } from '@/components/portfolio/DemoBar'

export const Route = createFileRoute('/demo/osteria')({
  head: () => ({
    meta: [{ title: 'Hosteria Demo' }],
  }),
  component: OsteriaLayout,
})

function OsteriaLayout() {
  return (
    <div data-demo="osteria">
      <DemoBar />
      <Header />
      <main id="top">
        <Outlet />
      </main>
      <Footer />
      <ContactDock />
    </div>
  )
}
