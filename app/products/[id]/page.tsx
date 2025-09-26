"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Star, Heart, ShoppingCart, Cpu, HardDrive, Monitor, Zap, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/ui/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import type { GamingLaptop } from "@/lib/types"
import { getProductById, initializeStorage, addToCart as addToCartUtil, isInCart as checkIsInCart, addToWishlist, removeFromWishlist, isInWishlist as checkIsInWishlist } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [laptop, setLaptop] = useState<GamingLaptop | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [isInCart, setIsInCart] = useState(false)

  useEffect(() => {
    initializeStorage()

    if (params.id) {
      const foundLaptop = getProductById(params.id as string)
      if (foundLaptop) {
        setLaptop(foundLaptop)

        // Check if item is in wishlist and cart
        setIsInWishlist(checkIsInWishlist(params.id as string))
        setIsInCart(checkIsInCart(params.id as string))
      } else {
        router.push("/products")
      }
    }
    setLoading(false)
  }, [params.id, router])

  const addToCart = () => {
    if (!user) {
      router.push("/login")
      return
    }

    addToCartUtil(params.id as string, 1)
    setIsInCart(true)
    
    // Show success toast
    toast({
      title: "Added to cart!",
      description: `${laptop?.name} has been added to your cart.`,
    })
  }

  const toggleWishlist = () => {
    if (!user) {
      router.push("/login")
      return
    }

    if (isInWishlist) {
      removeFromWishlist(params.id as string)
      setIsInWishlist(false)
      toast({
        title: "Removed from wishlist",
        description: `${laptop?.name} has been removed from your wishlist.`,
      })
    } else {
      addToWishlist(params.id as string)
      setIsInWishlist(true)
      toast({
        title: "Added to wishlist!",
        description: `${laptop?.name} has been added to your wishlist.`,
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!laptop) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Button asChild>
            <Link href="/products">Back to Products</Link>
          </Button>
        </div>
      </div>
    )
  }

  const allImages = [laptop.image, ...laptop.images].filter(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4 -ml-4 text-gray-300 hover:text-green-400 hover:bg-green-500/10">
            <Link href="/products">
              <ArrowLeft className="h-4 w-4 mr-2" />
              BACK TO ARSENAL
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-video rounded-lg overflow-hidden bg-gray-800 border border-gray-700">
              <img
                src={allImages[selectedImage] || laptop.image}
                alt={laptop.name}
                className="w-full h-full object-cover"
              />
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-green-500" : "border-gray-600 hover:border-green-400"
                    }`}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`${laptop.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4 text-sm font-medium px-4 py-1">
                ELITE WEAPON
              </Badge>
              <p className="text-green-400 font-semibold uppercase tracking-wide mb-2">{laptop.brand}</p>
              <h1 className="text-4xl font-black text-white mb-4 text-balance leading-tight">{laptop.name}</h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-green-400 text-green-400" />
                  <span className="font-bold ml-1 text-white text-lg">{laptop.rating}</span>
                </div>
                <span className="text-gray-400">({laptop.reviewCount} reviews)</span>
                <Badge className={laptop.inStock ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-red-500/20 text-red-400 border-red-500/30"}>
                  {laptop.inStock ? "READY FOR DEPLOYMENT" : "OUT OF STOCK"}
                </Badge>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-5xl font-black text-green-400">${laptop.price.toLocaleString()}</span>
                {laptop.originalPrice && (
                  <>
                    <span className="text-2xl text-gray-500 line-through">
                      ${laptop.originalPrice.toLocaleString()}
                    </span>
                    <Badge className="bg-gradient-to-r from-red-600 to-red-500 text-white border-0 font-bold text-lg px-4 py-2">
                      SAVE ${(laptop.originalPrice - laptop.price).toLocaleString()}
                    </Badge>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-black font-bold border-0 shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-green-500/40" 
                  disabled={!laptop.inStock} 
                  onClick={addToCart}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {isInCart ? "ADDED TO CART" : "ADD TO CART"}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className={`border-green-500/50 hover:bg-green-500/10 hover:border-green-400 ${isInWishlist ? "bg-green-500/20 text-green-400 border-green-500" : "text-green-400"}`}
                  onClick={toggleWishlist}
                >
                  <Heart className={`h-5 w-5 ${isInWishlist ? "fill-current" : ""}`} />
                </Button>
              </div>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full border-green-500/50 text-green-400 hover:bg-green-500/10 hover:border-green-400"
                disabled={!laptop.inStock}
                onClick={() => {
                  addToCart()
                  router.push("/checkout")
                }}
              >
                BUY NOW - INSTANT DEPLOYMENT
              </Button>
            </div>
          </div>
        </div>

        {/* Description and Features Section */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Description */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">WEAPON BRIEFING</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              Unleash your gaming potential with the Predator Helios 16. Built for serious gamers, it combines powerful hardware with advanced cooling technology for sustained peak performance.
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">TACTICAL ADVANTAGES</h3>
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-white font-medium">AeroBlade 3D Fans</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-white font-medium">PredatorSense Software</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-white font-medium">DTS:X Ultra Audio</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-white font-medium">Killer Wi-Fi 6E</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span className="text-white font-medium">Thunderbolt 4</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4 text-sm font-medium px-4 py-1">
              TECHNICAL SPECS
            </Badge>
            <h2 className="text-4xl font-black text-white mb-4">WEAPON SPECIFICATIONS</h2>
            <p className="text-gray-400 text-lg">Complete technical breakdown of this <span className="text-green-400 font-semibold">elite weapon</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center">
                    <Cpu className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="font-bold text-white text-lg">PROCESSOR</h3>
                </div>
                <p className="text-gray-300 font-medium">{laptop.specifications.processor}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="font-bold text-white text-lg">GRAPHICS</h3>
                </div>
                <p className="text-gray-300 font-medium">{laptop.specifications.graphics}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center">
                    <HardDrive className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="font-bold text-white text-lg">MEMORY & STORAGE</h3>
                </div>
                <div className="space-y-2 text-gray-300 font-medium">
                  <p>{laptop.specifications.ram}</p>
                  <p>{laptop.specifications.storage}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center">
                    <Monitor className="h-6 w-6 text-green-400" />
                  </div>
                  <h3 className="font-bold text-white text-lg">DISPLAY</h3>
                </div>
                <p className="text-gray-300 font-medium">{laptop.specifications.display}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center">
                    <div className="h-6 w-6 bg-green-400 rounded-sm" />
                  </div>
                  <h3 className="font-bold text-white text-lg">PHYSICAL SPECS</h3>
                </div>
                <div className="space-y-2 text-gray-300 font-medium">
                  <p>Weight: {laptop.specifications.weight}</p>
                  <p>Battery: {laptop.specifications.battery}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
