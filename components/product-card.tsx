"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/data"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="group" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-accent/50 mb-5">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
              isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
            }`}
          />
          <img
            src={product.hoverImage || "/placeholder.svg"}
            alt={`${product.name} alternate view`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          />

          {product.isNew && (
            <div className="absolute top-4 left-4">
              <span className="text-[10px] tracking-[0.2em] uppercase bg-foreground text-background px-3 py-1.5 font-medium">
                New
              </span>
            </div>
          )}

          {product.isSale && (
            <div className="absolute top-4 left-4">
              <span className="text-[10px] tracking-[0.2em] uppercase bg-secondary text-secondary-foreground px-3 py-1.5 font-medium">
                Sale
              </span>
            </div>
          )}

          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button
              size="icon"
              variant="secondary"
              className={`h-10 w-10 rounded-full bg-background shadow-lg transition-all duration-300 hover:bg-background ${
                isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
              }`}
              onClick={(e) => e.preventDefault()}
            >
              <Heart className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          </div>

          <div
            className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-500 ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            <Button
              className="w-full rounded-none bg-foreground/95 backdrop-blur-sm text-background hover:bg-foreground h-12 text-[11px] tracking-[0.2em] uppercase font-medium"
              onClick={(e) => e.preventDefault()}
            >
              <ShoppingBag className="mr-2 h-4 w-4" strokeWidth={1.5} />
              Quick Add
            </Button>
          </div>
        </div>
      </Link>

      <Link href={`/product/${product.slug}`} className="block space-y-2">
        <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-medium">{product.category}</p>
        <h3 className="text-[15px] font-medium text-foreground group-hover:text-secondary transition-colors duration-300">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <p className="text-[15px] text-foreground font-medium">${product.price}</p>
          {product.originalPrice && (
            <p className="text-sm text-muted-foreground line-through">${product.originalPrice}</p>
          )}
        </div>
      </Link>
    </div>
  )
}
