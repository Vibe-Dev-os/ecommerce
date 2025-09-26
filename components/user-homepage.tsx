"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Star, Zap, Shield, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { GamingLaptop } from "@/lib/types"
import { getLaptops } from "@/lib/storage"

export function UserHomepage() {
  const [allLaptops, setAllLaptops] = useState<GamingLaptop[]>([])

  useEffect(() => {
    const laptops = getLaptops()
    // Get all laptops, prioritizing in-stock and highest rated
    const sortedLaptops = laptops
      .sort((a, b) => {
        // First sort by stock status (in-stock first)
        if (a.inStock && !b.inStock) return -1
        if (!a.inStock && b.inStock) return 1
        // Then by rating (highest first)
        return b.rating - a.rating
      })
    setAllLaptops(sortedLaptops)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        {/* Gaming Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-green-400/15 rounded-full blur-2xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4 text-sm font-medium px-4 py-1">
                GAMING UNLEASHED
              </Badge>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-white mb-6 leading-tight">
              DOMINATE THE
              <span className="text-transparent bg-gradient-to-r from-green-400 to-green-600 bg-clip-text block">
                BATTLEFIELD
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Experience ultimate gaming performance with cutting-edge laptops engineered for victory. 
              <span className="text-green-400 font-semibold">Precision. Power. Perfection.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                asChild 
                className="text-lg px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-black font-bold border-0 shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-green-500/40 hover:scale-105"
              >
                <Link href="/products">
                  SHOP NOW
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                asChild 
                className="text-lg px-8 py-4 border-green-500/50 text-green-400 hover:bg-green-500/10 hover:border-green-400 transition-all duration-300"
              >
                <Link href="/products?sort=rating">ELITE COLLECTION</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-green-500/25 transition-all duration-300">
                <Zap className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">EXTREME PERFORMANCE</h3>
              <p className="text-gray-400 leading-relaxed">
                Latest RTX graphics and cutting-edge processors deliver 
                <span className="text-green-400 font-semibold"> uncompromising power</span>
              </p>
            </div>
            <div className="text-center group">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-green-500/25 transition-all duration-300">
                <Shield className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">ELITE CRAFTSMANSHIP</h3>
              <p className="text-gray-400 leading-relaxed">
                Military-grade materials and precision engineering for 
                <span className="text-green-400 font-semibold"> legendary durability</span>
              </p>
            </div>
            <div className="text-center group">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-green-500/25 transition-all duration-300">
                <Truck className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">LIGHTNING DELIVERY</h3>
              <p className="text-gray-400 leading-relaxed">
                Rapid deployment to your battlestation with 
                <span className="text-green-400 font-semibold"> secure shipping</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4 text-sm font-medium px-4 py-1">
              ELITE ARSENAL
            </Badge>
            <h2 className="text-4xl font-black text-white mb-4">COMPLETE ARSENAL</h2>
            <p className="text-gray-400 text-lg">All weapons available for <span className="text-green-400 font-semibold">total domination</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allLaptops.map((laptop: GamingLaptop) => (
              <Card key={laptop.id} className="group bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-green-500/50 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 overflow-hidden">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={laptop.image || "/placeholder.svg"}
                    alt={laptop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {laptop.originalPrice && (
                    <Badge className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-500 text-white border-0 font-bold">
                      SAVE ${(laptop.originalPrice - laptop.price).toLocaleString()}
                    </Badge>
                  )}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 font-bold">
                      ELITE
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 bg-gray-800/50">
                  <div className="mb-3">
                    <p className="text-sm text-green-400 font-semibold uppercase tracking-wide">{laptop.brand}</p>
                    <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors leading-tight">
                      {laptop.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-green-400 text-green-400" />
                      <span className="text-sm font-bold ml-1 text-white">{laptop.rating}</span>
                    </div>
                    <span className="text-sm text-gray-400">({laptop.reviewCount} reviews)</span>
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
                      <span className="font-semibold text-white truncate ml-2">{laptop.specifications.processor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">GPU:</span>
                      <span className="font-semibold text-white truncate ml-2">{laptop.specifications.graphics}</span>
                    </div>
                  </div>

                  <Button 
                    asChild 
                    className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-black font-bold border-0 shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-green-500/40"
                  >
                    <Link href={`/products/${laptop.id}`}>DEPLOY NOW</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {allLaptops.length > 12 && (
            <div className="text-center mt-12">
              <p className="text-gray-400 mb-4">
                Showing all <span className="text-green-400 font-bold">{allLaptops.length}</span> elite gaming weapons
              </p>
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="border-green-500/50 text-green-400 hover:bg-green-500/10 hover:border-green-400 transition-all duration-300 px-8 py-4 text-lg font-bold"
              >
                <Link href="/products">
                  ADVANCED FILTERS <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Link href="/" className="text-3xl font-black text-white mb-4 inline-block">
              GAME<span className="text-green-400">FORGE</span>
            </Link>
            <p className="text-gray-400 mb-6 text-lg">Elite gaming machines for <span className="text-green-400 font-semibold">champions</span></p>
            <div className="flex justify-center gap-8">
              <Link href="/products" className="text-gray-400 hover:text-green-400 transition-colors font-semibold uppercase tracking-wide">
                Arsenal
              </Link>
              <Link href="/login" className="text-gray-400 hover:text-green-400 transition-colors font-semibold uppercase tracking-wide">
                Command Center
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
