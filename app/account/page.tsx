"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { User, Package, Heart, MapPin, CreditCard, LogOut } from "lucide-react"
import Link from "next/link"
import { products } from "@/lib/data"

const orders = [
  { id: "ORD-001", date: "Dec 10, 2025", status: "Delivered", total: 373, items: 2 },
  { id: "ORD-002", date: "Nov 28, 2025", status: "Shipped", total: 198, items: 1 },
]

const wishlistItems = products.slice(0, 3)

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("orders")

  const tabs = [
    { id: "orders", label: "Orders", icon: Package },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "payment", label: "Payment", icon: CreditCard },
    { id: "profile", label: "Profile", icon: User },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
              <h1 className="font-serif text-4xl text-foreground mb-2">My Account</h1>
              <p className="text-muted-foreground">Welcome back, Elena</p>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0 rounded-none border-border gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      activeTab === tab.id
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <tab.icon className="h-5 w-5" strokeWidth={1.5} />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              {/* Orders Tab */}
              {activeTab === "orders" && (
                <div>
                  <h2 className="font-serif text-2xl text-foreground mb-6">Order History</h2>
                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="border border-border p-6">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                              <p className="font-medium">{order.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {order.date} • {order.items} items
                              </p>
                            </div>
                            <div className="flex items-center gap-6">
                              <span
                                className={`text-sm px-3 py-1 ${
                                  order.status === "Delivered"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-blue-100 text-blue-800"
                                }`}
                              >
                                {order.status}
                              </span>
                              <span className="font-medium">${order.total}</span>
                              <Button variant="outline" size="sm" className="rounded-none border-border bg-transparent">
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No orders yet.</p>
                  )}
                </div>
              )}

              {/* Wishlist Tab */}
              {activeTab === "wishlist" && (
                <div>
                  <h2 className="font-serif text-2xl text-foreground mb-6">My Wishlist</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlistItems.map((item) => (
                      <div key={item.id} className="group">
                        <Link href={`/product/${item.slug}`}>
                          <div className="aspect-[3/4] bg-muted mb-4 overflow-hidden">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        </Link>
                        <h3 className="font-medium text-sm">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">${item.price}</p>
                        <Button className="w-full mt-3 h-10 rounded-none bg-foreground text-background text-xs">
                          Add to Cart
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Addresses Tab */}
              {activeTab === "addresses" && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-2xl text-foreground">Saved Addresses</h2>
                    <Button className="rounded-none bg-foreground text-background text-sm">Add New Address</Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-foreground p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs uppercase tracking-wider bg-foreground text-background px-2 py-1">
                          Default
                        </span>
                        <button className="text-sm text-muted-foreground hover:text-foreground">Edit</button>
                      </div>
                      <p className="font-medium">Elena Moss</p>
                      <p className="text-muted-foreground text-sm mt-2">
                        123 Fashion Avenue
                        <br />
                        New York, NY 10001
                        <br />
                        United States
                        <br />
                        +1 (555) 123-4567
                      </p>
                    </div>
                    <div className="border border-border p-6 border-dashed flex items-center justify-center">
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        + Add New Address
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Tab */}
              {activeTab === "payment" && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-2xl text-foreground">Payment Methods</h2>
                    <Button className="rounded-none bg-foreground text-background text-sm">Add New Card</Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-foreground p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs uppercase tracking-wider bg-foreground text-background px-2 py-1">
                          Default
                        </span>
                        <button className="text-sm text-muted-foreground hover:text-foreground">Edit</button>
                      </div>
                      <p className="font-medium">Visa ending in 4242</p>
                      <p className="text-muted-foreground text-sm mt-2">Expires 12/26</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Profile Tab */}
              {activeTab === "profile" && (
                <div>
                  <h2 className="font-serif text-2xl text-foreground mb-6">Profile Settings</h2>
                  <div className="space-y-6 max-w-md">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">First Name</label>
                        <Input defaultValue="Elena" className="h-12 rounded-none border-border" />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">Last Name</label>
                        <Input defaultValue="Moss" className="h-12 rounded-none border-border" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                      <Input defaultValue="elena@example.com" className="h-12 rounded-none border-border" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Phone</label>
                      <Input defaultValue="+1 (555) 123-4567" className="h-12 rounded-none border-border" />
                    </div>
                    <Button className="rounded-none bg-foreground text-background h-12 px-8 text-sm tracking-[0.15em] uppercase">
                      Save Changes
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
