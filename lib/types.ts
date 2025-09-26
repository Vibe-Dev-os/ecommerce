export interface GamingLaptop {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  description: string
  specifications: {
    processor: string
    graphics: string
    ram: string
    storage: string
    display: string
    weight: string
    battery: string
  }
  features: string[]
  inStock: boolean
  category: "gaming" | "workstation" | "ultrabook"
  rating: number
  reviewCount: number
  createdAt: string
  updatedAt: string
}

// Type alias for consistency
export type Product = GamingLaptop

export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "user"
  createdAt: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface WishlistItem {
  id: string
  laptopId: string
  addedAt: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

export interface OrderItem {
  productId: string
  productName: string
  productImage: string
  price: number
  quantity: number
}

export interface ShippingAddress {
  fullName: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  shippingAddress: ShippingAddress
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentMethod: "cash_on_delivery" | "bank_transfer" | "gcash"
  orderDate: string
  estimatedDelivery?: string
  trackingNumber?: string
  notes?: string
}
