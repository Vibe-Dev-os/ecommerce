"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

interface CartWishlistButtonsProps {
  productId: string
  inStock?: boolean
  className?: string
}

export function CartWishlistButtons({ productId, inStock = true, className }: CartWishlistButtonsProps) {
  const router = useRouter()
  const { user } = useAuth()
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [isInCart, setIsInCart] = useState(false)

  useEffect(() => {
    // Check if item is in wishlist and cart
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]")
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setIsInWishlist(wishlist.includes(productId))
    setIsInCart(cart.some((item: any) => item.productId === productId))
  }, [productId])

  const addToCart = () => {
    if (!user) {
      router.push("/login")
      return
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const existingItem = cart.find((item: any) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({ productId, quantity: 1 })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    setIsInCart(true)

    // Trigger storage event for navigation update
    window.dispatchEvent(new Event("storage"))
  }

  const toggleWishlist = () => {
    if (!user) {
      router.push("/login")
      return
    }

    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]")

    if (isInWishlist) {
      const updatedWishlist = wishlist.filter((id: string) => id !== productId)
      localStorage.setItem("wishlist", JSON.stringify(updatedWishlist))
      setIsInWishlist(false)
    } else {
      wishlist.push(productId)
      localStorage.setItem("wishlist", JSON.stringify(wishlist))
      setIsInWishlist(true)
    }

    // Trigger storage event for navigation update
    window.dispatchEvent(new Event("storage"))
  }

  return (
    <div className={`flex gap-2 ${className}`}>
      <Button variant="outline" size="sm" onClick={addToCart} disabled={!inStock} className="flex-1 bg-transparent">
        <ShoppingCart className="h-4 w-4 mr-2" />
        {isInCart ? "In Cart" : "Add to Cart"}
      </Button>
      <Button variant={isInWishlist ? "default" : "outline"} size="sm" onClick={toggleWishlist}>
        <Heart className={`h-4 w-4 ${isInWishlist ? "fill-current" : ""}`} />
      </Button>
    </div>
  )
}
