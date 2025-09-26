import type { GamingLaptop, User, CartItem, WishlistItem, Order, OrderItem, ShippingAddress } from "./types"
import { mockLaptops, mockUsers } from "./mock-data"

// Local storage keys
const STORAGE_KEYS = {
  LAPTOPS: "gaming-store-laptops",
  USERS: "gaming-store-users",
  CURRENT_USER: "gaming-store-current-user",
  CART: "gaming-store-cart",
  WISHLIST: "gaming-store-wishlist",
  ORDERS: "gaming-store-orders",
} as const

// Initialize storage with mock data if empty
export const initializeStorage = () => {
  if (typeof window === "undefined") return

  if (!localStorage.getItem(STORAGE_KEYS.LAPTOPS)) {
    localStorage.setItem(STORAGE_KEYS.LAPTOPS, JSON.stringify(mockLaptops))
  }

  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(mockUsers))
  }
}

// Laptop operations
export const getProducts = (): GamingLaptop[] => {
  if (typeof window === "undefined") return mockLaptops

  const stored = localStorage.getItem(STORAGE_KEYS.LAPTOPS)
  return stored ? JSON.parse(stored) : mockLaptops
}

export const saveProducts = (laptops: GamingLaptop[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.LAPTOPS, JSON.stringify(laptops))
}

export const getProductById = (id: string): GamingLaptop | undefined => {
  const laptops = getProducts()
  return laptops.find((laptop) => laptop.id === id)
}

export const getLaptops = getProducts
export const saveLaptops = saveProducts
export const getLaptopById = getProductById

// User operations
export const getUsers = (): User[] => {
  if (typeof window === "undefined") return mockUsers

  const stored = localStorage.getItem(STORAGE_KEYS.USERS)
  return stored ? JSON.parse(stored) : mockUsers
}

export const getCurrentUser = (): User | null => {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
  return stored ? JSON.parse(stored) : null
}

export const setCurrentUser = (user: User | null) => {
  if (typeof window === "undefined") return

  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user))
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
  }
}

// Cart operations
export const getCart = (): CartItem[] => {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEYS.CART)
  return stored ? JSON.parse(stored) : []
}

export const saveCart = (cart: CartItem[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart))
}

export const addToCart = (productId: string, quantity: number = 1): CartItem[] => {
  const cart = getCart()
  const existingItem = cart.find(item => item.productId === productId)
  
  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({ productId, quantity })
  }
  
  saveCart(cart)
  
  // Trigger storage event for navigation update
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("storage"))
  }
  
  return cart
}

export const removeFromCart = (productId: string): CartItem[] => {
  const cart = getCart()
  const updatedCart = cart.filter(item => item.productId !== productId)
  saveCart(updatedCart)
  
  // Trigger storage event for navigation update
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("storage"))
  }
  
  return updatedCart
}

export const updateCartQuantity = (productId: string, quantity: number): CartItem[] => {
  if (quantity <= 0) {
    return removeFromCart(productId)
  }
  
  const cart = getCart()
  const item = cart.find(item => item.productId === productId)
  
  if (item) {
    item.quantity = quantity
    saveCart(cart)
    
    // Trigger storage event for navigation update
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("storage"))
    }
  }
  
  return cart
}

export const getCartItemCount = (): number => {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.quantity, 0)
}

export const isInCart = (productId: string): boolean => {
  const cart = getCart()
  return cart.some(item => item.productId === productId)
}

// Wishlist operations
export const getWishlist = (): WishlistItem[] => {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEYS.WISHLIST)
  return stored ? JSON.parse(stored) : []
}

export const saveWishlist = (wishlist: WishlistItem[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist))
}

export const addToWishlist = (productId: string): WishlistItem[] => {
  const wishlist = getWishlist()
  const existingItem = wishlist.find(item => item.laptopId === productId)
  
  if (!existingItem) {
    const newItem: WishlistItem = {
      id: `wishlist-${Date.now()}`,
      laptopId: productId,
      addedAt: new Date().toISOString()
    }
    wishlist.push(newItem)
    saveWishlist(wishlist)
    
    // Trigger storage event for navigation update
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("storage"))
    }
  }
  
  return wishlist
}

export const removeFromWishlist = (productId: string): WishlistItem[] => {
  const wishlist = getWishlist()
  const updatedWishlist = wishlist.filter(item => item.laptopId !== productId)
  saveWishlist(updatedWishlist)
  
  // Trigger storage event for navigation update
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("storage"))
  }
  
  return updatedWishlist
}

export const isInWishlist = (productId: string): boolean => {
  const wishlist = getWishlist()
  return wishlist.some(item => item.laptopId === productId)
}

export const getWishlistItemCount = (): number => {
  return getWishlist().length
}

// Order operations
export const getOrders = (): Order[] => {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEYS.ORDERS)
  return stored ? JSON.parse(stored) : []
}

export const saveOrders = (orders: Order[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
}

export const createOrder = (
  userId: string,
  cartItems: CartItem[],
  shippingAddress: ShippingAddress,
  paymentMethod: "cash_on_delivery" | "bank_transfer" | "gcash",
  notes?: string
): Order => {
  const products = getProducts()
  const orderItems: OrderItem[] = cartItems.map(item => {
    const product = products.find(p => p.id === item.productId)
    return {
      productId: item.productId,
      productName: product?.name || "Unknown Product",
      productImage: product?.images[0] || "/placeholder.svg",
      price: product?.price || 0,
      quantity: item.quantity
    }
  })

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 1000 ? 0 : 50 // Free shipping over $1000
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  const order: Order = {
    id: `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    items: orderItems,
    shippingAddress,
    subtotal,
    shipping,
    tax,
    total,
    status: "pending",
    paymentMethod,
    orderDate: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
    notes
  }

  const orders = getOrders()
  orders.push(order)
  saveOrders(orders)

  return order
}

export const getOrderById = (orderId: string): Order | undefined => {
  const orders = getOrders()
  return orders.find(order => order.id === orderId)
}

export const getUserOrders = (userId: string): Order[] => {
  const orders = getOrders()
  return orders.filter(order => order.userId === userId).sort((a, b) => 
    new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
  )
}

export const updateOrderStatus = (orderId: string, status: Order["status"], trackingNumber?: string): boolean => {
  const orders = getOrders()
  const orderIndex = orders.findIndex(order => order.id === orderId)
  
  if (orderIndex === -1) return false
  
  orders[orderIndex].status = status
  if (trackingNumber) {
    orders[orderIndex].trackingNumber = trackingNumber
  }
  
  saveOrders(orders)
  return true
}

export const clearCart = () => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]))
  
  // Trigger storage event for navigation update
  window.dispatchEvent(new Event("storage"))
}
