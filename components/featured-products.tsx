"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "Relaxed Linen Shirt",
    price: 128,
    image: "/minimal-linen-shirt-fashion-photography-neutral-be.jpg",
    hoverImage: "/minimal-linen-shirt-back-view-fashion-detail-shot.jpg",
    category: "Tops",
    isNew: true,
    colors: ["Sand", "White", "Navy"],
  },
  {
    id: 2,
    name: "Tailored Wide Trousers",
    price: 168,
    image: "/wide-leg-trousers-fashion-minimal-cream-color-aest.jpg",
    hoverImage: "/wide-leg-trousers-side-view-fashion-model-walking.jpg",
    category: "Bottoms",
    isNew: false,
    colors: ["Cream", "Black"],
  },
  {
    id: 3,
    name: "Silk Blend Midi Dress",
    price: 245,
    image: "/elegant-silk-midi-dress-blush-pink-minimal-fashion.jpg",
    hoverImage: "/silk-dress-flowing-movement-fashion-photography-el.jpg",
    category: "Dresses",
    isNew: true,
    colors: ["Blush", "Ivory"],
  },
  {
    id: 4,
    name: "Organic Cotton Tee",
    price: 58,
    image: "/organic-cotton-tshirt-white-minimal-fashion-photog.jpg",
    hoverImage: "/white-tshirt-casual-lifestyle-fashion-model-relaxe.jpg",
    category: "Essentials",
    isNew: false,
    colors: ["White", "Heather Grey", "Black"],
  },
]

export function FeaturedProducts() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  return (
    <section className="py-24 md:py-32 lg:py-40 bg-muted/40">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-secondary mb-4 font-medium">Curated Selection</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground tracking-[-0.02em]">
              Featured Pieces
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 group font-medium"
          >
            Shop All Products
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-8 gap-y-12 lg:gap-y-16">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-accent/50 mb-6">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    hoveredProduct === product.id ? "opacity-0 scale-105" : "opacity-100 scale-100"
                  }`}
                />
                <img
                  src={product.hoverImage || "/placeholder.svg"}
                  alt={`${product.name} alternate view`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    hoveredProduct === product.id ? "opacity-100 scale-100" : "opacity-0 scale-95"
                  }`}
                />

                {/* Badge */}
                {product.isNew && (
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase bg-foreground text-background px-3 py-1.5 font-medium">
                      New
                    </span>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <Button
                    size="icon"
                    variant="secondary"
                    className={`h-10 w-10 rounded-full bg-background shadow-lg transition-all duration-300 ${
                      hoveredProduct === product.id ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                    }`}
                  >
                    <Heart className="h-4 w-4" strokeWidth={1.5} />
                  </Button>
                </div>

                {/* Add to Cart */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-500 ${
                    hoveredProduct === product.id ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                  }`}
                >
                  <Button className="w-full rounded-none bg-foreground/95 backdrop-blur-sm text-background hover:bg-foreground h-12 text-[11px] tracking-[0.2em] uppercase font-medium">
                    <ShoppingBag className="mr-2 h-4 w-4" strokeWidth={1.5} />
                    Quick Add
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-2">
                <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-medium">
                  {product.category}
                </p>
                <h3 className="text-[15px] font-medium text-foreground group-hover:text-secondary transition-colors duration-300">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-[15px] text-foreground font-medium">${product.price}</p>
                  <div className="flex gap-1.5">
                    {product.colors.slice(0, 3).map((color, i) => (
                      <span
                        key={color}
                        className="w-3 h-3 rounded-full border border-border"
                        style={{
                          backgroundColor:
                            color === "Sand"
                              ? "#d4c4b0"
                              : color === "White"
                                ? "#ffffff"
                                : color === "Navy"
                                  ? "#1a365d"
                                  : color === "Cream"
                                    ? "#f5f5dc"
                                    : color === "Black"
                                      ? "#1a1a1a"
                                      : color === "Blush"
                                        ? "#de9e9e"
                                        : color === "Ivory"
                                          ? "#fffff0"
                                          : color === "Heather Grey"
                                            ? "#9ca3af"
                                            : "#e5e5e5",
                        }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
