import type { ReactNode } from 'react'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { Rail } from '@/demos/nature/components/Rail'
import { Footer } from '@/demos/nature/components/Footer'
import { DemoBar } from '@/components/portfolio/DemoBar'

export const Route = createFileRoute('/demo/nature')({
  component: NatureLayout,
  notFoundComponent: NatureNotFound,
})

function NatureShell({ children }: { children: ReactNode }) {
  return (
    <div data-demo="nature" className="nature-shell">
      <div className="nature-demobar">
        <DemoBar />
      </div>
      <Rail />
      <div className="nature-main">
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  )
}

function NatureLayout() {
  return (
    <NatureShell>
      <Outlet />
    </NatureShell>
  )
}

function NatureNotFound() {
  return (
    <NatureShell>
      <div className="nature-products nature-notfound">
        <h1 className="nature-products-title">Pagina non trovata</h1>
        <p className="nature-products-intro">
          La pagina che cerchi non esiste o è stata spostata. Torna alla bottega e scegli da lì.
        </p>
        <Link to="/demo/nature" className="nature-notfound-link">
          Torna alla home di Nature
        </Link>
      </div>
    </NatureShell>
  )
}
