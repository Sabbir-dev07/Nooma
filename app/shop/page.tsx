import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ProductGrid } from "@/components/product-grid"
import { FilterSidebar } from "@/components/filter-sidebar"
import { products } from "@/lib/data"

export default function ShopPage() {
  const allCategories = [...new Set(products.map((p) => p.category))]
  const allColors = [...new Set(products.flatMap((p) => p.colors))]
  const allSizes = [...new Set(products.flatMap((p) => p.sizes))]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageHeader
          title="Shop All"
          subtitle="Browse"
          description="Explore our complete collection of thoughtfully designed pieces."
        />

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-12">
              <FilterSidebar categories={allCategories} colors={allColors} sizes={allSizes} />

              <div className="flex-1">
                <div className="flex items-center justify-between mb-8">
                  <p className="text-sm text-muted-foreground">{products.length} products</p>
                  <select className="text-sm bg-transparent border-none focus:ring-0 text-muted-foreground cursor-pointer">
                    <option>Sort by: Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest</option>
                  </select>
                </div>
                <ProductGrid products={products} columns={3} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
