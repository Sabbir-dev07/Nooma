// Centralized data models for the entire application

export interface Product {
  id: number
  slug: string
  name: string
  price: number
  originalPrice?: number
  image: string
  hoverImage: string
  category: string
  subcategory?: string
  isNew?: boolean
  isSale?: boolean
  colors: string[]
  sizes: string[]
  description: string
  details: string[]
  gender: "women" | "men" | "unisex"
}

export interface Collection {
  id: number
  slug: string
  name: string
  description: string
  image: string
  productCount: number
}

export interface Category {
  name: string
  slug: string
  image: string
  description: string
}

// Products Database
export const products: Product[] = [
  {
    id: 1,
    slug: "relaxed-linen-shirt",
    name: "Relaxed Linen Shirt",
    price: 128,
    image: "/minimal-linen-shirt-fashion-photography-neutral-be.jpg",
    hoverImage: "/minimal-linen-shirt-back-view-fashion-photography.jpg",
    category: "Tops",
    subcategory: "Shirts",
    isNew: true,
    colors: ["Sand", "White", "Sage"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A beautifully relaxed linen shirt crafted from premium European flax. Perfect for warm days and layered looks.",
    details: ["100% European Linen", "Relaxed fit", "Mother of pearl buttons", "Made in Portugal"],
    gender: "women",
  },
  {
    id: 2,
    slug: "tailored-wide-trousers",
    name: "Tailored Wide Trousers",
    price: 168,
    image: "/wide-leg-trousers-fashion-minimal-aesthetic-cream.jpg",
    hoverImage: "/wide-leg-trousers-side-view-fashion-detail.jpg",
    category: "Bottoms",
    subcategory: "Trousers",
    colors: ["Espresso", "Cream", "Black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Elegantly tailored wide-leg trousers with a high waist and flowing silhouette.",
    details: ["Wool blend fabric", "High waist", "Side pockets", "Made in Italy"],
    gender: "women",
  },
  {
    id: 3,
    slug: "silk-blend-midi-dress",
    name: "Silk Blend Midi Dress",
    price: 245,
    image: "/elegant-silk-dress-minimal-fashion-studio-beige.jpg",
    hoverImage: "/elegant-silk-dress-movement-fashion-photography.jpg",
    category: "Dresses",
    isNew: true,
    colors: ["Blush", "Ivory", "Forest"],
    sizes: ["XS", "S", "M", "L"],
    description: "A timeless midi dress in luxurious silk blend. Effortlessly elegant for any occasion.",
    details: ["70% Silk, 30% Cotton", "Midi length", "Hidden back zip", "Dry clean only"],
    gender: "women",
  },
  {
    id: 4,
    slug: "organic-cotton-tee",
    name: "Organic Cotton Tee",
    price: 58,
    image: "/organic-cotton-tshirt-minimal-white-fashion-photog.jpg",
    hoverImage: "/organic-cotton-tshirt-lifestyle-fashion-casual.jpg",
    category: "Essentials",
    colors: ["White", "Black", "Grey"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "The perfect everyday tee in GOTS certified organic cotton.",
    details: ["100% Organic Cotton", "Relaxed fit", "Pre-shrunk", "Ethically made"],
    gender: "unisex",
  },
  {
    id: 5,
    slug: "merino-wool-cardigan",
    name: "Merino Wool Cardigan",
    price: 198,
    originalPrice: 265,
    image: "/merino-wool-cardigan-fashion-minimal-elegant.jpg",
    hoverImage: "/merino-wool-cardigan-detail-buttons-fashion.jpg",
    category: "Knitwear",
    isSale: true,
    colors: ["Oatmeal", "Charcoal", "Navy"],
    sizes: ["S", "M", "L", "XL"],
    description: "Luxuriously soft merino wool cardigan with a relaxed, oversized fit.",
    details: ["100% Merino Wool", "Oversized fit", "Horn buttons", "Hand wash"],
    gender: "women",
  },
  {
    id: 6,
    slug: "structured-blazer",
    name: "Structured Wool Blazer",
    price: 325,
    image: "/structured-wool-blazer-fashion-minimal-professiona.jpg",
    hoverImage: "/structured-blazer-back-view-fashion.jpg",
    category: "Outerwear",
    isNew: true,
    colors: ["Black", "Camel", "Grey"],
    sizes: ["XS", "S", "M", "L"],
    description: "A perfectly structured blazer that transitions seamlessly from office to evening.",
    details: ["Italian wool blend", "Tailored fit", "Fully lined", "Made in Italy"],
    gender: "women",
  },
  {
    id: 7,
    slug: "cashmere-crewneck",
    name: "Cashmere Crewneck",
    price: 285,
    image: "/cashmere-sweater-fashion-minimal-luxury.jpg",
    hoverImage: "/cashmere-sweater-texture-detail-fashion.jpg",
    category: "Knitwear",
    colors: ["Ivory", "Camel", "Black", "Forest"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Pure Mongolian cashmere in a classic crewneck silhouette.",
    details: ["100% Mongolian Cashmere", "Regular fit", "Ribbed trims", "Hand wash"],
    gender: "unisex",
  },
  {
    id: 8,
    slug: "linen-palazzo-pants",
    name: "Linen Palazzo Pants",
    price: 145,
    image: "/linen-palazzo-pants-fashion-minimal-summer.jpg",
    hoverImage: "/linen-palazzo-pants-movement-fashion.jpg",
    category: "Bottoms",
    colors: ["Natural", "Black", "Terracotta"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Flowing linen palazzo pants for effortless summer style.",
    details: ["100% Linen", "High rise", "Elastic waist", "Made in Portugal"],
    gender: "women",
  },
  // Men's products
  {
    id: 9,
    slug: "mens-oxford-shirt",
    name: "Classic Oxford Shirt",
    price: 118,
    image: "/mens-oxford-shirt-fashion-minimal-classic.jpg",
    hoverImage: "/mens-oxford-shirt-detail-collar-fashion.jpg",
    category: "Tops",
    subcategory: "Shirts",
    colors: ["White", "Light Blue", "Pink"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A timeless oxford shirt in premium cotton. The foundation of any wardrobe.",
    details: ["100% Cotton Oxford", "Regular fit", "Button-down collar", "Made in Portugal"],
    gender: "men",
  },
  {
    id: 10,
    slug: "mens-chino-trousers",
    name: "Tailored Chinos",
    price: 138,
    image: "/mens-chino-trousers-fashion-minimal-tailored.jpg",
    hoverImage: "/mens-chino-detail-pocket-fashion.jpg",
    category: "Bottoms",
    colors: ["Navy", "Khaki", "Olive", "Black"],
    sizes: ["28", "30", "32", "34", "36", "38"],
    description: "Perfectly tailored chinos in a modern slim fit.",
    details: ["98% Cotton, 2% Elastane", "Slim fit", "Side pockets", "Made in Italy"],
    gender: "men",
  },
  {
    id: 11,
    slug: "mens-wool-coat",
    name: "Wool Overcoat",
    price: 485,
    image: "/mens-wool-overcoat-fashion-minimal-elegant.jpg",
    hoverImage: "/mens-wool-coat-back-view-fashion.jpg",
    category: "Outerwear",
    isNew: true,
    colors: ["Charcoal", "Camel", "Navy"],
    sizes: ["S", "M", "L", "XL"],
    description: "A refined wool overcoat for sophisticated layering.",
    details: ["80% Wool, 20% Cashmere", "Regular fit", "Fully lined", "Made in Italy"],
    gender: "men",
  },
  {
    id: 12,
    slug: "mens-knit-polo",
    name: "Knit Polo Shirt",
    price: 95,
    image: "/mens-knit-polo-fashion-minimal-summer.jpg",
    hoverImage: "/placeholder.svg?height=800&width=600",
    category: "Tops",
    colors: ["Navy", "White", "Sage", "Terracotta"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A refined knit polo that elevates casual dressing.",
    details: ["Cotton-silk blend", "Relaxed fit", "Mother of pearl buttons", "Made in Portugal"],
    gender: "men",
  },
]

// Collections
export const collections: Collection[] = [
  {
    id: 1,
    slug: "spring-summer-2025",
    name: "Spring/Summer 2025",
    description: "Embrace the season with light layers and natural textures",
    image: "/placeholder.svg?height=900&width=700",
    productCount: 24,
  },
  {
    id: 2,
    slug: "essentials",
    name: "The Essentials",
    description: "Timeless pieces that form the foundation of your wardrobe",
    image: "/placeholder.svg?height=900&width=700",
    productCount: 18,
  },
  {
    id: 3,
    slug: "sustainable-edit",
    name: "Sustainable Edit",
    description: "Consciously crafted pieces with minimal environmental impact",
    image: "/placeholder.svg?height=900&width=700",
    productCount: 12,
  },
  {
    id: 4,
    slug: "resort-wear",
    name: "Resort Wear",
    description: "Effortless pieces for sun-soaked destinations",
    image: "/placeholder.svg?height=900&width=700",
    productCount: 16,
  },
]

// Categories
export const womenCategories: Category[] = [
  {
    name: "Dresses",
    slug: "dresses",
    image: "/placeholder.svg?height=600&width=500",
    description: "From day to evening",
  },
  { name: "Tops", slug: "tops", image: "/placeholder.svg?height=600&width=500", description: "Shirts, blouses & more" },
  {
    name: "Bottoms",
    slug: "bottoms",
    image: "/placeholder.svg?height=600&width=500",
    description: "Trousers, skirts & shorts",
  },
  {
    name: "Knitwear",
    slug: "knitwear",
    image: "/placeholder.svg?height=600&width=500",
    description: "Sweaters & cardigans",
  },
  {
    name: "Outerwear",
    slug: "outerwear",
    image: "/placeholder.svg?height=600&width=500",
    description: "Coats & jackets",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "/placeholder.svg?height=600&width=500",
    description: "Bags, scarves & more",
  },
]

export const menCategories: Category[] = [
  {
    name: "Shirts",
    slug: "shirts",
    image: "/placeholder.svg?height=600&width=500",
    description: "Oxford, linen & more",
  },
  {
    name: "T-Shirts",
    slug: "tshirts",
    image: "/placeholder.svg?height=600&width=500",
    description: "Essential basics",
  },
  {
    name: "Trousers",
    slug: "trousers",
    image: "/placeholder.svg?height=600&width=500",
    description: "Chinos, wool & more",
  },
  {
    name: "Knitwear",
    slug: "knitwear",
    image: "/placeholder.svg?height=600&width=500",
    description: "Sweaters & cardigans",
  },
  {
    name: "Outerwear",
    slug: "outerwear",
    image: "/placeholder.svg?height=600&width=500",
    description: "Coats & jackets",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "/placeholder.svg?height=600&width=500",
    description: "Belts, bags & more",
  },
]

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByGender(gender: "women" | "men" | "unisex"): Product[] {
  return products.filter((p) => p.gender === gender || p.gender === "unisex")
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category.toLowerCase() === category.toLowerCase())
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug)
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew)
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.isSale)
}
