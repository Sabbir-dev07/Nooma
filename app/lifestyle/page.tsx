import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const lifestyleCategories = [
  {
    title: "The Journal",
    description: "Stories of craft, sustainability, and timeless style",
    image: "/placeholder.svg?height=700&width=600",
    link: "/journal",
  },
  {
    title: "Behind the Seams",
    description: "Meet the artisans behind our collections",
    image: "/placeholder.svg?height=700&width=600",
    link: "/artisans",
  },
  {
    title: "Style Guide",
    description: "Curated looks and styling inspiration",
    image: "/placeholder.svg?height=700&width=600",
    link: "/style-guide",
  },
  {
    title: "Sustainability",
    description: "Our commitment to conscious fashion",
    image: "/placeholder.svg?height=700&width=600",
    link: "/sustainability",
  },
]

const featuredArticles = [
  {
    title: "The Art of Slow Fashion",
    excerpt: "Why choosing quality over quantity is the most sustainable choice you can make.",
    image: "/placeholder.svg?height=500&width=700",
    date: "Dec 8, 2025",
    category: "Sustainability",
  },
  {
    title: "Winter Layering Guide",
    excerpt: "Master the art of layering with our essential tips for the cold season.",
    image: "/placeholder.svg?height=500&width=700",
    date: "Dec 5, 2025",
    category: "Style",
  },
  {
    title: "Meet Our Portuguese Partners",
    excerpt: "A visit to the family-owned atelier where our linen collection comes to life.",
    image: "/placeholder.svg?height=500&width=700",
    date: "Nov 28, 2025",
    category: "Behind the Scenes",
  },
]

export default function LifestylePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageHeader
          title="Lifestyle"
          subtitle="Discover"
          description="Explore the world of NOOMA beyond fashion"
          image="/placeholder.svg?height=800&width=1600"
        />

        {/* Categories Grid */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lifestyleCategories.map((category, index) => (
                <Link key={index} href={category.link} className="group relative aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors" />
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <h3 className="font-serif text-3xl text-background mb-2">{category.title}</h3>
                    <p className="text-background/80 mb-4">{category.description}</p>
                    <div className="flex items-center gap-2 text-background text-sm group-hover:gap-4 transition-all">
                      <span>Explore</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-20 md:py-32 bg-accent/30">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-3">From the Journal</p>
                <h2 className="font-serif text-4xl md:text-5xl text-foreground">Latest Stories</h2>
              </div>
              <Link
                href="/journal"
                className="hidden md:flex items-center gap-2 text-sm tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredArticles.map((article, index) => (
                <article key={index} className="group">
                  <Link href="/journal">
                    <div className="aspect-[4/3] overflow-hidden mb-6">
                      <img
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-xs tracking-[0.15em] uppercase text-secondary mb-2">{article.category}</p>
                    <h3 className="font-serif text-2xl text-foreground mb-3 group-hover:text-secondary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{article.excerpt}</p>
                    <p className="text-xs text-muted-foreground">{article.date}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">Stay Connected</p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Join Our Community</h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to receive stories, styling tips, and exclusive previews directly to your inbox.
              </p>
              <form className="flex gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 h-12 px-4 border border-border bg-transparent focus:border-foreground outline-none transition-colors"
                />
                <button className="h-12 px-8 bg-foreground text-background text-sm tracking-[0.15em] uppercase hover:bg-foreground/90 transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
