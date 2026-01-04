"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, Lock } from "lucide-react"
import Link from "next/link"
import { products } from "@/lib/data"

const cartItems = [
  { ...products[0], quantity: 1, selectedColor: "Sand", selectedSize: "M" },
  { ...products[2], quantity: 2, selectedColor: "Blush", selectedSize: "S" },
]

export default function CheckoutPage() {
  const [step, setStep] = useState(1)
  const [shippingInfo, setShippingInfo] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    country: "United States",
    state: "",
    zipCode: "",
    phone: "",
  })

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 150 ? 0 : 15
  const tax = Math.round(subtotal * 0.08)
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Cart
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Checkout Form */}
            <div>
              <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-8">Checkout</h1>

              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-10">
                {["Information", "Shipping", "Payment"].map((label, index) => (
                  <div key={label} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        step > index + 1
                          ? "bg-foreground text-background"
                          : step === index + 1
                            ? "bg-foreground text-background"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step > index + 1 ? "✓" : index + 1}
                    </div>
                    <span className={`text-sm ${step === index + 1 ? "text-foreground" : "text-muted-foreground"}`}>
                      {label}
                    </span>
                    {index < 2 && <div className="w-8 h-px bg-border" />}
                  </div>
                ))}
              </div>

              {/* Step 1: Contact Information */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-lg font-medium">Contact Information</h2>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                    <Input
                      type="email"
                      value={shippingInfo.email}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                      className="h-12 rounded-none border-border"
                      placeholder="your@email.com"
                    />
                  </div>

                  <h2 className="text-lg font-medium pt-4">Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">First Name</label>
                      <Input
                        type="text"
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                        className="h-12 rounded-none border-border"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Last Name</label>
                      <Input
                        type="text"
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                        className="h-12 rounded-none border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Address</label>
                    <Input
                      type="text"
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      className="h-12 rounded-none border-border"
                      placeholder="Street address"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Apartment, suite, etc. (optional)
                    </label>
                    <Input
                      type="text"
                      value={shippingInfo.apartment}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, apartment: e.target.value })}
                      className="h-12 rounded-none border-border"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">City</label>
                      <Input
                        type="text"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        className="h-12 rounded-none border-border"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">State</label>
                      <Input
                        type="text"
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                        className="h-12 rounded-none border-border"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">ZIP Code</label>
                      <Input
                        type="text"
                        value={shippingInfo.zipCode}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                        className="h-12 rounded-none border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Phone</label>
                    <Input
                      type="tel"
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                      className="h-12 rounded-none border-border"
                      placeholder="For delivery updates"
                    />
                  </div>

                  <Button
                    onClick={() => setStep(2)}
                    className="w-full h-12 rounded-none bg-foreground text-background hover:bg-foreground/90 text-sm tracking-[0.15em] uppercase"
                  >
                    Continue to Shipping
                  </Button>
                </div>
              )}

              {/* Step 2: Shipping Method */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-lg font-medium">Shipping Method</h2>

                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 border border-foreground cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" defaultChecked className="w-4 h-4" />
                        <div>
                          <p className="font-medium">Standard Shipping</p>
                          <p className="text-sm text-muted-foreground">5-7 business days</p>
                        </div>
                      </div>
                      <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
                    </label>
                    <label className="flex items-center justify-between p-4 border border-border cursor-pointer hover:border-foreground transition-colors">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" className="w-4 h-4" />
                        <div>
                          <p className="font-medium">Express Shipping</p>
                          <p className="text-sm text-muted-foreground">2-3 business days</p>
                        </div>
                      </div>
                      <span>$25</span>
                    </label>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1 h-12 rounded-none border-border text-sm"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      className="flex-1 h-12 rounded-none bg-foreground text-background hover:bg-foreground/90 text-sm tracking-[0.15em] uppercase"
                    >
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-lg font-medium">Payment</h2>

                  <div className="p-4 border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <input type="radio" name="payment" defaultChecked className="w-4 h-4" />
                      <span className="font-medium">Credit Card</span>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">Card Number</label>
                        <Input
                          type="text"
                          className="h-12 rounded-none border-border"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-muted-foreground mb-2 block">Expiry Date</label>
                          <Input type="text" className="h-12 rounded-none border-border" placeholder="MM/YY" />
                        </div>
                        <div>
                          <label className="text-sm text-muted-foreground mb-2 block">CVV</label>
                          <Input type="text" className="h-12 rounded-none border-border" placeholder="123" />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">Name on Card</label>
                        <Input type="text" className="h-12 rounded-none border-border" />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="flex-1 h-12 rounded-none border-border text-sm"
                    >
                      Back
                    </Button>
                    <Button className="flex-1 h-12 rounded-none bg-foreground text-background hover:bg-foreground/90 text-sm tracking-[0.15em] uppercase">
                      <Lock className="mr-2 h-4 w-4" />
                      Pay ${total}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:border-l lg:border-border lg:pl-12">
              <h2 className="font-serif text-2xl text-foreground mb-6">Order Summary</h2>

              <div className="space-y-4 mb-8">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <div className="w-16 h-20 bg-muted shrink-0 overflow-hidden relative">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-foreground text-background text-xs rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.selectedColor} / {item.selectedSize}
                      </p>
                    </div>
                    <p className="text-sm">${item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 py-6 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${tax}</span>
                </div>
              </div>

              <div className="flex justify-between py-6 border-t border-border">
                <span className="font-medium">Total</span>
                <span className="font-medium text-xl">${total}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
