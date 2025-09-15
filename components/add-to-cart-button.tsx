"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart"
import { useAuth } from "@/lib/auth"
import { ShoppingCart, Check } from "lucide-react"
import { useRouter } from "next/navigation"
import type { Product } from "@/lib/types"

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
  size?: "sm" | "default" | "lg"
}

export function AddToCartButton({ product, quantity = 1, className, size = "default" }: AddToCartButtonProps) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const router = useRouter()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    if (product.isPrescriptionRequired && !user) {
      router.push("/auth/login")
      return
    }

    addToCart(product.id, quantity)
    setIsAdded(true)

    // Reset the button after 2 seconds
    setTimeout(() => setIsAdded(false), 2000)
  }

  if (product.stock <= 0) {
    return (
      <Button disabled size={size} className={className}>
        Out of Stock
      </Button>
    )
  }

  if (product.isPrescriptionRequired && !user) {
    return (
      <Button onClick={handleAddToCart} size={size} className={className}>
        Sign In to Order
      </Button>
    )
  }

  return (
    <Button onClick={handleAddToCart} size={size} className={className}>
      {isAdded ? (
        <>
          <Check className="h-4 w-4 mr-2" />
          Added!
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.isPrescriptionRequired ? "Add with Prescription" : "Add to Cart"}
        </>
      )}
    </Button>
  )
}
