import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Heart, ShoppingBag, Ruler, Shield, Compass, Sparkles } from 'lucide-react'
import { products } from '~/data/products'
import { useCommerceStore } from '~/store/commerce'
import canvasConfetti from 'canvas-confetti'

export const Route = createFileRoute('/product/$handle')({
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const { handle } = Route.useParams()
  const { addToCart, wishlist, toggleWishlist } = useCommerceStore()

  // Find product by handle
  const product = products.find((p) => p.handle === handle)

  if (!product) {
    return (
      <div className="bg-background text-foreground h-[60vh] flex flex-col items-center justify-center font-sans space-y-4">
        <h2 className="text-xl uppercase tracking-widest">Piece Not Found</h2>
        <Link to="/shop" className="text-brass text-sm tracking-wider hover:underline">
          Return to Collection
        </Link>
      </div>
    )
  }

  // Visualizer States
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0])
  const [lighting, setLighting] = useState<'candle' | 'tungsten' | 'vitrine'>('vitrine')
  const [viewAngle, setViewAngle] = useState<'front' | 'closeup' | 'showroom'>('front')
  const [activeTab, setActiveTab] = useState<'specs' | 'craft' | 'shipping'>('specs')

  const isSaved = wishlist.includes(product.handle)

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.price)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      handle: product.handle,
      price: product.price,
      image: product.image,
      finish: selectedFinish,
      category: product.category,
    }, 1)

    // Explode minor golden confetti
    canvasConfetti({
      particleCount: 40,
      spread: 60,
      colors: ['#c6a052', '#eed49f', '#f5e0dc'],
      origin: { y: 0.8 }
    })
  }

  // Custom visualizer styles based on lighting & perspective selections
  const getLightingFilter = () => {
    switch (lighting) {
      case 'candle':
        return 'brightness(0.85) contrast(1.1) sepia(0.3) saturate(1.2)'
      case 'tungsten':
        return 'brightness(0.9) contrast(1.05) hue-rotate(15deg) saturate(1.1)'
      case 'vitrine':
      default:
        return 'brightness(0.8) contrast(1.2) saturate(0.9) grayscale(0.15)'
    }
  }

  const getAngleTransform = () => {
    switch (viewAngle) {
      case 'closeup':
        return 'scale(1.4) translate(-5%, 5%)'
      case 'showroom':
        return 'scale(0.8) translate(0%, -5%)'
      case 'front':
      default:
        return 'scale(1) translate(0, 0)'
    }
  }

  return (
    <div className="bg-background text-foreground py-16 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="mb-10 text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground">
          <Link to="/" className="hover:text-brass transition-colors">Home</Link>
          <span className="mx-3 text-border">/</span>
          <Link to="/shop" className="hover:text-brass transition-colors">Collection</Link>
          <span className="mx-3 text-border">/</span>
          <span className="text-foreground">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* LEFT COLUMN: Live Atelier Showroom Visualizer Console */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Visualizer Display Box */}
            <div className="relative aspect-[4/3] w-full bg-obsidian border border-border overflow-hidden group shadow-elegant flex items-center justify-center">
              
              {/* Virtual Showroom Backdrop Grid (Only visible in showroom view) */}
              {viewAngle === 'showroom' && (
                <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-graphite/40 via-background to-black opacity-90 transition-all duration-500">
                  {/* Grid lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(198,160,82,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(198,160,82,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
                  
                  {/* Virtual Visitor Outline Overlay */}
                  <div className="absolute bottom-6 right-10 z-20 flex flex-col items-center opacity-60">
                    <svg className="w-24 h-48 text-muted-foreground/30 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.05)]" viewBox="0 0 100 200" fill="currentColor">
                      {/* Stylized high-fashion human silhouette looking at product */}
                      <circle cx="50" cy="30" r="16" />
                      <path d="M50 50c-15 0-25 10-25 25v45h10v60h15v-60h4v60h15v-60h10V75c0-15-10-25-25-25z" />
                    </svg>
                    <span className="text-[0.5rem] tracking-[0.25em] uppercase text-brass/75 mt-2 bg-black/60 px-2 py-0.5 border border-border">Atelier Visitor</span>
                  </div>
                </div>
              )}

              {/* Lighting Glow Filter Overlays */}
              <div 
                className={`absolute inset-0 z-10 pointer-events-none transition-all duration-700 ${
                  lighting === 'candle' 
                    ? 'bg-amber-500/10 mix-blend-color-burn animate-[pulse_3s_infinite]' 
                    : lighting === 'tungsten' 
                    ? 'bg-orange-400/5 mix-blend-color-dodge' 
                    : 'bg-transparent'
                }`}
              ></div>

              {/* Active lighting shadow spot */}
              {lighting === 'vitrine' && (
                <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,transparent_10%,rgba(0,0,0,0.85)_75%)] opacity-95 transition-all duration-700"></div>
              )}
              {lighting === 'candle' && (
                <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_45%_50%,rgba(198,160,82,0.15)_0%,transparent_60%)] transition-all duration-700"></div>
              )}

              {/* Product Visual Container */}
              <div 
                className="w-full h-full flex items-center justify-center transition-all duration-[800ms] ease-out z-0 relative"
                style={{ 
                  transform: getAngleTransform(), 
                }}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-[85%] max-w-[85%] object-contain transition-all duration-700 shadow-2xl"
                  style={{ 
                    filter: getLightingFilter(),
                  }}
                />
              </div>

              {/* Live Info Eyebrows */}
              <div className="absolute top-5 left-5 z-20 flex flex-col space-y-1 bg-black/40 backdrop-blur-md px-3 py-1.5 border border-border/60">
                <span className="text-[0.55rem] tracking-[0.3em] uppercase text-brass font-bold flex items-center gap-1">
                  <Sparkles size={8} /> LIVE SIMULATION
                </span>
                <span className="text-[0.5rem] tracking-[0.15em] text-muted-foreground uppercase">
                  PATINA: {selectedFinish}
                </span>
              </div>

              <div className="absolute bottom-5 left-5 z-20 bg-black/40 backdrop-blur-md px-3 py-1.5 border border-border/60">
                <span className="text-[0.55rem] tracking-[0.2em] uppercase text-foreground">
                  {viewAngle === 'front' ? 'Front Editorial' : viewAngle === 'closeup' ? 'Detail Close-up (1.4x)' : 'Sanctuary Showroom Preview'}
                </span>
              </div>
            </div>

            {/* Visualizer Controls Board */}
            <div className="bg-card border border-border p-6 space-y-6">
              <h4 className="text-[0.68rem] tracking-[0.3em] uppercase text-brass font-medium">
                Atelier Simulator Console
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Control 1: Camera Angle */}
                <div className="space-y-2.5">
                  <label className="text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground block">View Angle</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setViewAngle('front')}
                      className={`py-2 text-[0.62rem] tracking-[0.15em] uppercase border transition-all duration-300 font-sans ${
                        viewAngle === 'front' ? 'border-brass text-brass bg-background' : 'border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Front
                    </button>
                    <button
                      onClick={() => setViewAngle('closeup')}
                      className={`py-2 text-[0.62rem] tracking-[0.15em] uppercase border transition-all duration-300 font-sans ${
                        viewAngle === 'closeup' ? 'border-brass text-brass bg-background' : 'border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Grain
                    </button>
                    <button
                      onClick={() => setViewAngle('showroom')}
                      className={`py-2 text-[0.62rem] tracking-[0.15em] uppercase border transition-all duration-300 font-sans ${
                        viewAngle === 'showroom' ? 'border-brass text-brass bg-background' : 'border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Gallery
                    </button>
                  </div>
                </div>

                {/* Control 2: Lighting Style */}
                <div className="space-y-2.5">
                  <label className="text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground block">Sanctuary Lighting</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setLighting('vitrine')}
                      className={`py-2 text-[0.62rem] tracking-[0.15em] uppercase border transition-all duration-300 ${
                        lighting === 'vitrine' ? 'border-brass text-brass bg-background' : 'border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Vitrine
                    </button>
                    <button
                      onClick={() => setLighting('candle')}
                      className={`py-2 text-[0.62rem] tracking-[0.15em] uppercase border transition-all duration-300 ${
                        lighting === 'candle' ? 'border-brass text-brass bg-background' : 'border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Candle
                    </button>
                    <button
                      onClick={() => setLighting('tungsten')}
                      className={`py-2 text-[0.62rem] tracking-[0.15em] uppercase border transition-all duration-300 ${
                        lighting === 'tungsten' ? 'border-brass text-brass bg-background' : 'border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Tungsten
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Product Detail Info */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            {/* Title, Category & Price */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[0.65rem] tracking-[0.35em] uppercase text-brass font-medium">
                  {product.category} · {product.id}
                </span>
                <span className="text-xs text-muted-foreground font-mono">INR (₹)</span>
              </div>
              
              <h1 className="font-display text-3xl sm:text-4xl font-light tracking-wide text-foreground leading-tight">
                {product.title}
              </h1>

              <div className="h-[1px] w-full bg-border/50 my-4"></div>
              
              <div className="flex items-baseline space-x-2">
                <span className="font-mono text-2xl font-light text-brass">{formattedPrice}</span>
                <span className="text-[0.65rem] text-muted-foreground tracking-widest uppercase">incl. duties</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light tracking-wide">
              {product.description}
            </p>

            {/* Finish Selector */}
            <div className="space-y-4">
              <label className="text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground block font-medium">
                Select Bespoke Finish
              </label>
              
              <div className="flex flex-wrap gap-3">
                {product.finishes.map((finish) => (
                  <button
                    key={finish}
                    onClick={() => setSelectedFinish(finish)}
                    className={`px-4 py-2.5 text-[0.68rem] tracking-wider uppercase border transition-all duration-300 ${
                      selectedFinish === finish
                        ? 'border-brass text-brass bg-graphite/40 font-semibold'
                        : 'border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                    }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart & Wishlist CTAs */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-brass hover:bg-foreground hover:text-obsidian text-obsidian py-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500 shadow-glow flex items-center justify-center gap-2"
              >
                <ShoppingBag size={14} />
                Acquire Piece
              </button>

              <button
                onClick={() => {
                  toggleWishlist(product.handle)
                  if (!isSaved) {
                    canvasConfetti({
                      particleCount: 15,
                      spread: 30,
                      colors: ['#eed49f'],
                      origin: { y: 0.8 }
                    })
                  }
                }}
                className={`px-4 border border-border hover:border-brass hover:text-brass transition-all duration-500 flex items-center justify-center ${
                  isSaved ? 'text-brass border-brass' : 'text-muted-foreground'
                }`}
                title={isSaved ? 'Remove from Saved' : 'Save Piece'}
              >
                <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Product Tabs (Specs, Craft, Shipping) */}
            <div className="border-t border-border pt-8 space-y-4">
              {/* Tab Navigation */}
              <div className="flex border-b border-border/40 pb-2 gap-6">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`text-[0.62rem] tracking-[0.2em] uppercase transition-colors duration-300 font-medium pb-2 ${
                    activeTab === 'specs' ? 'text-brass border-b border-brass font-semibold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setActiveTab('craft')}
                  className={`text-[0.62rem] tracking-[0.2em] uppercase transition-colors duration-300 font-medium pb-2 ${
                    activeTab === 'craft' ? 'text-brass border-b border-brass font-semibold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Craftsmanship
                </button>
                <button
                  onClick={() => setActiveTab('shipping')}
                  className={`text-[0.62rem] tracking-[0.2em] uppercase transition-colors duration-300 font-medium pb-2 ${
                    activeTab === 'shipping' ? 'text-brass border-b border-brass font-semibold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Shipping
                </button>
              </div>

              {/* Tab Content */}
              <div className="min-h-[100px] text-xs text-muted-foreground leading-relaxed font-light tracking-wide py-2">
                {activeTab === 'specs' && (
                  <ul className="space-y-2">
                    <li className="flex justify-between border-b border-border/30 pb-2">
                      <span className="text-foreground uppercase text-[0.6rem] tracking-[0.1em]">Dimensions</span>
                      <span>{product.dimensions}</span>
                    </li>
                    <li className="flex justify-between border-b border-border/30 pb-2">
                      <span className="text-foreground uppercase text-[0.6rem] tracking-[0.1em]">Weight</span>
                      <span>{product.weight}</span>
                    </li>
                    <li className="flex justify-between pb-2">
                      <span className="text-foreground uppercase text-[0.6rem] tracking-[0.1em]">Standard Outflow</span>
                      <span>50mm standard alignment</span>
                    </li>
                  </ul>
                )}
                {activeTab === 'craft' && (
                  <ul className="list-disc pl-4 space-y-2">
                    {product.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                )}
                {activeTab === 'shipping' && (
                  <div className="space-y-3">
                    <p>
                      Maison Noir fixtures are heavy-crated and fully insured. Delivery times range between 4-6 weeks from order approval as each selection is prepared for its custom patina hand-coat.
                    </p>
                    <p className="flex items-center gap-2 text-brass text-[0.6rem] font-semibold tracking-wider">
                      <Shield size={12} /> SECURED GLOBAL LOGISTICS · MUMBAI WAREHOUSE
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}
