import type { ReactNode } from 'react'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Rail } from '@/demos/nature/components/Rail'
import { Footer } from '@/demos/nature/components/Footer'
import { DemoBar } from '@/components/portfolio/DemoBar'
import { NatureNotFound } from '@/demos/nature/components/NotFound'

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

