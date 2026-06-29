import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Sparkles } from 'lucide-react'
import { products } from '~/data/products'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  const featured = products.slice(0, 3)

  const materials = [
    {
      title: 'Obsidian Stone',
      description: 'Carved from monolithic blocks of volcanic-infused resin, hand-polished to a matte, non-reflective slate texture.',
      patina: 'Velvety semi-matte black',
    },
    {
      title: 'Hand-Beaten Copper',
      description: 'Forged from heavy-gauge copper sheets, hammer-pitted to capture flickering candlelight and ambient tungsten.',
      patina: 'Living finish that deepens with use',
    },
    {
      title: 'Mirror-Polished Nickel',
      description: 'Double-ended iron cores cladded with pure nickel sheet, polished to reflect shadows and metallic fire.',
      patina: 'Warm silver mirror sheen',
    },
  ]

  return (
    <div className="bg-background text-foreground overflow-hidden font-sans">
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-obsidian">
        {/* Dark vignette backdrop image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/noir_copper_soaking_tub.png"
            alt="Maison Noir Showcase"
            className="w-full h-full object-cover opacity-35 object-center mix-blend-luminosity transform scale-105 animate-[scaleUp_15s_ease-out_forwards]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl px-4 flex flex-col items-center">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass mb-4 animate-fade-in">
            Now Exhibiting
          </span>
          <div className="h-[1px] w-12 bg-brass/60 mb-8 animate-fade-in"></div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extralight tracking-wide leading-tight text-foreground animate-fade-in-delayed">
            The Sanctuary of <br />
            <span className="gold-text-gradient font-light">Obsidian & Metal</span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-muted-foreground/90 font-light tracking-wide max-w-xl leading-relaxed animate-fade-in-delayed">
            Bespoke bathtubs and master-crafted basins built to exist as sculptural centerpieces in dark-luxury bathroom galleries.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delayed">
            <Link
              to="/shop"
              className="bg-brass hover:bg-foreground hover:text-obsidian text-obsidian px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500 shadow-glow flex items-center gap-2"
            >
              Enter the Atelier
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/showroom"
              className="bg-transparent hover:bg-graphite text-foreground border border-border hover:border-brass px-8 py-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500 flex items-center gap-2"
            >
              Reserve Viewing
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/60">
          <span className="text-[0.55rem] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-[1px] h-10 bg-border relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-brass animate-[scrollBounce_2s_infinite]"></div>
          </div>
        </div>
      </section>

      {/* 2. The Atelier Manifesto */}
      <section className="py-24 border-b border-border bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.32em] uppercase text-brass">
            Our Ethos
          </span>
          <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-10"></div>

          <h2 className="font-display text-2xl sm:text-4xl font-light text-foreground tracking-wide max-w-3xl mx-auto leading-relaxed italic">
            "We do not build plumbing fixtures. We design silent, heavy monoliths of copper, brass, and hand-carved stone that anchor the gravity of a room."
          </h2>
          <p className="mt-6 text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans font-light">
            — Maison Noir Atelier, Mumbai
          </p>
        </div>
      </section>

      {/* 3. Featured Masterpieces */}
      <section className="py-24 bg-obsidian/30 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[0.7rem] font-sans font-medium tracking-[0.32em] uppercase text-brass">
                Curated Pieces
              </span>
              <div className="h-[1px] w-12 bg-brass mt-4 mb-6"></div>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-foreground tracking-wider uppercase">
                The Core Catalogue
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs tracking-[0.2em] uppercase text-brass hover:text-foreground transition-colors flex items-center gap-1.5 mt-4 md:mt-0"
            >
              Explore Full Collection
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((product) => {
              const formattedPrice = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0
              }).format(product.price)

              return (
                <Link
                  key={product.id}
                  to="/product/$handle"
                  params={{ handle: product.handle }}
                  className="group block bg-card border border-border/80 hover:border-brass/80 transition-all duration-500 shadow-elegant overflow-hidden flex flex-col"
                >
                  {/* Photo container */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-obsidian border-b border-border">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 mix-blend-luminosity group-hover:mix-blend-normal"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60"></div>
                  </div>

                  {/* Info block */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-display text-lg font-light text-foreground group-hover:text-brass transition-colors duration-300 tracking-wider">
                          {product.title}
                        </h3>
                        <span className="font-mono text-xs font-medium text-brass mt-1 whitespace-nowrap">
                          {formattedPrice}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground/80 leading-relaxed font-light">
                        {product.description.slice(0, 110)}...
                      </p>
                    </div>

                    <div className="border-t border-border/40 pt-4 flex justify-between items-center text-[0.62rem] tracking-[0.2em] uppercase font-sans font-medium">
                      <span className="text-muted-foreground">{product.category}</span>
                      <span className="text-brass flex items-center gap-1 group-hover:text-foreground transition-all duration-300">
                        View Piece
                        <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Metallurgical Story / Material Gallery */}
      <section className="py-24 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[0.7rem] font-sans font-medium tracking-[0.32em] uppercase text-brass">
              Atelier Philosophy
            </span>
            <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
            <h2 className="font-display text-3xl font-light text-foreground tracking-wider uppercase">
              Chamber of Finishes
            </h2>
            <p className="mt-4 text-xs text-muted-foreground leading-relaxed tracking-wider font-light uppercase">
              Our materials are selected for how they decay and patina under hand-craftsmanship and warm water.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {materials.map((mat, index) => (
              <div
                key={index}
                className="bg-card border border-border p-8 hover:border-brass/30 transition-colors duration-300 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="text-brass text-sm font-semibold tracking-widest font-mono">
                    0{index + 1}
                  </div>
                  <h3 className="font-display text-xl font-light text-foreground tracking-wide">
                    {mat.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-light">
                    {mat.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-border/40 text-[0.62rem] tracking-[0.25em] uppercase font-sans">
                  <span className="text-muted-foreground block mb-1">Standard Patina:</span>
                  <span className="text-brass font-medium">{mat.patina}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Showroom Immersive CTA */}
      <section className="py-28 relative bg-obsidian overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/lumiere_nickel_bateau.png"
            alt="Maison Noir Gallery Showroom"
            className="w-full h-full object-cover opacity-20 object-center mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center space-y-8 flex flex-col items-center">
          <Sparkles className="text-brass animate-pulse" size={24} />
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass">
            Exhibition Showrooms
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-light text-foreground tracking-wider uppercase leading-tight max-w-2xl">
            Book a Private Viewing at the Gallery
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed font-light tracking-wide mx-auto">
            Experience the tactile coldness of hand-carved Nero Marquina marble and the warm glow of candlelit nickel bateau baths in our flagship atelier showroom in Colaba, Mumbai.
          </p>
          <div className="pt-4">
            <Link
              to="/showroom"
              className="bg-brass hover:bg-foreground hover:text-obsidian text-obsidian px-10 py-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500 shadow-glow inline-flex items-center gap-2"
            >
              Book Showroom Visit
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
