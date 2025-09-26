"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"
import { getProducts, getWishlist, removeFromWishlist as removeFromWishlistUtil, addToCart as addToCartUtil } from "@/lib/storage"
import type { Product, WishlistItem } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"
import Link from "next/link"

export default function WishlistPage() {
  const { toast } = useToast()
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const wishlist = getWishlist()
    const allProducts = getProducts()
    setWishlistItems(wishlist)
    setProducts(allProducts)
    
    // Listen for storage changes
    const handleStorageChange = () => {
      setWishlistItems(getWishlist())
    }
    
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const removeFromWishlist = (productId: string) => {
    removeFromWishlistUtil(productId)
    setWishlistItems(getWishlist())
    
    toast({
      title: "Removed from wishlist",
      description: "Item has been removed from your wishlist.",
    })
  }

  const addToCart = (productId: string) => {
    const product = products.find(p => p.id === productId)
    addToCartUtil(productId, 1)
    
    // Remove from wishlist after adding to cart
    removeFromWishlistUtil(productId)
    setWishlistItems(getWishlist())
    
    toast({
      title: "Added to cart!",
      description: `${product?.name} has been moved to your cart.`,
    })
  }

  const wishlistProducts = products.filter((product) => 
    wishlistItems.some(item => item.laptopId === product.id)
  )

  if (wishlistProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">Save your favorite gaming laptops for later!</p>
          <Button asChild>
            <Link href="/products">Browse Products</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlistProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className="relative aspect-video">
              <Image src={product.images[0] || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2 bg-background/80 hover:bg-background"
                onClick={() => removeFromWishlist(product.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <CardHeader>
              <CardTitle className="text-lg">{product.name}</CardTitle>
              <p className="text-muted-foreground">{product.brand}</p>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{product.processor}</Badge>
                <Badge variant="secondary">{product.graphics}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">${product.price.toLocaleString()}</span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => addToCart(product.id)}>
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/products/${product.id}`}>View</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
