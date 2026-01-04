import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ProductGrid } from "@/components/product-grid"
import { FilterSidebar } from "@/components/filter-sidebar"
import { getProductsByGender, womenCategories } from "@/lib/data"
import Link from "next/link"

export default function WomenPage() {
  const womenProducts = getProductsByGender("women")
  const allCategories = [...new Set(womenProducts.map((p) => p.category))]
  const allColors = [...new Set(womenProducts.flatMap((p) => p.colors))]
  const allSizes = [...new Set(womenProducts.flatMap((p) => p.sizes))]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageHeader title="Women" subtitle="Shop" image="/placeholder.svg?height=800&width=1600" />

        {/* Category Navigation */}
        <section className="py-12 border-b border-border">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
              {womenCategories.map((category) => (
                <Link key={category.slug} href={`/women/${category.slug}`} className="shrink-0 group text-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 border-2 border-transparent group-hover:border-secondary transition-colors">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-medium group-hover:text-secondary transition-colors">{category.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-12">
              <FilterSidebar categories={allCategories} colors={allColors} sizes={allSizes} />

              <div className="flex-1">
                <div className="flex items-center justify-between mb-8">
                  <p className="text-sm text-muted-foreground">{womenProducts.length} products</p>
                  <select className="text-sm bg-transparent border-none focus:ring-0 text-muted-foreground cursor-pointer">
                    <option>Sort by: Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest</option>
                  </select>
                </div>
                <ProductGrid products={womenProducts} columns={3} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
