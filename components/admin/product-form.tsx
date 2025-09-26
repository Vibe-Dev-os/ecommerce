"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { GamingLaptop } from "@/lib/types"

interface ProductFormProps {
  laptop?: GamingLaptop | null
  onSave: (laptop: Omit<GamingLaptop, "id" | "createdAt" | "updatedAt">) => void
  onCancel: () => void
}

export function ProductForm({ laptop, onSave, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: 0,
    originalPrice: 0,
    image: "",
    images: [""],
    description: "",
    specifications: {
      processor: "",
      graphics: "",
      ram: "",
      storage: "",
      display: "",
      weight: "",
      battery: "",
    },
    features: [""],
    inStock: true,
    category: "gaming" as const,
    rating: 4.0,
    reviewCount: 0,
  })

  useEffect(() => {
    if (laptop) {
      setFormData({
        name: laptop.name,
        brand: laptop.brand,
        price: laptop.price,
        originalPrice: laptop.originalPrice || 0,
        image: laptop.image,
        images: laptop.images.length > 0 ? laptop.images : [""],
        description: laptop.description,
        specifications: laptop.specifications,
        features: laptop.features.length > 0 ? laptop.features : [""],
        inStock: laptop.inStock,
        category: laptop.category,
        rating: laptop.rating,
        reviewCount: laptop.reviewCount,
      })
    }
  }, [laptop])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const cleanedData = {
      ...formData,
      images: formData.images.filter((img) => img.trim() !== ""),
      features: formData.features.filter((feature) => feature.trim() !== ""),
      originalPrice: formData.originalPrice > 0 ? formData.originalPrice : undefined,
    }

    onSave(cleanedData)
  }

  const addImageField = () => {
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ""],
    }))
  }

  const removeImageField = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const updateImage = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.map((img, i) => (i === index ? value : img)),
    }))
  }

  const addFeature = () => {
    setFormData((prev) => ({
      ...prev,
      features: [...prev.features, ""],
    }))
  }

  const removeFeature = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }))
  }

  const updateFeature = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.map((feature, i) => (i === index ? value : feature)),
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>{laptop ? "Edit Product" : "Add New Product"}</CardTitle>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={(e) => setFormData((prev) => ({ ...prev, brand: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: Number.parseFloat(e.target.value) || 0 }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="originalPrice">Original Price ($) - Optional</Label>
                <Input
                  id="originalPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.originalPrice}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, originalPrice: Number.parseFloat(e.target.value) || 0 }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value: "gaming" | "workstation" | "ultrabook") =>
                    setFormData((prev) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gaming">Gaming</SelectItem>
                    <SelectItem value="workstation">Workstation</SelectItem>
                    <SelectItem value="ultrabook">Ultrabook</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="rating">Rating (1-5)</Label>
                <Input
                  id="rating"
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, rating: Number.parseFloat(e.target.value) || 4.0 }))
                  }
                  required
                />
              </div>
            </div>

            {/* Main Image */}
            <div className="space-y-2">
              <Label htmlFor="image">Main Image URL</Label>
              <Input
                id="image"
                value={formData.image}
                onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
                placeholder="/placeholder.svg?height=400&width=600"
                required
              />
            </div>

            {/* Additional Images */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Additional Images</Label>
                <Button type="button" variant="outline" size="sm" onClick={addImageField}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Image
                </Button>
              </div>
              {formData.images.map((image, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={image}
                    onChange={(e) => updateImage(index, e.target.value)}
                    placeholder="/placeholder.svg?height=400&width=600"
                  />
                  {formData.images.length > 1 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => removeImageField(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                rows={4}
                required
              />
            </div>

            {/* Specifications */}
            <div className="space-y-4">
              <Label className="text-base font-medium">Specifications</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="processor">Processor</Label>
                  <Input
                    id="processor"
                    value={formData.specifications.processor}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specifications: { ...prev.specifications, processor: e.target.value },
                      }))
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="graphics">Graphics</Label>
                  <Input
                    id="graphics"
                    value={formData.specifications.graphics}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specifications: { ...prev.specifications, graphics: e.target.value },
                      }))
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ram">RAM</Label>
                  <Input
                    id="ram"
                    value={formData.specifications.ram}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specifications: { ...prev.specifications, ram: e.target.value },
                      }))
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storage">Storage</Label>
                  <Input
                    id="storage"
                    value={formData.specifications.storage}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specifications: { ...prev.specifications, storage: e.target.value },
                      }))
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="display">Display</Label>
                  <Input
                    id="display"
                    value={formData.specifications.display}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specifications: { ...prev.specifications, display: e.target.value },
                      }))
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight</Label>
                  <Input
                    id="weight"
                    value={formData.specifications.weight}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specifications: { ...prev.specifications, weight: e.target.value },
                      }))
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="battery">Battery</Label>
                  <Input
                    id="battery"
                    value={formData.specifications.battery}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specifications: { ...prev.specifications, battery: e.target.value },
                      }))
                    }
                    required
                  />
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Features</Label>
                <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Feature
                </Button>
              </div>
              {formData.features.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={feature}
                    onChange={(e) => updateFeature(index, e.target.value)}
                    placeholder="Enter feature"
                  />
                  {formData.features.length > 1 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => removeFeature(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <Switch
                id="inStock"
                checked={formData.inStock}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, inStock: checked }))}
              />
              <Label htmlFor="inStock">In Stock</Label>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-4 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit">{laptop ? "Update Product" : "Add Product"}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
