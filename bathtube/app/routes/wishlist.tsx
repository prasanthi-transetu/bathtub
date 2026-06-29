import { createFileRoute, Link } from '@tanstack/react-router'
import { Heart, ArrowRight, Trash2 } from 'lucide-react'
import { useCommerceStore } from '~/store/commerce'
import { products } from '~/data/products'

export const Route = createFileRoute('/wishlist')({
  component: WishlistPage,
})

function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCommerceStore()
  const wishlistItems = products.filter((p) => wishlist.includes(p.handle))

  return (
    <div className="bg-background text-foreground font-sans py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass">
            Your Curation
          </span>
          <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
          <h1 className="font-display text-3xl sm:text-5xl font-light tracking-wider uppercase text-foreground">
            Saved Pieces
          </h1>
          <p className="mt-4 text-xs tracking-wider text-muted-foreground uppercase leading-relaxed font-light">
            A private selection of bespoke fixtures reserved for your sanctuary consideration.
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-20 space-y-6">
            <Heart size={40} className="text-border mx-auto" />
            <p className="text-muted-foreground text-xs uppercase tracking-widest">
              No pieces saved yet
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-brass hover:bg-foreground hover:text-obsidian text-obsidian px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 shadow-glow"
            >
              Explore Collection
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistItems.map((product) => {
              const formattedPrice = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0,
              }).format(product.price)

              return (
                <div
                  key={product.id}
                  className="group bg-card border border-border hover:border-brass/60 transition-all duration-500 shadow-elegant overflow-hidden flex flex-col"
                >
                  {/* Product Image */}
                  <Link
                    to="/product/$handle"
                    params={{ handle: product.handle }}
                    className="block relative aspect-[4/5] bg-obsidian border-b border-border overflow-hidden"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 mix-blend-luminosity group-hover:mix-blend-normal"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  </Link>

                  {/* Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-display text-lg font-light text-foreground tracking-wider">
                          {product.title}
                        </h3>
                        <span className="font-mono text-xs text-brass mt-1 whitespace-nowrap">{formattedPrice}</span>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed font-light">
                        {product.description.slice(0, 100)}...
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-border/40">
                      <button
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            title: product.title,
                            handle: product.handle,
                            price: product.price,
                            image: product.image,
                            finish: product.finishes[0],
                            category: product.category,
                          })
                        }
                        className="flex-1 bg-brass hover:bg-foreground hover:text-obsidian text-obsidian py-3 text-[0.65rem] font-semibold tracking-[0.2em] uppercase transition-all duration-500 shadow-glow"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => toggleWishlist(product.handle)}
                        className="px-3 border border-border hover:border-destructive hover:text-destructive text-muted-foreground transition-all duration-300 flex items-center"
                        title="Remove from wishlist"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
