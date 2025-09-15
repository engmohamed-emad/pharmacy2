"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import type { Product, CartItem } from "./types"
import { mockProducts } from "./mock-data"

interface CartContextType {
  items: CartItem[]
  addToCart: (productId: string, quantity?: number, prescriptionId?: string) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
  getCartItems: () => (CartItem & { product: Product })[]
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem("pharmacy_cart")
    if (savedCart) {
      setItems(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    // Save cart to localStorage
    localStorage.setItem("pharmacy_cart", JSON.stringify(items))
  }, [items])

  const addToCart = (productId: string, quantity = 1, prescriptionId?: string) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.productId === productId)

      if (existingItem) {
        return prevItems.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }

      return [...prevItems, { productId, quantity, prescriptionId }]
    })
  }

  const removeFromCart = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.productId !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setItems((prevItems) => prevItems.map((item) => (item.productId === productId ? { ...item, quantity } : item)))
  }

  const clearCart = () => {
    setItems([])
  }

  const getCartItems = () => {
    return items.map((item) => {
      const product = mockProducts.find((p) => p.id === item.productId)
      if (!product) {
        throw new Error(`Product with id ${item.productId} not found`)
      }
      return { ...item, product }
    })
  }

  const getCartTotal = () => {
    return getCartItems().reduce((total, item) => {
      const price = item.product.discountPrice || item.product.price
      return total + price * item.quantity
    }, 0)
  }

  const getCartCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        getCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
