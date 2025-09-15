"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Filter, Star, Grid, List } from "lucide-react"
import { mockProducts, mockCategories } from "@/lib/mock-data"
import { formatPrice, calculateDiscountPercentage } from "@/lib/utils"
import Link from "next/link"
import Image from "next/image"
import type { Product } from "@/lib/types"

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 })
  const [showPrescriptionOnly, setShowPrescriptionOnly] = useState(false)
  const [showInStockOnly, setShowInStockOnly] = useState(false)

  const filteredProducts = useMemo(() => {
    const filtered = mockProducts.filter((product) => {
      // Search filter
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      ) {
        return false
      }

      // Category filter
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false
      }

      // Price range filter
      const price = product.discountPrice || product.price
      if (price < priceRange.min || price > priceRange.max) {
        return false
      }

      // Prescription filter
      if (showPrescriptionOnly && !product.isPrescriptionRequired) {
        return false
      }

      // Stock filter
      if (showInStockOnly && product.stock <= 0) {
        return false
      }

      return true
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return (a.discountPrice || a.price) - (b.discountPrice || b.price)
        case "price-high":
          return (b.discountPrice || b.price) - (a.discountPrice || a.price)
        case "name":
          return a.name.localeCompare(b.name)
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        default:
          return 0
      }
    })

    return filtered
  }, [searchQuery, selectedCategory, sortBy, priceRange, showPrescriptionOnly, showInStockOnly])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary">PharmaCare</h1>
              <Badge variant="secondary" className="hidden md:inline-flex">
                Licensed Pharmacy
              </Badge>
            </Link>

            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search products..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
              <Button size="sm">Cart (0)</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 space-y-6">
            <div>
              <h3 className="font-semibold mb-4 flex items-center">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </h3>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {mockCategories.map((category) => (
                      <SelectItem key={category.id} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Price Range</label>
                <div className="flex space-x-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange((prev) => ({ ...prev, min: Number(e.target.value) }))}
                    className="w-20"
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange((prev) => ({ ...prev, max: Number(e.target.value) }))}
                    className="w-20"
                  />
                </div>
              </div>

              {/* Additional Filters */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="prescription-only"
                    checked={showPrescriptionOnly}
                    onCheckedChange={setShowPrescriptionOnly}
                  />
                  <label htmlFor="prescription-only" className="text-sm">
                    Prescription Only
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="in-stock-only" checked={showInStockOnly} onCheckedChange={setShowInStockOnly} />
                  <label htmlFor="in-stock-only" className="text-sm">
                    In Stock Only
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Products</h2>
                <p className="text-muted-foreground">
                  Showing {filteredProducts.length} of {mockProducts.length} products
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <ProductListItem key={product.id} product={product} />
                ))}
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4 bg-transparent"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("all")
                    setShowPrescriptionOnly(false)
                    setShowInStockOnly(false)
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="p-4">
        <Link href={`/products/${product.id}`}>
          <div className="aspect-square relative mb-4">
            <Image
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover rounded-lg"
            />
            {product.discountPrice && (
              <Badge className="absolute top-2 right-2 bg-accent">
                {calculateDiscountPercentage(product.price, product.discountPrice)}% OFF
              </Badge>
            )}
            {product.stock <= 0 && (
              <Badge variant="destructive" className="absolute top-2 left-2">
                Out of Stock
              </Badge>
            )}
          </div>
          <CardTitle className="text-lg line-clamp-2 hover:text-primary transition-colors">{product.name}</CardTitle>
          <CardDescription className="text-sm line-clamp-2">{product.description}</CardDescription>
        </Link>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {product.discountPrice ? (
              <>
                <span className="text-lg font-bold text-primary">{formatPrice(product.discountPrice)}</span>
                <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-primary">{formatPrice(product.price)}</span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-muted-foreground">4.5</span>
          </div>
        </div>
        <Button className="w-full" size="sm" disabled={product.stock <= 0}>
          {product.stock <= 0
            ? "Out of Stock"
            : product.isPrescriptionRequired
              ? "Requires Prescription"
              : "Add to Cart"}
        </Button>
      </CardContent>
    </Card>
  )
}

function ProductListItem({ product }: { product: Product }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex space-x-6">
          <Link href={`/products/${product.id}`}>
            <div className="w-32 h-32 relative flex-shrink-0">
              <Image
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
              />
              {product.discountPrice && (
                <Badge className="absolute top-1 right-1 bg-accent text-xs">
                  {calculateDiscountPercentage(product.price, product.discountPrice)}% OFF
                </Badge>
              )}
            </div>
          </Link>

          <div className="flex-1">
            <Link href={`/products/${product.id}`}>
              <h3 className="text-xl font-semibold mb-2 hover:text-primary transition-colors">{product.name}</h3>
            </Link>
            <p className="text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

            <div className="flex items-center space-x-4 mb-3">
              <Badge variant="outline">{product.category}</Badge>
              <Badge variant="outline">{product.brand}</Badge>
              {product.isPrescriptionRequired && <Badge variant="secondary">Prescription Required</Badge>}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {product.discountPrice ? (
                  <>
                    <span className="text-xl font-bold text-primary">{formatPrice(product.discountPrice)}</span>
                    <span className="text-muted-foreground line-through">{formatPrice(product.price)}</span>
                  </>
                ) : (
                  <span className="text-xl font-bold text-primary">{formatPrice(product.price)}</span>
                )}
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-muted-foreground">4.5 (24 reviews)</span>
                </div>
              </div>

              <Button disabled={product.stock <= 0}>
                {product.stock <= 0
                  ? "Out of Stock"
                  : product.isPrescriptionRequired
                    ? "Requires Prescription"
                    : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
