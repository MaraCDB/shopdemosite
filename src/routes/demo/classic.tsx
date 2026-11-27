import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Header } from '@/demos/classic/components/Header'
import { Footer } from '@/demos/classic/components/Footer'
import { PromoBar } from '@/demos/classic/components/PromoBar'
import { DemoBar } from '@/components/portfolio/DemoBar'
import { CartProvider } from '@/demos/classic/cart/CartContext'

export const Route = createFileRoute('/demo/classic')({
  component: ClassicLayout,
})

function ClassicLayout() {
  return (
    <CartProvider>
      <div data-demo="classic" className="flex flex-col min-h-screen">
        <DemoBar />
        <PromoBar />
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
