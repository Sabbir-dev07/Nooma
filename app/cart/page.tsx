"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Minus, Plus, X, ArrowRight, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { products } from "@/lib/data"

// Mock cart data
const initialCartItems = [
  { ...products[0], quantity: 1, selectedColor: "Sand", selectedSize: "M" },
  { ...products[2], quantity: 2, selectedColor: "Blush", selectedSize: "S" },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [promoCode, setPromoCode] = useState("")

  const updateQuantity = (id: number, delta: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)),
    )
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 150 ? 0 : 15
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-20 md:py-32">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <ShoppingBag className="h-16 w-16 mx-auto mb-6 text-muted-foreground" strokeWidth={1} />
            <h1 className="font-serif text-4xl text-foreground mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
            <Link href="/shop">
              <Button className="rounded-none bg-foreground text-background hover:bg-foreground/90 h-12 px-8 text-sm tracking-[0.15em] uppercase">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-12">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-8">
              {/* Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-sm text-muted-foreground uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Price</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {/* Items */}
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-8 border-b border-border"
                >
                  {/* Product */}
                  <div className="md:col-span-6 flex gap-4">
                    <Link href={`/product/${item.slug}`} className="w-24 h-32 bg-muted shrink-0 overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex flex-col justify-between py-1">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-medium hover:text-secondary transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.selectedColor} / {item.selectedSize}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 md:hidden"
                      >
                        <X className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="md:col-span-2 flex items-center justify-start md:justify-center">
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-end">
                    <span className="md:hidden text-sm text-muted-foreground">Price:</span>
                    <span>${item.price}</span>
                  </div>

                  {/* Total */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-end">
                    <span className="md:hidden text-sm text-muted-foreground">Total:</span>
                    <div className="flex items-center gap-4">
                      <span className="font-medium">${item.price * item.quantity}</span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="hidden md:block text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-muted/30 p-8 sticky top-28">
                <h2 className="font-serif text-2xl text-foreground mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
                  </div>
                  {shipping > 0 && <p className="text-xs text-muted-foreground">Free shipping on orders over $150</p>}
                </div>

                {/* Promo Code */}
                <div className="flex gap-2 mb-6">
                  <Input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code"
                    className="h-10 rounded-none border-border text-sm"
                  />
                  <Button variant="outline" className="h-10 rounded-none border-border text-sm shrink-0 bg-transparent">
                    Apply
                  </Button>
                </div>

                <div className="flex justify-between py-4 border-t border-border mb-6">
                  <span className="font-medium">Total</span>
                  <span className="font-medium text-lg">${total}</span>
                </div>

                <Link href="/checkout">
                  <Button className="w-full h-12 rounded-none bg-foreground text-background hover:bg-foreground/90 text-sm tracking-[0.15em] uppercase">
                    Checkout
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <p className="text-xs text-muted-foreground text-center mt-4">Secure checkout powered by Stripe</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
