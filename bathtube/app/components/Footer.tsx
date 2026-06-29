import { Link } from '@tanstack/react-router'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 5000)
    }
  }

  return (
    <footer className="border-t border-border bg-background pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <span className="font-display text-xl tracking-[0.2em] uppercase text-foreground">
                Maison Noir
              </span>
              <div className="h-[1px] w-12 bg-brass mt-2"></div>
            </Link>
            <p className="font-sans text-xs tracking-wide leading-relaxed text-muted-foreground max-w-xs">
              Curators of fine-art copper, stone, and metallurgic bath elements. Each piece is crafted to exist as a sculptural vitrine in private sanctuaries.
            </p>
            <div className="text-[0.65rem] tracking-[0.2em] uppercase text-brass font-semibold">
              Est. 2026 · Atelier
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="font-sans text-[0.7rem] font-medium tracking-[0.32em] uppercase text-brass">
              The Collection
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/shop" className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop" search={{ category: 'bathtub' }} className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider">
                  Bathtubs
                </Link>
              </li>
              <li>
                <Link to="/shop" search={{ category: 'basin' }} className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider">
                  Vessel & Pedestal Basins
                </Link>
              </li>
              <li>
                <Link to="/showroom" className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider">
                  Showroom Locations
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-5">
            <h3 className="font-sans text-[0.7rem] font-medium tracking-[0.32em] uppercase text-brass">
              Contact & Support
            </h3>
            <ul className="space-y-3 font-sans text-xs text-muted-foreground tracking-wider leading-relaxed">
              <li>
                <span className="text-foreground">Atelier Address:</span>
                <br />
                Maison Noir Gallery, Colaba Arts District,
                <br />
                Mumbai, MH 400001
              </li>
              <li>
                <span className="text-foreground">Direct Line:</span> +91 22 8820 900
              </li>
              <li>
                <span className="text-foreground">Inquiries:</span> concierge@maisonnoir.co
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-5">
            <h3 className="font-sans text-[0.7rem] font-medium tracking-[0.32em] uppercase text-brass">
              Private Correspondence
            </h3>
            <p className="font-sans text-xs text-muted-foreground tracking-wide leading-relaxed">
              Subscribe to receive previews of new material releases, limited edition designs, and private exhibition viewings.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border-b border-border bg-transparent py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-brass focus:outline-none transition-colors duration-300 font-sans tracking-widest"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-graphite hover:bg-brass hover:text-obsidian py-3 text-[0.65rem] tracking-[0.25em] uppercase transition-all duration-500 border border-border/80 hover:border-brass text-foreground font-sans font-medium"
              >
                {subscribed ? 'Subscribed' : 'Request Access'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-[0.62rem] tracking-[0.15em] text-muted-foreground uppercase">
            © {new Date().getFullYear()} Maison Noir. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="font-sans text-[0.62rem] tracking-[0.15em] text-muted-foreground hover:text-brass transition-colors uppercase">
              Privacy
            </a>
            <a href="#" className="font-sans text-[0.62rem] tracking-[0.15em] text-muted-foreground hover:text-brass transition-colors uppercase">
              Terms
            </a>
            <Link to="/trade" className="font-sans text-[0.62rem] tracking-[0.15em] text-muted-foreground hover:text-brass transition-colors uppercase">
              Trade Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
