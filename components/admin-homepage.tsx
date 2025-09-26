"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, Package, TrendingUp, Users, Eye, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { GamingLaptop } from "@/lib/types"
import { getLaptops } from "@/lib/storage"

export function AdminHomepage() {
  const [laptops, setLaptops] = useState<GamingLaptop[]>([])
  const [stats, setStats] = useState({
    totalProducts: 0,
    inStock: 0,
    outOfStock: 0,
    totalValue: 0,
  })

  useEffect(() => {
    const allLaptops = getLaptops()
    setLaptops(allLaptops)

    // Calculate stats
    const inStock = allLaptops.filter((l) => l.inStock).length
    const outOfStock = allLaptops.length - inStock
    const totalValue = allLaptops.reduce((sum, laptop) => sum + laptop.price, 0)

    setStats({
      totalProducts: allLaptops.length,
      inStock,
      outOfStock,
      totalValue,
    })
  }, [])

  return (
    <>
      {/* Admin Header */}
      <section className="py-12 bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Admin <span className="text-primary">Dashboard</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Manage your gaming laptop inventory and monitor store performance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/admin">
                  <Plus className="mr-2 h-5 w-5" />
                  Manage Products
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <Link href="/products">
                  <Eye className="mr-2 h-5 w-5" />
                  View Store
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalProducts}</div>
                <p className="text-xs text-muted-foreground">Gaming laptops in catalog</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">In Stock</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.inStock}</div>
                <p className="text-xs text-muted-foreground">Available for purchase</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
                <Users className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{stats.outOfStock}</div>
                <p className="text-xs text-muted-foreground">Need restocking</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${stats.totalValue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Inventory value</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Products */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Recent Products</h2>
              <Button asChild variant="outline">
                <Link href="/admin">View All Products</Link>
              </Button>
            </div>

            <div className="grid gap-4">
              {laptops.slice(0, 5).map((laptop) => (
                <Card key={laptop.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <img
                          src={laptop.image || "/placeholder.svg"}
                          alt={laptop.name}
                          className="w-20 h-16 object-cover rounded-lg bg-muted"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-foreground truncate">{laptop.name}</h3>
                            <p className="text-sm text-muted-foreground">{laptop.brand}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={laptop.inStock ? "default" : "destructive"}>
                              {laptop.inStock ? "In Stock" : "Out of Stock"}
                            </Badge>
                            <span className="font-bold text-lg">${laptop.price.toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">
                            Rating: {laptop.rating}/5 ({laptop.reviewCount} reviews)
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/products/${laptop.id}`}>
                                <Eye className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                              <Link href="/admin">
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center p-6">
              <Plus className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-lg font-semibold mb-2">Add New Product</h3>
              <p className="text-muted-foreground mb-4">Add a new gaming laptop to your inventory</p>
              <Button asChild className="w-full">
                <Link href="/admin">Add Product</Link>
              </Button>
            </Card>

            <Card className="text-center p-6">
              <Package className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-lg font-semibold mb-2">Manage Inventory</h3>
              <p className="text-muted-foreground mb-4">Update stock levels and product details</p>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/admin">Manage Products</Link>
              </Button>
            </Card>

            <Card className="text-center p-6">
              <Eye className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-lg font-semibold mb-2">Preview Store</h3>
              <p className="text-muted-foreground mb-4">See how customers view your store</p>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/products">View Store</Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
