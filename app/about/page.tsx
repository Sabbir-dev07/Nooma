import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const values = [
  {
    title: "Sustainable Craft",
    description:
      "Every piece is made with consideration for our planet. We partner with certified factories and use eco-friendly materials wherever possible.",
    image: "/placeholder.svg?height=600&width=500",
  },
  {
    title: "Timeless Design",
    description:
      "We create pieces meant to last beyond seasons. Our designs focus on versatility and enduring style that grows with you.",
    image: "/placeholder.svg?height=600&width=500",
  },
  {
    title: "Quality Materials",
    description:
      "From Mongolian cashmere to Portuguese linen, we source the finest natural materials from trusted suppliers around the world.",
    image: "/placeholder.svg?height=600&width=500",
  },
]

const team = [
  { name: "Elena Moss", role: "Founder & Creative Director", image: "/placeholder.svg?height=500&width=400" },
  { name: "Marcus Chen", role: "Head of Design", image: "/placeholder.svg?height=500&width=400" },
  { name: "Sofia Andersson", role: "Sustainability Lead", image: "/placeholder.svg?height=500&width=400" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageHeader title="Our Story" subtitle="About NOOMA" image="/placeholder.svg?height=800&width=1600" />

        {/* Intro Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 leading-tight">
                  Fashion that honors both craft and conscience
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2019, NOOMA began with a simple belief: that beautiful clothing shouldn't come at the
                    cost of our planet or the people who make it.
                  </p>
                  <p>
                    We work with a small network of family-owned ateliers across Europe, each chosen for their
                    commitment to traditional craftsmanship and fair labor practices. Every garment is made with
                    intention, designed to be worn and loved for years.
                  </p>
                  <p>
                    Our name comes from the Greek word "pneuma," meaning breath or spirit—a reminder that fashion should
                    feel as natural as breathing.
                  </p>
                </div>
              </div>
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/placeholder.svg?height=800&width=600"
                  alt="Our atelier"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 md:py-32 bg-accent/30">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">What We Believe</p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">Our Values</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="group">
                  <div className="aspect-[4/5] overflow-hidden mb-6">
                    <img
                      src={value.image || "/placeholder.svg"}
                      alt={value.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">The People</p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">Meet Our Team</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <div key={index} className="text-center group">
                  <div className="aspect-[4/5] overflow-hidden mb-6 bg-muted">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <h3 className="font-medium text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-foreground text-background">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Join Our Journey</h2>
            <p className="text-background/70 max-w-xl mx-auto mb-10">
              Discover pieces that honor timeless design and conscious craftsmanship.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase border-b border-background/50 pb-1 hover:border-background transition-colors"
            >
              Shop the Collection
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
