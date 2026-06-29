import { X, Trash2, ArrowRight } from 'lucide-react'
import { useCommerceStore } from '~/store/commerce'
import { products } from '~/data/products'
import { Link } from '@tanstack/react-router'

export default function WishlistDrawer() {
  const { wishlist, isWishlistOpen, setWishlistOpen, toggleWishlist } = useCommerceStore()

  // Map handles to product details
  const wishlistItems = products.filter((p) => wishlist.includes(p.handle))

  if (!isWishlistOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setWishlistOpen(false)}
      ></div>

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform bg-card border-l border-border text-foreground transition-all duration-500 ease-in-out shadow-elegant flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-6 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-medium tracking-[0.25em] uppercase text-brass">
              Saved Pieces
            </h2>
            <button
              onClick={() => setWishlistOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Wishlist items list */}
          <div className="flex-1 overflow-y-auto py-6 px-6 custom-scrollbar space-y-6">
            {wishlistItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <span className="text-muted-foreground text-xs tracking-widest uppercase">
                  Wishlist is empty
                </span>
                <button
                  onClick={() => setWishlistOpen(false)}
                  className="text-xs text-brass hover:text-foreground hover:border-b hover:border-foreground transition-all duration-300 tracking-wider pb-1"
                >
                  Browse Atelier Catalog
                </button>
              </div>
            ) : (
              wishlistItems.map((item) => {
                const formattedPrice = new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                  maximumFractionDigits: 0
                }).format(item.price)

                return (
                  <div key={item.id} className="flex items-start gap-4 pb-6 border-b border-border/50">
                    {/* Item Image */}
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden bg-obsidian border border-border">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between h-20">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xs font-medium tracking-wide text-foreground">
                            {item.title}
                          </h3>
                          <span className="text-xs font-mono text-muted-foreground block mt-1">
                            {formattedPrice}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleWishlist(item.handle)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-1"
                          title="Remove from wishlist"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      {/* View details CTA */}
                      <div className="flex justify-end">
                        <Link
                          to="/product/$handle"
                          params={{ handle: item.handle }}
                          onClick={() => setWishlistOpen(false)}
                          className="text-[0.62rem] tracking-[0.2em] uppercase text-brass flex items-center gap-1 hover:text-foreground transition-all duration-300"
                        >
                          View Details
                          <ArrowRight size={10} />
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
