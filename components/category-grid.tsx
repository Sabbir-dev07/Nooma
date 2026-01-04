"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    title: "New Arrivals",
    subtitle: "Spring 2025",
    image: "/minimal-fashion-new-arrivals-clothing-rack-curated.jpg",
    href: "/category/new-arrivals",
  },
  {
    title: "Essentials",
    subtitle: "Wardrobe Staples",
    image: "/minimal-wardrobe-essentials-folded-clothes-neutral.jpg",
    href: "/category/essentials",
  },
  {
    title: "Outerwear",
    subtitle: "Layer Up",
    image: "/elegant-camel-wool-coat-fashion-photography-minima.jpg",
    href: "/category/outerwear",
  },
  {
    title: "Accessories",
    subtitle: "Finishing Touches",
    image: "/luxury-minimal-accessories-leather-bag-jewelry-dis.jpg",
    href: "/category/accessories",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-24 md:py-32 lg:py-40">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-secondary mb-4 font-medium">Explore</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground tracking-[-0.02em]">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 group font-medium"
          >
            View All Categories
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6">
          {/* Large Left Card */}
          <Link href={categories[0].href} className="group md:col-span-7 relative overflow-hidden">
            <div className="relative aspect-[4/5] md:aspect-[7/9] overflow-hidden bg-muted">
              <img
                src={categories[0].image || "/placeholder.svg"}
                alt={categories[0].title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/60 via-foreground/0 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">
                <p className="text-[11px] tracking-[0.3em] uppercase text-background/70 mb-2 font-medium">
                  {categories[0].subtitle}
                </p>
                <div className="flex items-end justify-between">
                  <h3 className="font-serif text-3xl lg:text-4xl text-background">{categories[0].title}</h3>
                  <div className="w-12 h-12 rounded-full bg-background/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <ArrowUpRight className="h-5 w-5 text-background" />
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* Right Column - Two Stacked Cards */}
          <div className="md:col-span-5 flex flex-col gap-4 lg:gap-6">
            {[categories[1], categories[2]].map((category) => (
              <Link key={category.title} href={category.href} className="group relative overflow-hidden flex-1">
                <div className="relative aspect-[5/4] md:aspect-auto md:h-full overflow-hidden bg-muted">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-foreground/60 via-foreground/0 to-transparent" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-background/70 mb-1 font-medium">
                      {category.subtitle}
                    </p>
                    <div className="flex items-end justify-between">
                      <h3 className="font-serif text-2xl lg:text-3xl text-background">{category.title}</h3>
                      <div className="w-10 h-10 rounded-full bg-background/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <ArrowUpRight className="h-4 w-4 text-background" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Full Width Bottom Card */}
        <Link href={categories[3].href} className="group block mt-4 lg:mt-6 relative overflow-hidden">
          <div className="relative aspect-[16/7] md:aspect-[21/8] overflow-hidden bg-muted">
            <img
              src={categories[3].image || "/placeholder.svg"}
              alt={categories[3].title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-r from-foreground/70 via-foreground/30 to-transparent" />

            <div className="absolute inset-0 flex items-center p-8 lg:p-16">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-background/70 mb-2 font-medium">
                  {categories[3].subtitle}
                </p>
                <h3 className="font-serif text-3xl lg:text-5xl text-background mb-4">{categories[3].title}</h3>
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-background/80 font-medium group-hover:text-background transition-colors">
                  Discover
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}
