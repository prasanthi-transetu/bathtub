import { Link } from '@tanstack/react-router'
import { ShoppingBag, Heart, User, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCommerceStore } from '~/store/commerce'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { cart, wishlist, setCartOpen, setWishlistOpen } = useCommerceStore()

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
  const wishlistCount = wishlist.length

  const navLinks = [
    { label: 'Collection', to: '/shop' },
    { label: 'Atelier', to: '/about' },
    { label: 'Trade Portal', to: '/trade' },
    { label: 'Showroom', to: '/showroom' },
  ]

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border glassmorphism transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-muted-foreground hover:text-brass transition-colors p-2"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Navigation Links - Left (Desktop) */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[0.78rem] tracking-[0.2em] uppercase text-muted-foreground hover:text-brass transition-all duration-300 font-sans relative group py-2"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brass transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Logo - Center */}
          <div className="flex justify-center">
            <Link to="/" className="flex flex-col items-center group">
              <span className="font-display text-2xl lg:text-3xl tracking-[0.15em] font-light text-foreground group-hover:text-brass transition-colors duration-500 uppercase">
                Maison Noir
              </span>
              <span className="text-[0.55rem] tracking-[0.4em] uppercase text-brass font-sans mt-0.5 opacity-90 group-hover:opacity-100 transition-opacity">
                Luxury Bath Atelier
              </span>
            </Link>
          </div>

          {/* Actions - Right */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Account */}
            <Link
              to="/account"
              className="text-muted-foreground hover:text-brass transition-colors p-2.5 rounded-full hover:bg-obsidian/50"
              title="Customer Account"
            >
              <User size={19} className="stroke-[1.5]" />
            </Link>

            {/* Wishlist */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="text-muted-foreground hover:text-brass transition-colors p-2.5 rounded-full hover:bg-obsidian/50 relative"
              title="Wishlist"
            >
              <Heart size={19} className="stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brass text-[0.6rem] font-sans font-bold text-obsidian">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="text-muted-foreground hover:text-brass transition-colors p-2.5 rounded-full hover:bg-obsidian/50 relative"
              title="Shopping Cart"
            >
              <ShoppingBag size={19} className="stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brass text-[0.6rem] font-sans font-bold text-obsidian animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg animate-fade-in">
          <div className="space-y-4 px-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm tracking-[0.25em] uppercase text-muted-foreground hover:text-brass py-3 border-b border-border/50"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm tracking-[0.25em] uppercase text-muted-foreground hover:text-brass py-3 border-b border-border/50"
            >
              My Account
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
