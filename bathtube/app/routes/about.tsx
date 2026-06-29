import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Compass, ShieldCheck, Hammer } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  const values = [
    {
      icon: Hammer,
      title: 'Metallurgic Craft',
      description: 'Our coppersmiths pit, heat-treat, and hand-wax each sheet, developing living patinas that capture shadows and candle reflections.',
    },
    {
      icon: Compass,
      title: 'Organic Monoliths',
      description: 'We carve stone and cast mineral compounds in clean, massive designs that emphasize weight, gravity, and presence.',
    },
    {
      icon: ShieldCheck,
      title: 'Custom Engineering',
      description: 'We integrate modern internal overflow channels and standard dimensions to ensure seamless installation inside premium spaces.',
    },
  ]

  return (
    <div className="bg-background text-foreground font-sans">
      {/* Editorial Banner */}
      <section className="relative py-28 bg-obsidian border-b border-border flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/images/obsidian_slipper_bath.png"
            alt="Maison Noir Craftsmanship"
            className="w-full h-full object-cover object-center mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-background/85"></div>
        </div>

        <div className="relative z-10 max-w-3xl px-4 flex flex-col items-center">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass mb-4">
            The Atelier Story
          </span>
          <div className="h-[1px] w-12 bg-brass mb-6"></div>
          <h1 className="font-display text-4xl sm:text-5xl font-light tracking-wider uppercase text-foreground">
            Maison Noir
          </h1>
          <p className="mt-4 text-xs tracking-wider text-muted-foreground uppercase leading-relaxed font-light">
            Founded with a singular commitment: to elevate the bathroom into a museum-grade gallery.
          </p>
        </div>
      </section>

      {/* Brand History Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* History image container */}
          <div className="lg:col-span-5 relative aspect-[4/5] bg-obsidian border border-border overflow-hidden">
            <img
              src="/images/atelier_brass_vessel.png"
              alt="Atelier Copper Forging"
              className="w-full h-full object-cover object-center mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* History text */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[0.7rem] font-sans font-medium tracking-[0.32em] uppercase text-brass">
              Our Foundations
            </span>
            <h2 className="font-display text-3xl font-light text-foreground tracking-wide uppercase">
              Heavy Metal & Raw Stone
            </h2>
            <div className="h-[1px] w-16 bg-brass my-2"></div>
            
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light tracking-wide">
              Established in Mumbai, Maison Noir emerged from a collaboration between high-end architectural designers and heritage copper forgers. Frustrated by the sterile, light-coloured porcelain that dominated modern bathrooms, we set out to build a darker, moodier, and more tactile visual vocabulary.
            </p>
            
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light tracking-wide">
              Every copper bathtub is individually hand-beaten in our workshops in India, taking over 120 hours of concentrated hammer-work to achieve its distinct pitting and patina. Our Nero Marquina pedestal basins are sourced from hand-selected blocks, carved carefully by stone-masons who respect the sweep of marble veins.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light tracking-wide">
              Maison Noir stands as a deliberate rebellion against mass-production. We create fixtures that assert their own weight and tell a stories of metallurgical craft.
            </p>
          </div>
        </div>
      </section>

      {/* Values Cards */}
      <section className="py-24 bg-obsidian/30 border-t border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[0.7rem] font-sans font-medium tracking-[0.32em] uppercase text-brass">
              Atelier Pillars
            </span>
            <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
            <h2 className="font-display text-2xl font-light text-foreground tracking-wide uppercase">
              Bespoke Commitments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-card border border-border p-8 hover:border-brass/30 transition-colors duration-300 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-obsidian border border-border/80 text-brass">
                    <v.icon size={18} />
                  </div>
                  <h3 className="font-display text-lg font-light text-foreground tracking-wide">
                    {v.title}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-light">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom CTA Banner */}
      <section className="py-24 text-center max-w-4xl mx-auto px-4 space-y-6">
        <h2 className="font-display text-2xl sm:text-4xl font-light text-foreground tracking-wide uppercase">
          sanctuary is a personal dialogue
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed font-light tracking-wide">
          If you are an interior architect or designer building bespoke private homes, explore our trade portal or schedule a private physical viewing at our Colaba gallery showroom.
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link
            to="/trade"
            className="bg-brass hover:bg-foreground hover:text-obsidian text-obsidian px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 shadow-glow"
          >
            Apply for Trade Access
          </Link>
          <Link
            to="/showroom"
            className="border border-border text-foreground hover:bg-graphite px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 hover:border-brass"
          >
            Book Gallery Visit
          </Link>
        </div>
      </section>
    </div>
  )
}
