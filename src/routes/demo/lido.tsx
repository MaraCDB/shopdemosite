import type { ReactNode } from 'react'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { DemoBar } from '@/components/portfolio/DemoBar'
import { Header } from '@/demos/lido/components/Header'
import { Footer } from '@/demos/lido/components/Footer'
import { WhatsAppDock } from '@/demos/lido/components/WhatsAppDock'
import { LidoNotFound } from '@/demos/lido/components/NotFound'

export const Route = createFileRoute('/demo/lido')({
  component: LidoLayout,
  notFoundComponent: LidoNotFound,
})

function LidoShell({ children }: { children: ReactNode }) {
  return (
    <div data-demo="lido">
      <DemoBar />
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppDock />
    </div>
  )
}

function LidoLayout() {
  return (
    <LidoShell>
      <Outlet />
    </LidoShell>
  )
}
