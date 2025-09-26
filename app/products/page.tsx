"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Search, Filter, Star, Heart, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/ui/navigation"
import type { GamingLaptop } from "@/lib/types"
import { getLaptops, initializeStorage, addToCart, isInCart, addToWishlist, removeFromWishlist, isInWishlist } from "@/lib/storage"
import { useAuth } from "@/components/auth/auth-provider"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export default function ProductsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [laptops, setLaptops] = useState<GamingLaptop[]>([])
  const [filteredLaptops, setFilteredLaptops] = useState<GamingLaptop[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [filterBrand, setFilterBrand] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [cartItems, setCartItems] = useState<string[]>([])
  const [wishlistItems, setWishlistItems] = useState<string[]>([])

  useEffect(() => {
    initializeStorage()
    const allLaptops = getLaptops()
    setLaptops(allLaptops)
    setFilteredLaptops(allLaptops)
    
    // Update cart and wishlist items state
    const updateItems = () => {
      const cartItemIds = allLaptops.filter(laptop => isInCart(laptop.id)).map(laptop => laptop.id)
      const wishlistItemIds = allLaptops.filter(laptop => isInWishlist(laptop.id)).map(laptop => laptop.id)
      setCartItems(cartItemIds)
      setWishlistItems(wishlistItemIds)
    }
    
    updateItems()
    
    // Listen for storage changes
    const handleStorageChange = () => {
      updateItems()
    }
    
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  useEffect(() => {
    let filtered = [...laptops]

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (laptop) =>
          laptop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          laptop.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
          laptop.specifications.processor.toLowerCase().includes(searchTerm.toLowerCase()) ||
          laptop.specifications.graphics.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Brand filter
    if (filterBrand !== "all") {
      filtered = filtered.filter((laptop) => laptop.brand === filterBrand)
    }

    // Price range filter
    if (priceRange !== "all") {
      switch (priceRange) {
        case "under-1000":
          filtered = filtered.filter((laptop) => laptop.price < 1000)
          break
        case "1000-1500":
          filtered = filtered.filter((laptop) => laptop.price >= 1000 && laptop.price < 1500)
          break
        case "1500-2000":
          filtered = filtered.filter((laptop) => laptop.price >= 1500 && laptop.price < 2000)
          break
        case "over-2000":
          filtered = filtered.filter((laptop) => laptop.price >= 2000)
          break
      }
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "name":
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    setFilteredLaptops(filtered)
  }, [laptops, searchTerm, sortBy, filterBrand, priceRange])

  const brands = Array.from(new Set(laptops.map((laptop) => laptop.brand))).sort()

  const handleAddToCart = (laptopId: string) => {
    if (!user) {
      router.push("/login")
      return
    }
    
    const laptop = laptops.find(l => l.id === laptopId)
    addToCart(laptopId, 1)
    setCartItems((prev: string[]) => [...prev, laptopId])
    
    // Show success toast
    toast({
      title: "Added to cart!",
      description: `${laptop?.name} has been added to your cart.`,
    })
  }

  const handleToggleWishlist = (laptopId: string) => {
    if (!user) {
      router.push("/login")
      return
    }
    
    const laptop = laptops.find(l => l.id === laptopId)
    const isCurrentlyInWishlist = wishlistItems.includes(laptopId)
    
    if (isCurrentlyInWishlist) {
      removeFromWishlist(laptopId)
      setWishlistItems(prev => prev.filter(id => id !== laptopId))
      toast({
        title: "Removed from wishlist",
        description: `${laptop?.name} has been removed from your wishlist.`,
      })
    } else {
      addToWishlist(laptopId)
      setWishlistItems(prev => [...prev, laptopId])
      toast({
        title: "Added to wishlist!",
        description: `${laptop?.name} has been added to your wishlist.`,
      })
    }
  }

  const handleBuyNow = (laptopId: string) => {
    if (!user) {
      router.push("/login")
      return
    }
    
    // Add to cart first
    addToCart(laptopId, 1)
    
    // Redirect to checkout
    router.push("/checkout")
    
    const laptop = laptops.find(l => l.id === laptopId)
    toast({
      title: "Proceeding to checkout",
      description: `${laptop?.name} added to cart. Redirecting to checkout...`,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4 text-sm font-medium px-4 py-1">
            COMPLETE ARSENAL
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">GAMING WEAPONS</h1>
          <p className="text-gray-400 text-lg">Elite machines engineered for <span className="text-green-400 font-semibold">total domination</span></p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-400" />
                <Input
                  placeholder="Search weapons..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-400 focus:border-green-500 focus:ring-green-500/20"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Select value={filterBrand} onValueChange={setFilterBrand}>
                <SelectTrigger className="w-full sm:w-40 bg-gray-800/50 border-gray-700 text-white">
                  <SelectValue placeholder="Manufacturer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Brands</SelectItem>
                  {brands.map((brand) => (
                    <SelectItem key={brand} value={brand}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-full sm:w-40 bg-gray-800/50 border-gray-700 text-white">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="under-1000">Under $1,000</SelectItem>
                  <SelectItem value="1000-1500">$1,000 - $1,500</SelectItem>
                  <SelectItem value="1500-2000">$1,500 - $2,000</SelectItem>
                  <SelectItem value="over-2000">Over $2,000</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-40 bg-gray-800/50 border-gray-700 text-white">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400 font-semibold">
            <span className="text-green-400">{filteredLaptops.length}</span> weapons ready for deployment
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLaptops.map((laptop) => (
            <Card key={laptop.id} className="group bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-green-500/50 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 overflow-hidden">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={laptop.image || "/placeholder.svg"}
                  alt={laptop.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {laptop.originalPrice && (
                    <Badge className="bg-gradient-to-r from-red-600 to-red-500 text-white border-0 font-bold">
                      SAVE ${(laptop.originalPrice - laptop.price).toLocaleString()}
                    </Badge>
                  )}
                  {!laptop.inStock && <Badge className="bg-gray-800 text-gray-400 border-gray-600">OUT OF STOCK</Badge>}
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 font-bold">
                    ELITE
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Button 
                    size="sm" 
                    variant={wishlistItems.includes(laptop.id) ? "default" : "secondary"} 
                    className="h-8 w-8 p-0"
                    onClick={() => handleToggleWishlist(laptop.id)}
                  >
                    <Heart className={`h-4 w-4 ${wishlistItems.includes(laptop.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>
              </div>

              <CardContent className="p-6 bg-gray-800/50">
                <div className="mb-3">
                  <p className="text-sm text-green-400 font-semibold uppercase tracking-wide">{laptop.brand}</p>
                  <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors line-clamp-2 leading-tight">
                    {laptop.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-green-400 text-green-400" />
                    <span className="text-sm font-bold ml-1 text-white">{laptop.rating}</span>
                  </div>
                  <span className="text-sm text-gray-400">({laptop.reviewCount})</span>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-green-400">${laptop.price.toLocaleString()}</span>
                    {laptop.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        ${laptop.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">CPU:</span>
                    <span className="font-semibold text-white truncate ml-2">
                      {laptop.specifications.processor.split(" ").slice(0, 3).join(" ")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">GPU:</span>
                    <span className="font-semibold text-white truncate ml-2">
                      {laptop.specifications.graphics.split(" ").slice(0, 3).join(" ")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">RAM:</span>
                    <span className="font-semibold text-white">{laptop.specifications.ram}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      className="flex-1 border-green-500/50 text-green-400 hover:bg-green-500/10 hover:border-green-400" 
                      disabled={!laptop.inStock || cartItems.includes(laptop.id)}
                      onClick={() => handleAddToCart(laptop.id)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {cartItems.includes(laptop.id) ? "ADDED" : "ADD TO CART"}
                    </Button>
                    <Button 
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-black font-bold border-0" 
                      disabled={!laptop.inStock}
                      onClick={() => handleBuyNow(laptop.id)}
                    >
                      BUY NOW
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" asChild className="w-full text-gray-400 hover:text-green-400 hover:bg-green-500/10">
                    <Link href={`/products/${laptop.id}`}>VIEW SPECS</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredLaptops.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">
              <Filter className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No products found</h3>
              <p>Try adjusting your search or filter criteria.</p>
            </div>
            <Button
              onClick={() => {
                setSearchTerm("")
                setFilterBrand("all")
                setPriceRange("all")
                setSortBy("name")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
