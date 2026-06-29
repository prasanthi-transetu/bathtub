import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { useCommerceStore, CartItem } from '~/store/commerce'
import { shopify, ShopifyOrder } from '~/lib/shopify'
import { CreditCard, CheckCircle2, ArrowRight, Package, Truck, Receipt } from 'lucide-react'
import canvasConfetti from 'canvas-confetti'

export const Route = createFileRoute('/account')({
  component: AccountPage,
})

function AccountPage() {
  const { cart, clearCart } = useCommerceStore()
  const [orders, setOrders] = useState<ShopifyOrder[]>([])
  
  // Checkout states
  const [checkoutStep, setCheckoutStep] = useState<'checkout' | 'success'>('checkout')
  const [createdOrder, setCreatedOrder] = useState<ShopifyOrder | null>(null)
  
  const [shippingDetails, setShippingDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    province: '',
    zip: '',
    country: 'India',
  })

  // Load orders
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('maison-noir-orders')
      if (stored) {
        setOrders(JSON.parse(stored))
      }
    }
  }, [checkoutStep])

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shippingFee = subtotal > 100000 ? 0 : 8500
  const total = subtotal + shippingFee

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const lineItems = cart.map((item) => ({
      title: item.title,
      quantity: item.quantity,
      finish: item.finish,
      price: item.price,
    }))

    const orderPayload = {
      email: shippingDetails.email,
      totalPrice: total,
      subtotalPrice: subtotal,
      shippingAddress: {
        firstName: shippingDetails.firstName,
        lastName: shippingDetails.lastName,
        address1: shippingDetails.address,
        city: shippingDetails.city,
        province: shippingDetails.province,
        zip: shippingDetails.zip,
        country: shippingDetails.country,
      },
      lineItems,
    }

    try {
      // Create simulated order in LocalStorage
      const newOrder = await shopify.createMockOrder(orderPayload)
      setCreatedOrder(newOrder)
      setCheckoutStep('success')
      clearCart()
      
      // Celebrate purchase with luxurious confetti
      canvasConfetti({
        particleCount: 100,
        spread: 80,
        colors: ['#c6a052', '#eed49f', '#f5e0dc', '#22c55e'],
        origin: { y: 0.5 }
      })
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="bg-background text-foreground font-sans py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {cart.length > 0 && checkoutStep === 'checkout' ? (
          /* ACTIVE CHECKOUT STEP */
          <div className="space-y-12">
            {/* Header */}
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass">
                Secure Commerce
              </span>
              <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
              <h1 className="font-display text-3xl font-light tracking-wider uppercase">
                Checkout Desk
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Details Intake */}
              <form onSubmit={handleCheckoutSubmit} className="lg:col-span-7 bg-card border border-border p-8 shadow-elegant space-y-6 text-xs font-sans font-light tracking-wider">
                <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-brass border-b border-border pb-3 flex items-center gap-2">
                  <Truck size={14} /> 1. Shipping Sanctuary
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">First Name</label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.firstName}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, firstName: e.target.value })}
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">Last Name</label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.lastName}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, lastName: e.target.value })}
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">Contact Email (For Tracking)</label>
                  <input
                    type="email"
                    required
                    value={shippingDetails.email}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, email: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">Delivery Address</label>
                  <input
                    type="text"
                    required
                    placeholder="Street Address, Studio or Floor"
                    value={shippingDetails.address}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 placeholder:text-muted-foreground/35"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">City</label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.city}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">State / Province</label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.province}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, province: e.target.value })}
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">ZIP / PIN Code</label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.zip}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, zip: e.target.value })}
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-brass border-b border-border pt-4 pb-3 flex items-center gap-2">
                  <CreditCard size={14} className="text-brass" /> 2. Settlement Desk (Simulated)
                </h3>

                <div className="space-y-4 bg-obsidian/40 border border-border/80 p-4">
                  <div className="space-y-2">
                    <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="Name on card"
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 placeholder:text-muted-foreground/35"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 space-y-2">
                      <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">Card Number</label>
                      <input
                        type="text"
                        placeholder="•••• •••• •••• ••••"
                        className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 placeholder:text-muted-foreground/35"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">CVV</label>
                      <input
                        type="text"
                        placeholder="•••"
                        className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 placeholder:text-muted-foreground/35"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brass hover:bg-foreground hover:text-obsidian text-obsidian py-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500 shadow-glow flex items-center justify-center gap-2"
                >
                  Confirm Purchase & Sign Order
                  <ArrowRight size={14} />
                </button>
              </form>

              {/* Right Column: Order Summary */}
              <div className="lg:col-span-5 bg-card border border-border p-6 shadow-elegant space-y-6">
                <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-brass border-b border-border pb-3 flex items-center gap-2">
                  <Receipt size={14} /> Summary
                </h3>

                <div className="space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.finish}`} className="flex justify-between items-start gap-4 pb-4 border-b border-border/40">
                      <div>
                        <h4 className="text-xs font-medium text-foreground">{item.title}</h4>
                        <span className="text-[0.65rem] text-brass uppercase tracking-widest">{item.finish} (x{item.quantity})</span>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 text-xs text-muted-foreground border-t border-border/60 pt-4">
                  <div className="flex justify-between">
                    <span>Atelier Subtotal</span>
                    <span className="font-mono">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Custom Insured Shipping</span>
                    <span className="font-mono">{shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between text-foreground border-t border-border/60 pt-4 text-sm font-semibold">
                    <span className="uppercase text-brass font-bold text-xs tracking-wider">TOTAL IN INR</span>
                    <span className="font-mono text-brass">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ) : checkoutStep === 'success' && createdOrder ? (
          /* SUCCESS STATE */
          <div className="bg-card border border-brass p-8 sm:p-12 text-center space-y-6 shadow-elegant max-w-2xl mx-auto animate-fade-in">
            <div className="mx-auto w-12 h-12 rounded-full border border-brass flex items-center justify-center text-brass">
              <CheckCircle2 size={24} className="stroke-[1.5]" />
            </div>
            
            <h2 className="font-display text-2xl font-light tracking-wide text-foreground uppercase">
              Bespoke Order Executed
            </h2>
            
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light tracking-wide max-w-md mx-auto">
              Your order has been safely placed with our atelier. We have registered this with the Shopify logistics network. A custom crate is being scheduled for dispatch.
            </p>

            <div className="border-t border-b border-border/60 py-4 max-w-xs mx-auto space-y-3 font-sans text-xs tracking-wider text-left pl-6">
              <div>
                <span className="text-muted-foreground">Order Ref: </span>
                <span className="font-mono font-semibold text-brass">{createdOrder.orderNumber}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Notification Email: </span>
                <span className="text-foreground">{createdOrder.email}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Delivery: </span>
                <span className="text-foreground">{createdOrder.estimatedDelivery}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/track-order"
                search={{ orderNumber: createdOrder.orderNumber, email: createdOrder.email }}
                className="bg-brass hover:bg-foreground hover:text-obsidian text-obsidian px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 shadow-glow"
              >
                Track Shipping Status
              </Link>
              <button
                onClick={() => setCheckoutStep('checkout')}
                className="border border-border text-foreground hover:bg-graphite px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 hover:border-brass"
              >
                Return to Portal
              </button>
            </div>
          </div>
        ) : (
          /* STANDARD CUSTOMER ACCOUNT PORTAL (CART IS EMPTY) */
          <div className="space-y-12">
            {/* Header */}
            <div className="text-center max-w-xl mx-auto">
              <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass">
                Atelier Client Desk
              </span>
              <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
              <h1 className="font-display text-3xl font-light tracking-wider uppercase">
                Customer Account
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Orders List */}
              <div className="lg:col-span-8 space-y-6">
                <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-brass border-b border-border pb-3 flex items-center gap-2">
                  <Package size={14} /> Order History
                </h3>

                {orders.length === 0 ? (
                  <div className="bg-card border border-border p-8 text-center text-muted-foreground text-xs uppercase tracking-widest leading-loose">
                    No transactions recorded yet.
                    <div className="mt-4">
                      <Link to="/shop" className="text-brass hover:underline tracking-wider font-semibold">
                        Browse Collection
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((o) => (
                      <div key={o.id} className="bg-card border border-border p-6 shadow-elegant space-y-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-border/40 pb-4">
                          <div>
                            <span className="text-[0.62rem] text-muted-foreground uppercase tracking-wider">ORDER NUMBER</span>
                            <h4 className="font-mono text-sm font-semibold text-brass mt-0.5">{o.orderNumber}</h4>
                          </div>
                          <div className="text-left sm:text-right">
                            <span className="text-[0.62rem] text-muted-foreground uppercase tracking-wider block">DATE</span>
                            <span className="text-xs text-foreground mt-0.5">{new Date(o.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                          </div>
                          <div>
                            <span className="text-[0.62rem] text-muted-foreground uppercase tracking-wider block">STATUS</span>
                            <span className={`inline-block px-2.5 py-1 text-[0.55rem] tracking-widest uppercase font-sans font-semibold border ${
                              o.fulfillmentStatus === 'DELIVERED' 
                                ? 'border-green-500/50 text-green-500 bg-green-500/5' 
                                : o.fulfillmentStatus === 'IN_TRANSIT'
                                ? 'border-amber-500/50 text-amber-500 bg-amber-500/5'
                                : 'border-brass/50 text-brass bg-brass/5'
                            }`}>
                              {o.fulfillmentStatus}
                            </span>
                          </div>
                        </div>

                        {/* Items list */}
                        <div className="space-y-3">
                          {o.lineItems.map((item, index) => (
                            <div key={index} className="flex justify-between items-center text-xs">
                              <span>
                                {item.title} <span className="text-brass uppercase tracking-widest">({item.finish})</span> <span className="text-muted-foreground">x{item.quantity}</span>
                              </span>
                              <span className="font-mono text-muted-foreground">{formatPrice(item.price * item.quantity)}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-border/40 text-xs">
                          <span className="font-semibold uppercase tracking-wider">TOTAL PAID</span>
                          <span className="font-mono text-brass font-bold text-sm">{formatPrice(o.totalPrice)}</span>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <Link
                            to="/track-order"
                            search={{ orderNumber: o.orderNumber, email: o.email }}
                            className="text-[0.62rem] tracking-[0.15em] uppercase text-brass hover:text-foreground flex items-center gap-1 transition-all duration-300 font-medium"
                          >
                            Track Shipping Package
                            <ArrowRight size={10} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Portal Info */}
              <div className="lg:col-span-4 bg-card border border-border p-6 shadow-elegant space-y-6 text-xs leading-relaxed font-light text-muted-foreground">
                <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-brass border-b border-border pb-3">
                  Concierge Desk
                </h3>
                <p>
                  Welcome to the client portal. Here you can track active logistics, look up invoice receipts, or review credentials.
                </p>
                <div className="p-4 bg-obsidian border border-border/80 text-[0.65rem] space-y-2">
                  <span className="font-semibold text-foreground uppercase tracking-widest block">Client Profile</span>
                  <div className="flex justify-between">
                    <span>Credentials</span>
                    <span className="text-brass font-medium uppercase font-mono">Active Client</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Assigned Concierge</span>
                    <span className="text-foreground">Aditya Sen</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  )
}
