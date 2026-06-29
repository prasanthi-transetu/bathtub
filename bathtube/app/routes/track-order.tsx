import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { shopify, ShopifyOrder } from '~/lib/shopify'
import { Truck, Search, Calendar, Landmark, MapPin, ClipboardList, CheckCircle } from 'lucide-react'

interface TrackOrderSearchParams {
  orderNumber?: string
  email?: string
}

export const Route = createFileRoute('/track-order')({
  validateSearch: (search: Record<string, unknown>): TrackOrderSearchParams => {
    return {
      orderNumber: typeof search.orderNumber === 'string' ? search.orderNumber : undefined,
      email: typeof search.email === 'string' ? search.email : undefined,
    }
  },
  component: TrackOrderPage,
})

function TrackOrderPage() {
  const { orderNumber, email } = Route.useSearch()
  const navigate = useNavigate({ from: Route.fullPath })

  const [orderRef, setOrderRef] = useState(orderNumber || '')
  const [emailRef, setEmailRef] = useState(email || '')
  const [order, setOrder] = useState<ShopifyOrder | null>(null)
  const [searched, setSearched] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const performLookup = async () => {
      if (orderNumber && email) {
        setErrorMsg('')
        const found = await shopify.getOrder(orderNumber, email)
        if (found) {
          setOrder(found)
        } else {
          setOrder(null)
          setErrorMsg('No bespoke transaction matches those records.')
        }
        setSearched(true)
      } else {
        setOrder(null)
        setSearched(false)
      }
    }
    performLookup()
  }, [orderNumber, email])

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (orderRef && emailRef) {
      navigate({
        search: {
          orderNumber: orderRef.trim(),
          email: emailRef.trim(),
        },
      })
    }
  }

  // Get index of shipping status
  const getStatusIndex = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return 3
      case 'IN_TRANSIT':
        return 2
      case 'UNFULFILLED':
      default:
        return 1 // Placed/Received
    }
  }

  const statusIndex = order ? getStatusIndex(order.fulfillmentStatus) : 0

  const steps = [
    {
      title: 'Order Recorded',
      desc: 'Bespoke specifications registered at Mumbai Atelier. Material sheets allocated.',
      icon: ClipboardList,
    },
    {
      title: 'Crated & Verified',
      desc: 'Bespoke hand-wax coating applied. Piece enclosed in padded shock-absorbent timber crate.',
      icon: Landmark,
    },
    {
      title: 'Concierge Transit',
      desc: 'Dispatched via premium logistics channel. En route with custom insurance coverage.',
      icon: Truck,
    },
    {
      title: 'Placed in Sanctuary',
      desc: 'Delivered and unboxed at residential destination. Signature received.',
      icon: CheckCircle,
    },
  ]

  return (
    <div className="bg-background text-foreground font-sans py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass">
            Sanctuary Logistics
          </span>
          <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
          <h1 className="font-display text-3xl sm:text-5xl font-light tracking-wider uppercase text-foreground">
            Order Tracking
          </h1>
          <p className="mt-4 text-xs tracking-wider text-muted-foreground uppercase leading-relaxed font-light">
            Inquire about the active fulfillment, crating, and delivery schedule of your selection.
          </p>
        </div>

        {/* Lookup desk search bar */}
        <div className="bg-card border border-border p-6 shadow-elegant mb-10">
          <form onSubmit={handleLookupSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end text-xs font-light tracking-wider">
            <div className="space-y-2">
              <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">Order Ref Number</label>
              <input
                type="text"
                required
                placeholder="e.g. MN-123456"
                value={orderRef}
                onChange={(e) => setOrderRef(e.target.value)}
                className="w-full bg-background border border-border focus:border-brass px-4 py-2.5 focus:outline-none transition-colors duration-300 font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground block">Registered Email</label>
              <input
                type="email"
                required
                placeholder="architect@studio.com"
                value={emailRef}
                onChange={(e) => setEmailRef(e.target.value)}
                className="w-full bg-background border border-border focus:border-brass px-4 py-2.5 focus:outline-none transition-colors duration-300"
              />
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-brass hover:bg-foreground hover:text-obsidian text-obsidian py-3 text-[0.68rem] font-semibold tracking-[0.2em] uppercase transition-all duration-500 shadow-glow flex items-center justify-center gap-2"
              >
                <Search size={12} />
                Lookup Package
              </button>
            </div>
          </form>
          {errorMsg && (
            <p className="text-destructive text-[0.68rem] tracking-wide mt-3 text-center font-medium font-sans uppercase">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Visual timeline result */}
        {searched && order && (
          <div className="bg-card border border-border p-8 shadow-elegant space-y-12 animate-fade-in">
            {/* Quick status header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/40 pb-6">
              <div>
                <span className="text-[0.62rem] text-brass tracking-[0.15em] uppercase font-semibold">bespoke parcel en route</span>
                <h3 className="font-mono text-lg font-bold text-foreground mt-0.5">{order.orderNumber}</h3>
              </div>
              
              <div className="flex items-center gap-3 font-sans text-xs tracking-wider">
                <Calendar size={15} className="text-brass" />
                <div>
                  <span className="text-muted-foreground block text-[0.62rem] uppercase">Est. Sanctuary Placement</span>
                  <span className="text-foreground font-semibold">{order.estimatedDelivery}</span>
                </div>
              </div>
            </div>

            {/* Stepper progress timeline */}
            <div className="relative pl-8 sm:pl-0 sm:grid sm:grid-cols-4 gap-4">
              
              {/* Stepper bar (Desktop) */}
              <div className="hidden sm:block absolute top-[18px] left-[12.5%] right-[12.5%] h-[1px] bg-border z-0">
                <div 
                  className="h-full bg-brass transition-all duration-1000 shadow-glow" 
                  style={{ width: `${((statusIndex - 1) / 3) * 100}%` }}
                ></div>
              </div>

              {/* Stepper items */}
              {steps.map((step, idx) => {
                const stepNum = idx + 1
                const isActive = stepNum <= statusIndex
                const isCurrent = stepNum === statusIndex
                const Icon = step.icon

                return (
                  <div key={idx} className="relative z-10 flex sm:flex-col items-start sm:items-center gap-4 sm:gap-3 text-left sm:text-center pb-8 sm:pb-0">
                    
                    {/* Visual node */}
                    <div 
                      className={`w-9 h-9 border flex items-center justify-center rounded-full transition-all duration-500 flex-shrink-0 ${
                        isActive 
                          ? 'border-brass text-brass bg-background shadow-glow' 
                          : 'border-border text-muted-foreground bg-card'
                      } ${isCurrent ? 'ring-2 ring-brass ring-offset-2 ring-offset-background' : ''}`}
                    >
                      <Icon size={14} className={isActive ? 'animate-pulse' : ''} />
                    </div>

                    {/* Description text */}
                    <div className="space-y-1 mt-1 sm:mt-0">
                      <h4 className={`text-xs font-semibold tracking-wide ${isActive ? 'text-brass' : 'text-muted-foreground'}`}>
                        {step.title}
                      </h4>
                      <p className="text-[0.68rem] text-muted-foreground leading-relaxed font-light sm:max-w-[150px] sm:mx-auto">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Delivery particulars */}
            <div className="pt-6 border-t border-border/40 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs leading-relaxed font-light text-muted-foreground">
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin size={12} className="text-brass" /> Sanctuary Address
                </h4>
                <p className="pl-4">
                  {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                  <br />
                  {order.shippingAddress.address1}
                  <br />
                  {order.shippingAddress.city}, {order.shippingAddress.province} - {order.shippingAddress.zip}
                  <br />
                  {order.shippingAddress.country}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Truck size={12} className="text-brass" /> Logistics Consort
                </h4>
                <ul className="pl-4 space-y-1">
                  <li><span className="text-foreground">Insured carrier:</span> Maison Noir Private Freight</li>
                  <li><span className="text-foreground">Transit Type:</span> Custom crated surface cargo</li>
                  <li><span className="text-foreground">Fulfillment Status:</span> <span className="text-brass uppercase font-semibold font-mono">{order.fulfillmentStatus}</span></li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
