import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Rail } from '@/demos/nature/components/Rail'
import { Footer } from '@/demos/nature/components/Footer'
import { DemoBar } from '@/components/portfolio/DemoBar'

export const Route = createFileRoute('/demo/nature')({
  component: NatureLayout,
})

function NatureLayout() {
  return (
    <div data-demo="nature" className="nature-shell">
      <div className="nature-demobar">
        <DemoBar />
      </div>
      <Rail />
      <div className="nature-main">
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
