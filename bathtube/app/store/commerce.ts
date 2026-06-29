import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: string
  title: string
  handle: string
  price: number
  image: string
  finish: string
  quantity: number
  category: string
}

export interface Product {
  id: string
  title: string
  handle: string
  price: number
  image: string
  category: 'bathtub' | 'basin'
  finishes: string[]
  description: string
  details: string[]
  dimensions: string
  weight: string
}

interface CommerceState {
  cart: CartItem[]
  wishlist: string[] // Array of product handles
  isCartOpen: boolean
  isWishlistOpen: boolean
  setCartOpen: (open: boolean) => void
  setWishlistOpen: (open: boolean) => void
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  removeFromCart: (id: string, finish: string) => void
  updateQuantity: (id: string, finish: string, quantity: number) => void
  toggleWishlist: (handle: string) => void
  clearCart: () => void
}

export const useCommerceStore = create<CommerceState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,
      isWishlistOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      setWishlistOpen: (open) => set({ isWishlistOpen: open }),
      addToCart: (newItem, quantity = 1) =>
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (item) => item.id === newItem.id && item.finish === newItem.finish
          )

          let newCart
          if (existingIndex > -1) {
            newCart = [...state.cart]
            newCart[existingIndex].quantity += quantity
          } else {
            newCart = [...state.cart, { ...newItem, quantity }]
          }

          return { cart: newCart, isCartOpen: true }
        }),
      removeFromCart: (id, finish) =>
        set((state) => ({
          cart: state.cart.filter((item) => !(item.id === id && item.finish === finish)),
        })),
      updateQuantity: (id, finish, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id && item.finish === finish ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),
      toggleWishlist: (handle) =>
        set((state) => {
          const exists = state.wishlist.includes(handle)
          const newWishlist = exists
            ? state.wishlist.filter((h) => h !== handle)
            : [...state.wishlist, handle]
          return { wishlist: newWishlist }
        }),
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: 'maison-noir-commerce',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    }
  )
)
