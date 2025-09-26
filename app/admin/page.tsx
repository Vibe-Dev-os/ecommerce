"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Edit, Trash2, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { GamingLaptop } from "@/lib/types"
import { getLaptops, saveLaptops, initializeStorage } from "@/lib/storage"
import { isAdmin, getAuthUser } from "@/lib/auth"
import { ProductForm } from "@/components/admin/product-form"
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog"

export default function AdminDashboard() {
  const router = useRouter()
  const [laptops, setLaptops] = useState<GamingLaptop[]>([])
  const [editingLaptop, setEditingLaptop] = useState<GamingLaptop | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initializeStorage()

    // Check if user is admin
    if (!isAdmin()) {
      router.push("/login")
      return
    }

    setLaptops(getLaptops())
    setLoading(false)
  }, [router])

  const handleSave = (laptop: Omit<GamingLaptop, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString()

    if (editingLaptop) {
      // Update existing laptop
      const updatedLaptop: GamingLaptop = {
        ...laptop,
        id: editingLaptop.id,
        createdAt: editingLaptop.createdAt,
        updatedAt: now,
      }

      const updatedLaptops = laptops.map((l) => (l.id === editingLaptop.id ? updatedLaptop : l))

      setLaptops(updatedLaptops)
      saveLaptops(updatedLaptops)
    } else {
      // Create new laptop
      const newLaptop: GamingLaptop = {
        ...laptop,
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
      }

      const updatedLaptops = [...laptops, newLaptop]
      setLaptops(updatedLaptops)
      saveLaptops(updatedLaptops)
    }

    setShowForm(false)
    setEditingLaptop(null)
  }

  const handleDelete = (id: string) => {
    const updatedLaptops = laptops.filter((l) => l.id !== id)
    setLaptops(updatedLaptops)
    saveLaptops(updatedLaptops)
    setDeleteConfirm(null)
  }

  const handleEdit = (laptop: GamingLaptop) => {
    setEditingLaptop(laptop)
    setShowForm(true)
  }

  const handleAdd = () => {
    setEditingLaptop(null)
    setShowForm(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage gaming laptop inventory</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Welcome, {getAuthUser()?.name}</span>
              <Button onClick={handleAdd} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Product
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          {laptops.map((laptop) => (
            <Card key={laptop.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={laptop.image || "/placeholder.svg"}
                      alt={laptop.name}
                      className="w-32 h-24 object-cover rounded-lg bg-muted"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground truncate">{laptop.name}</h3>
                        <p className="text-sm text-muted-foreground">{laptop.brand}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={laptop.inStock ? "default" : "destructive"}>
                          {laptop.inStock ? "In Stock" : "Out of Stock"}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Processor:</span>
                        <p className="font-medium truncate">{laptop.specifications.processor}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Graphics:</span>
                        <p className="font-medium truncate">{laptop.specifications.graphics}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">RAM:</span>
                        <p className="font-medium">{laptop.specifications.ram}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Price:</span>
                        <p className="font-bold text-lg">${laptop.price.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Rating: {laptop.rating}/5 ({laptop.reviewCount} reviews)
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => router.push(`/products/${laptop.id}`)}
                          className="gap-1"
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEdit(laptop)} className="gap-1">
                          <Edit className="h-4 w-4" />
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setDeleteConfirm(laptop.id)}
                          className="gap-1"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {laptops.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="text-muted-foreground mb-4">
                  <Plus className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">No products found</h3>
                  <p>Get started by adding your first gaming laptop to the inventory.</p>
                </div>
                <Button onClick={handleAdd} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add First Product
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {showForm && (
        <ProductForm
          laptop={editingLaptop}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false)
            setEditingLaptop(null)
          }}
        />
      )}

      {deleteConfirm && (
        <DeleteConfirmDialog
          laptopName={laptops.find((l) => l.id === deleteConfirm)?.name || ""}
          onConfirm={() => handleDelete(deleteConfirm)}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  )
}
