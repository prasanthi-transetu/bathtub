import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { ArrowRight, SlidersHorizontal } from 'lucide-react'
import { products } from '~/data/products'

interface ShopSearchParams {
  category?: 'bathtub' | 'basin'
  sortBy?: 'price-asc' | 'price-desc' | 'featured'
}

export const Route = createFileRoute('/shop')({
  validateSearch: (search: Record<string, unknown>): ShopSearchParams => {
    return {
      category: (search.category === 'bathtub' || search.category === 'basin') ? search.category : undefined,
      sortBy: (search.sortBy === 'price-asc' || search.sortBy === 'price-desc' || search.sortBy === 'featured') ? search.sortBy : undefined,
    }
  },
  component: ShopPage,
})

function ShopPage() {
  const { category, sortBy } = Route.useSearch()
  const navigate = useNavigate({ from: Route.fullPath })

  // 1. Filter products
  let filteredProducts = [...products]
  if (category) {
    filteredProducts = filteredProducts.filter((p) => p.category === category)
  }

  // 2. Sort products
  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  const handleCategoryChange = (newCategory: 'bathtub' | 'basin' | undefined) => {
    navigate({
      search: (prev) => ({
        ...prev,
        category: newCategory,
      }),
    })
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as any
    navigate({
      search: (prev) => ({
        ...prev,
        sortBy: value === 'featured' ? undefined : value,
      }),
    })
  }

  return (
    <div className="bg-background text-foreground py-16 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.32em] uppercase text-brass">
            The Atelier Catalog
          </span>
          <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
          <h1 className="font-display text-4xl sm:text-5xl font-light tracking-wider uppercase text-foreground">
            Bespoke Elements
          </h1>
          <p className="mt-4 text-xs tracking-wider text-muted-foreground uppercase leading-relaxed font-light">
            Browse our limited selection of copper, polished metal, and hand-carved stone fixtures, engineered to endure.
          </p>
        </div>

        {/* Filter and Sort Toolbar */}
        <div className="border-b border-border/80 pb-6 mb-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          {/* Category Tabs */}
          <div className="flex items-center space-x-1 sm:space-x-3 overflow-x-auto pb-1 custom-scrollbar">
            <button
              onClick={() => handleCategoryChange(undefined)}
              className={`px-5 py-2.5 text-[0.68rem] tracking-[0.2em] uppercase transition-all duration-300 font-medium ${
                !category
                  ? 'bg-brass text-obsidian font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-graphite/40'
              }`}
            >
              All Pieces
            </button>
            <button
              onClick={() => handleCategoryChange('bathtub')}
              className={`px-5 py-2.5 text-[0.68rem] tracking-[0.2em] uppercase transition-all duration-300 font-medium ${
                category === 'bathtub'
                  ? 'bg-brass text-obsidian font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-graphite/40'
              }`}
            >
              Bathtubs
            </button>
            <button
              onClick={() => handleCategoryChange('basin')}
              className={`px-5 py-2.5 text-[0.68rem] tracking-[0.2em] uppercase transition-all duration-300 font-medium ${
                category === 'basin'
                  ? 'bg-brass text-obsidian font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-graphite/40'
              }`}
            >
              Basins
            </button>
          </div>

          {/* Sort selection */}
          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <SlidersHorizontal size={14} className="text-brass" />
            <span className="text-[0.68rem] tracking-[0.15em] uppercase text-muted-foreground">Sort By:</span>
            <select
              value={sortBy || 'featured'}
              onChange={handleSortChange}
              className="bg-card text-foreground border border-border px-4 py-2 text-xs tracking-wider focus:border-brass focus:outline-none transition-colors duration-300 font-sans"
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground tracking-widest text-xs uppercase">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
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
                  className="group block bg-card border border-border/80 hover:border-brass/80 transition-all duration-500 shadow-elegant overflow-hidden flex flex-col h-full"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-[4/5] bg-obsidian overflow-hidden border-b border-border">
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
                        {product.description}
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
        )}
      </div>
    </div>
  )
}
