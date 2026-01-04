"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { Button } from "@/components/ui/button"
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react"
import { getProductBySlug, products } from "@/lib/data"
import Link from "next/link"

export default function ProductPage() {
  const params = useParams()
  const product = getProductBySlug(params.slug as string)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl mb-4">Product Not Found</h1>
          <Link href="/shop" className="text-secondary hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const images = [product.image, product.hoverImage]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-foreground transition-colors">
              Shop
            </Link>
            <span>/</span>
            <Link href={`/${product.gender}`} className="hover:text-foreground transition-colors capitalize">
              {product.gender}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        {/* Product Details */}
        <section className="pb-16 md:pb-24">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Product Images */}
              <div className="space-y-4">
                <div className="aspect-[3/4] bg-muted overflow-hidden">
                  <img
                    src={images[activeImage] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`aspect-square bg-muted overflow-hidden border-2 transition-colors ${
                        activeImage === index ? "border-foreground" : "border-transparent"
                      }`}
                    >
                      <img src={img || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="lg:sticky lg:top-28 lg:self-start space-y-8">
                <div>
                  <p className="text-sm tracking-[0.2em] uppercase text-secondary mb-2">{product.category}</p>
                  <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">{product.name}</h1>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl text-foreground">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{product.description}</p>

                {/* Color Selection */}
                <div>
                  <p className="text-sm font-medium mb-4">
                    Color: <span className="text-muted-foreground">{product.colors[selectedColor]}</span>
                  </p>
                  <div className="flex gap-3">
                    {product.colors.map((color, index) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(index)}
                        className={`px-4 py-2 text-sm border transition-colors ${
                          selectedColor === index
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-medium">Size</p>
                    <button className="text-sm text-muted-foreground hover:text-foreground underline">
                      Size Guide
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[3rem] h-12 px-4 text-sm border transition-colors ${
                          selectedSize === size
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Add to Cart */}
                <div className="flex gap-4">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <Button className="flex-1 h-12 rounded-none bg-foreground text-background hover:bg-foreground/90 text-sm tracking-[0.15em] uppercase">
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="icon" className="h-12 w-12 rounded-none border-border bg-transparent">
                    <Heart className="h-5 w-5" strokeWidth={1.5} />
                  </Button>
                </div>

                {/* Product Details */}
                <div className="border-t border-border pt-8 space-y-4">
                  <h3 className="text-sm font-medium uppercase tracking-wider">Details</h3>
                  <ul className="space-y-2">
                    {product.details.map((detail, index) => (
                      <li key={index} className="text-muted-foreground text-sm flex items-center gap-2">
                        <span className="w-1 h-1 bg-secondary rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Shipping Info */}
                <div className="grid grid-cols-3 gap-4 border-t border-border pt-8">
                  <div className="text-center">
                    <Truck className="h-5 w-5 mx-auto mb-2 text-muted-foreground" strokeWidth={1.5} />
                    <p className="text-xs text-muted-foreground">Free Shipping</p>
                  </div>
                  <div className="text-center">
                    <RotateCcw className="h-5 w-5 mx-auto mb-2 text-muted-foreground" strokeWidth={1.5} />
                    <p className="text-xs text-muted-foreground">30-Day Returns</p>
                  </div>
                  <div className="text-center">
                    <Shield className="h-5 w-5 mx-auto mb-2 text-muted-foreground" strokeWidth={1.5} />
                    <p className="text-xs text-muted-foreground">2-Year Warranty</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-16 md:py-24 bg-accent/30">
            <div className="container mx-auto px-6 lg:px-12">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">You May Also Like</h2>
              <ProductGrid products={relatedProducts} columns={4} />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
