import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Shield, Truck, Clock, Star, Phone, Mail, MapPin } from "lucide-react"
import { mockProducts, mockCategories } from "@/lib/mock-data"
import { formatPrice, calculateDiscountPercentage } from "@/lib/utils"
import Link from "next/link"
import Image from "next/image"
import { AuthHeader } from "@/components/auth-header"

export default function HomePage() {
  const featuredProducts = mockProducts.slice(0, 4)
  const topCategories = mockCategories.slice(0, 4)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary">PharmaCare</h1>
              <Badge variant="secondary" className="hidden md:inline-flex">
                Licensed Pharmacy
              </Badge>
            </div>

            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search medications, vitamins, health products..." className="pl-10" />
              </div>
            </div>

            <AuthHeader />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-8 py-3">
            <Link href="/products" className="hover:text-accent transition-colors">
              All Products
            </Link>
            <Link href="/prescriptions" className="hover:text-accent transition-colors">
              Prescriptions
            </Link>
            <Link href="/categories/vitamins-supplements" className="hover:text-accent transition-colors">
              Vitamins
            </Link>
            <Link href="/categories/pain-relief" className="hover:text-accent transition-colors">
              Pain Relief
            </Link>
            <Link href="/categories/cold-flu" className="hover:text-accent transition-colors">
              Cold & Flu
            </Link>
            <Link href="/about" className="hover:text-accent transition-colors">
              About Us
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Your Health, Our Priority</h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Licensed online pharmacy providing safe, affordable medications and health products with fast delivery to
            your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Shop Now
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Upload Prescription
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4">
              <Shield className="h-12 w-12 text-primary" />
              <div>
                <h3 className="font-semibold text-lg">Licensed & Secure</h3>
                <p className="text-muted-foreground">FDA approved pharmacy with SSL encryption</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Truck className="h-12 w-12 text-primary" />
              <div>
                <h3 className="font-semibold text-lg">Fast Delivery</h3>
                <p className="text-muted-foreground">Free shipping on orders over $50</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Clock className="h-12 w-12 text-primary" />
              <div>
                <h3 className="font-semibold text-lg">24/7 Support</h3>
                <p className="text-muted-foreground">Pharmacist consultation available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topCategories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      width={120}
                      height={120}
                      className="rounded-lg"
                    />
                  </div>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                  <CardDescription className="text-sm">{category.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="p-4">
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
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                  <CardDescription className="text-sm line-clamp-2">{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      {product.discountPrice ? (
                        <>
                          <span className="text-lg font-bold text-primary">{formatPrice(product.discountPrice)}</span>
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(product.price)}
                          </span>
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
                  <Button className="w-full" size="sm">
                    {product.isPrescriptionRequired ? "Requires Prescription" : "Add to Cart"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">PharmaCare</h3>
              <p className="text-muted-foreground mb-4">
                Your trusted online pharmacy providing quality medications and health products.
              </p>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>Licensed Pharmacy #12345</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-primary">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-primary">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/shipping" className="hover:text-primary">
                    Shipping Info
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/categories/prescription-medications" className="hover:text-primary">
                    Prescriptions
                  </Link>
                </li>
                <li>
                  <Link href="/categories/vitamins-supplements" className="hover:text-primary">
                    Vitamins
                  </Link>
                </li>
                <li>
                  <Link href="/categories/pain-relief" className="hover:text-primary">
                    Pain Relief
                  </Link>
                </li>
                <li>
                  <Link href="/categories/first-aid" className="hover:text-primary">
                    First Aid
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>1-800-PHARMA-1</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>support@pharmacare.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>24/7 Customer Support</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 PharmaCare Online Pharmacy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
