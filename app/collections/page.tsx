import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { collections } from "@/lib/data"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageHeader
          title="Collections"
          subtitle="Discover"
          description="Explore our curated collections, each telling a unique story through carefully selected pieces."
        />

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {collections.map((collection, index) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.slug}`}
                  className={`group relative overflow-hidden ${index === 0 ? "md:col-span-2 aspect-[2/1]" : "aspect-[4/5]"}`}
                >
                  <div className="absolute inset-0">
                    <img
                      src={collection.image || "/placeholder.svg"}
                      alt={collection.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors duration-500" />

                  <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
                    <p className="text-xs tracking-[0.2em] uppercase text-background/70 mb-2">
                      {collection.productCount} pieces
                    </p>
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-background mb-3">
                      {collection.name}
                    </h2>
                    <p className="text-background/80 max-w-md mb-6">{collection.description}</p>
                    <div className="flex items-center gap-2 text-background text-sm tracking-[0.1em] uppercase group-hover:gap-4 transition-all">
                      <span>Explore Collection</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
