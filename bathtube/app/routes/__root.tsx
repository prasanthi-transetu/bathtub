import { createRootRoute, Outlet, HeadContent, Scripts } from '@tanstack/react-router'
import Header from '~/components/Header'
import Footer from '~/components/Footer'
import CartDrawer from '~/components/CartDrawer'
import WishlistDrawer from '~/components/WishlistDrawer'
import '~/styles.css'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <html lang="en" className="h-full bg-background text-foreground selection:bg-brass selection:text-obsidian scroll-smooth">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Maison Noir | Luxury Bath & Atelier Storefront</title>
        <meta
          name="description"
          content="Experience Maison Noir, a cinematic dark-luxury bath atelier. Browse bespoke hammered copper tubs, solid obsidian baths, and Nero Marquina pedestal basins."
        />
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🖤</text></svg>" />
        <HeadContent />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased text-shadow-glow">
        {/* Sticky Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 flex flex-col relative z-10">
          <Outlet />
        </main>

        {/* Global Drawers */}
        <CartDrawer />
        <WishlistDrawer />

        {/* Footer */}
        <Footer />

        <Scripts />
      </body>
    </html>
  )
}
