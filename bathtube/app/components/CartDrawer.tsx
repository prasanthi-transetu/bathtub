import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react'
import { useCommerceStore } from '~/store/commerce'
import { Link } from '@tanstack/react-router'

export default function CartDrawer() {
  const { cart, isCartOpen, setCartOpen, updateQuantity, removeFromCart } = useCommerceStore()

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const formattedSubtotal = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(subtotal)

  if (!isCartOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setCartOpen(false)}
      ></div>

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform bg-card border-l border-border text-foreground transition-all duration-500 ease-in-out shadow-elegant flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-6 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-medium tracking-[0.25em] uppercase text-brass">
              Your Selection
            </h2>
            <button
              onClick={() => setCartOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto py-6 px-6 custom-scrollbar space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <span className="text-muted-foreground text-xs tracking-widest uppercase">
                  No pieces selected yet
                </span>
                <button
                  onClick={() => setCartOpen(false)}
                  className="text-xs text-brass hover:text-foreground hover:border-b hover:border-foreground transition-all duration-300 tracking-wider pb-1"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const itemTotal = new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                  maximumFractionDigits: 0
                }).format(item.price * item.quantity)

                return (
                  <div key={`${item.id}-${item.finish}`} className="flex items-start gap-4 pb-6 border-b border-border/50">
                    {/* Item Image */}
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden bg-obsidian border border-border">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xs font-medium tracking-wide text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-[0.68rem] tracking-widest text-brass uppercase mt-1">
                          {item.finish}
                        </p>
                      </div>

                      {/* Quantity Controller */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-border/80 rounded bg-obsidian">
                          <button
                            onClick={() => updateQuantity(item.id, item.finish, item.quantity - 1)}
                            className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2.5 text-xs text-foreground font-mono">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.finish, item.quantity + 1)}
                            className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Price & Delete */}
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono text-muted-foreground">
                            {itemTotal}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.id, item.finish)}
                            className="text-muted-foreground hover:text-destructive transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Footer Checkout Info */}
          {cart.length > 0 && (
            <div className="border-t border-border px-6 py-6 bg-obsidian/40 space-y-6">
              <div className="flex justify-between items-center text-xs tracking-wider">
                <span className="text-muted-foreground uppercase">Estimated Subtotal</span>
                <span className="font-mono text-base font-semibold text-brass">{formattedSubtotal}</span>
              </div>
              <p className="text-[0.68rem] text-muted-foreground tracking-wide leading-normal">
                Tax and shippingcalculated at check-out. Shipping is custom crated and fully insured worldwide.
              </p>

              {/* Checkout Button */}
              <Link
                to="/account"
                onClick={() => setCartOpen(false)}
                className="w-full bg-brass text-obsidian font-semibold flex items-center justify-center gap-2 py-4 text-xs tracking-[0.25em] uppercase hover:bg-foreground transition-all duration-500 shadow-glow"
              >
                Proceed to Checkout
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
