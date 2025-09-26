"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { User, LogOut, Settings, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { getCartItemCount, getWishlistItemCount } from "@/lib/storage"
import { useAuth } from "@/components/auth/auth-provider"
import type { User as UserType } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export function Navigation() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { toast } = useToast()
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(0)

  useEffect(() => {
    // Update cart and wishlist counts
    const updateCounts = () => {
      setCartCount(getCartItemCount())
      setWishlistCount(getWishlistItemCount())
    }

    updateCounts()

    // Listen for storage changes
    const handleStorageChange = () => {
      updateCounts()
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged out successfully",
      description: "You have been signed out of your account.",
    })
    router.push("/")
  }

  return (
    <nav className="border-b border-gray-800 bg-black/95 backdrop-blur-sm sticky top-0 z-40 shadow-lg shadow-black/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-black text-white hover:text-green-400 transition-colors">
            GAME<span className="text-green-400">FORGE</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/products" className="text-gray-300 hover:text-green-400 transition-colors font-semibold uppercase tracking-wide">
              Arsenal
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                {/* Cart and Wishlist for all authenticated users */}
                <Button variant="ghost" size="sm" className="relative text-gray-300 hover:text-green-400 hover:bg-green-500/10" asChild>
                  <Link href="/wishlist">
                    <Heart className="h-4 w-4" />
                    {wishlistCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs bg-green-500 text-black font-bold">{wishlistCount}</Badge>
                    )}
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" className="relative text-gray-300 hover:text-green-400 hover:bg-green-500/10" asChild>
                  <Link href="/cart">
                    <ShoppingCart className="h-4 w-4" />
                    {cartCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs bg-green-500 text-black font-bold">{cartCount}</Badge>
                    )}
                  </Link>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 text-gray-300 hover:text-green-400 hover:bg-green-500/10 font-semibold">
                      <User className="h-4 w-4" />
                      {user.name}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {user.role === "admin" ? "Administrator" : "User"}
                      </Badge>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/account">
                        <User className="h-4 w-4 mr-2" />
                        My Account
                      </Link>
                    </DropdownMenuItem>
                    {user.role === "admin" && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin">
                          <Settings className="h-4 w-4 mr-2" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" asChild className="text-gray-300 hover:text-green-400 hover:bg-green-500/10 font-semibold">
                  <Link href="/register">JOIN FORCES</Link>
                </Button>
                <Button asChild className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-black font-bold border-0">
                  <Link href="/login">DEPLOY</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
