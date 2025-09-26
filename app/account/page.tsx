"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, LogOut, ShoppingCart, Heart, Settings, Mail, Calendar } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/ui/navigation"
import { getCartItemCount, getWishlistItemCount } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"

export default function AccountPage() {
  const { user, logout: authLogout } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(0)

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    // Update counts
    setCartCount(getCartItemCount())
    setWishlistCount(getWishlistItemCount())

    // Listen for storage changes
    const handleStorageChange = () => {
      setCartCount(getCartItemCount())
      setWishlistCount(getWishlistItemCount())
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [user, router])

  const handleLogout = () => {
    authLogout()
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account.",
    })
    router.push("/")
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">My Account</h1>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="md:col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Name</label>
                  <p className="text-lg font-semibold">{user.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <p>{user.email}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Role</label>
                  <div>
                    <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                      {user.role === "admin" ? "Administrator" : "Customer"}
                    </Badge>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Member Since</label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <p>{new Date(user.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Cart Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{cartCount}</div>
                  <p className="text-muted-foreground mb-4">Items in your cart</p>
                  <Button asChild className="w-full">
                    <a href="/cart">View Cart</a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Wishlist Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{wishlistCount}</div>
                  <p className="text-muted-foreground mb-4">Items in your wishlist</p>
                  <Button asChild variant="outline" className="w-full">
                    <a href="/wishlist">View Wishlist</a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="md:col-span-2 lg:col-span-3">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <Button asChild variant="outline" className="h-auto p-4 flex-col gap-2">
                    <a href="/products">
                      <ShoppingCart className="h-6 w-6" />
                      <span>Browse Products</span>
                    </a>
                  </Button>
                  
                  <Button asChild variant="outline" className="h-auto p-4 flex-col gap-2">
                    <a href="/cart">
                      <ShoppingCart className="h-6 w-6" />
                      <span>View Cart</span>
                    </a>
                  </Button>
                  
                  <Button asChild variant="outline" className="h-auto p-4 flex-col gap-2">
                    <a href="/wishlist">
                      <Heart className="h-6 w-6" />
                      <span>View Wishlist</span>
                    </a>
                  </Button>

                  <Button asChild variant="outline" className="h-auto p-4 flex-col gap-2">
                    <a href="/orders">
                      <ShoppingCart className="h-6 w-6" />
                      <span>My Orders</span>
                    </a>
                  </Button>

                  {user.role === "admin" && (
                    <Button asChild variant="outline" className="h-auto p-4 flex-col gap-2">
                      <a href="/admin">
                        <Settings className="h-6 w-6" />
                        <span>Admin Panel</span>
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Logout Section */}
            <Card className="md:col-span-2 lg:col-span-3 border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive">Account Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Sign Out</h3>
                    <p className="text-sm text-muted-foreground">
                      Sign out of your account. You'll need to sign in again to access your account.
                    </p>
                  </div>
                  <Button 
                    variant="destructive" 
                    onClick={handleLogout}
                    className="flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
