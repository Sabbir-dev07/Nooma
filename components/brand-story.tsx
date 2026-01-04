"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Leaf, Heart, Recycle } from "lucide-react"

const stats = [
  { value: "100%", label: "Sustainable Materials", icon: Leaf },
  { value: "50+", label: "Artisan Partners", icon: Heart },
  { value: "Zero", label: "Waste Goal 2030", icon: Recycle },
]

export function BrandStory() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 lg:py-40 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div className="space-y-10 order-2 lg:order-1">
            <div>
              <p
                className={`text-xs tracking-[0.4em] uppercase text-secondary mb-4 font-medium transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Our Philosophy
              </p>
              <h2
                className={`font-serif text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] text-foreground tracking-[-0.02em] transition-all duration-700 delay-100 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Thoughtfully Crafted, <span className="italic text-secondary block mt-1">Consciously Made</span>
              </h2>
            </div>

            <div
              className={`space-y-5 transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-base md:text-[17px] text-muted-foreground leading-[1.8]">
                At NOOMA, we believe that true style transcends seasons. Each piece in our collection is designed with
                intention, crafted from sustainable materials, and made to become a cherished part of your wardrobe for
                years to come.
              </p>
              <p className="text-base md:text-[17px] text-muted-foreground leading-[1.8]">
                We partner with skilled artisans who share our commitment to quality and ethical production, ensuring
                every garment tells a story of craftsmanship and care.
              </p>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-6 lg:gap-10 pt-10 border-t border-border transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <stat.icon className="h-5 w-5 text-secondary mb-4" strokeWidth={1.5} />
                  <div className="font-serif text-3xl md:text-4xl text-foreground mb-2 tracking-[-0.02em]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-none h-14 px-8 text-xs tracking-[0.2em] uppercase font-medium border-foreground/20 hover:bg-foreground hover:text-background hover:border-foreground group bg-transparent transition-all duration-300"
              >
                <Link href="/about">
                  Learn Our Story
                  <ArrowRight className="ml-3 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Images */}
          <div className="relative order-1 lg:order-2">
            <div
              className={`relative aspect-[4/5] overflow-hidden transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}
            >
              <img
                src="/sustainable-fashion-atelier-workshop-natural-light.jpg"
                alt="Our atelier"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating accent image */}
            <div
              className={`absolute -bottom-6 -left-6 lg:-bottom-10 lg:-left-10 w-40 lg:w-56 h-52 lg:h-72 overflow-hidden shadow-2xl border-4 border-background transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <img
                src="/fabric-texture-linen-natural-materials-close-up.jpg"
                alt="Natural fabrics"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div
              className={`absolute -top-4 -right-4 w-24 h-24 border border-secondary/30 transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
