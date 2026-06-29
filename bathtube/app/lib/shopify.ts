import { products, Product } from '~/data/products'

// Config for Shopify Storefront API
const SHOPIFY_STOREFRONT_DOMAIN = typeof window !== 'undefined' ? (window as any).__SHOPIFY_DOMAIN || '' : ''
const SHOPIFY_STOREFRONT_TOKEN = typeof window !== 'undefined' ? (window as any).__SHOPIFY_TOKEN || '' : ''
const API_VERSION = '2025-07'

export interface ShopifyOrder {
  id: string
  orderNumber: string
  email: string
  createdAt: string
  totalPrice: number
  subtotalPrice: number
  shippingAddress: {
    firstName: string
    lastName: string
    address1: string
    city: string
    province: string
    zip: string
    country: string
  }
  lineItems: Array<{
    title: string
    quantity: number
    finish: string
    price: number
  }>
  fulfillmentStatus: 'UNFULFILLED' | 'IN_TRANSIT' | 'DELIVERED'
  estimatedDelivery: string
}

class ShopifyClient {
  private isMock: boolean

  constructor() {
    // Falls back to mock if keys are not provided
    this.isMock = !SHOPIFY_STOREFRONT_DOMAIN || !SHOPIFY_STOREFRONT_TOKEN
  }

  async fetchStorefront(query: string, variables = {}) {
    if (this.isMock) {
      throw new Error('Shopify client is in mock mode')
    }

    try {
      const response = await fetch(`https://${SHOPIFY_STOREFRONT_DOMAIN}/api/${API_VERSION}/graphql.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
        },
        body: JSON.stringify({ query, variables }),
      })

      if (!response.ok) {
        throw new Error(`Shopify API error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.warn('Shopify fetch failed, running in mock fallback', error)
      throw error
    }
  }

  // Get all products
  async getProducts(): Promise<Product[]> {
    if (this.isMock) {
      return products
    }

    const query = `
      query GetProducts {
        products(first: 20) {
          edges {
            node {
              id
              title
              handle
              description
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 5) {
                edges {
                  node {
                    url
                    altText
                  }
                }
              }
              variants(first: 10) {
                edges {
                  node {
                    id
                    title
                    price {
                      amount
                    }
                    selectedOptions {
                      name
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
    `

    try {
      const res = await this.fetchStorefront(query)
      if (res.errors) throw new Error(res.errors[0].message)

      return res.data.products.edges.map(({ node }: any) => {
        // Map Shopify response to internal format
        const price = parseFloat(node.priceRange.minVariantPrice.amount)
        const image = node.images.edges[0]?.node.url || ''
        const finishes = Array.from(
          new Set(
            node.variants.edges.flatMap(({ node: v }: any) =>
              v.selectedOptions
                .filter((o: any) => o.name.toLowerCase() === 'finish' || o.name.toLowerCase() === 'color')
                .map((o: any) => o.value)
            )
          )
        ) as string[]

        return {
          id: node.id,
          title: node.title,
          handle: node.handle,
          price: isNaN(price) ? 0 : price,
          image,
          category: node.handle.includes('basin') ? 'basin' : 'bathtub',
          finishes: finishes.length > 0 ? finishes : ['Standard'],
          description: node.description,
          details: ['Premium Shopify imported piece', 'Authentic design and craftsmanship'],
          dimensions: 'Standard Spec',
          weight: 'Standard Weight'
        }
      })
    } catch (e) {
      console.warn('Fallback to mock products due to API error:', e)
      return products
    }
  }

  // Create checkout session / order simulation
  async createMockOrder(orderData: Omit<ShopifyOrder, 'id' | 'orderNumber' | 'createdAt' | 'fulfillmentStatus' | 'estimatedDelivery'>): Promise<ShopifyOrder> {
    const orderNumber = `MN-${Math.floor(100000 + Math.random() * 900000)}`
    const id = `gid://shopify/Order/${Math.floor(10000000 + Math.random() * 90000000)}`
    
    // Add 10 days delivery time
    const deliveryDate = new Date()
    deliveryDate.setDate(deliveryDate.getDate() + 8)

    const order: ShopifyOrder = {
      ...orderData,
      id,
      orderNumber,
      createdAt: new Date().toISOString(),
      fulfillmentStatus: 'UNFULFILLED',
      estimatedDelivery: deliveryDate.toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    // Save order in mock storage
    if (typeof window !== 'undefined') {
      const existingOrders = JSON.parse(localStorage.getItem('maison-noir-orders') || '[]')
      localStorage.setItem('maison-noir-orders', JSON.stringify([order, ...existingOrders]))
    }

    return order
  }

  // Lookup order
  async getOrder(orderNumber: string, email: string): Promise<ShopifyOrder | null> {
    if (typeof window === 'undefined') return null
    
    const orders = JSON.parse(localStorage.getItem('maison-noir-orders') || '[]') as ShopifyOrder[]
    const found = orders.find(
      (o) => o.orderNumber.trim().toLowerCase() === orderNumber.trim().toLowerCase() && 
             o.email.trim().toLowerCase() === email.trim().toLowerCase()
    )

    if (!found) return null

    // Dynamically update status based on date for cool simulation
    const created = new Date(found.createdAt).getTime()
    const now = new Date().getTime()
    const diffHours = (now - created) / (1000 * 60 * 60)

    let updatedStatus: 'UNFULFILLED' | 'IN_TRANSIT' | 'DELIVERED' = 'UNFULFILLED'
    if (diffHours > 24) {
      updatedStatus = 'DELIVERED'
    } else if (diffHours > 2) {
      updatedStatus = 'IN_TRANSIT'
    }

    if (updatedStatus !== found.fulfillmentStatus) {
      found.fulfillmentStatus = updatedStatus
      localStorage.setItem('maison-noir-orders', JSON.stringify(orders))
    }

    return found
  }
}

export const shopify = new ShopifyClient()
