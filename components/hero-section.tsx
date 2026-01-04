"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: "/elegant-fashion-model-in-flowing-cream-silk-dress-.jpg",
      subtitle: "Spring / Summer 2025",
      title: ["The Art of", "Simplicity"],
      description: "Curated essentials for the modern wardrobe. Timeless pieces designed with intention.",
    },
    {
      image: "/minimalist-fashion-editorial-dark-haired-model-in-.jpg",
      subtitle: "New Collection",
      title: ["Effortless", "Elegance"],
      description: "Where comfort meets sophistication. Discover pieces that move with you.",
    },
    {
      image: "/fashion-model-in-oversized-cashmere-sweater-warm-e.jpg",
      subtitle: "Essentials",
      title: ["Mindful", "Luxury"],
      description: "Sustainably crafted. Consciously designed. Made to last beyond seasons.",
    },
  ]

  useEffect(() => {
    setIsLoaded(true)
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative h-screen min-h-175 max-h-250 overflow-hidden bg-foreground">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image || "/placeholder.svg"}
            alt={slide.title.join(" ")}
            className="w-full h-full object-cover"
          />
          {/* Multi-layer gradient overlay for depth */}
          <div className="absolute inset-0 bg-linear-to-r from-foreground/80 via-foreground/40 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-foreground/60 via-transparent to-foreground/20" />
          <div className="absolute inset-0 bg-foreground/10" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full">
        <div className="container mx-auto px-6 lg:px-16 h-full flex items-center">
          <div className="max-w-3xl">
            {/* Subtitle with line */}
            <div
              className={`flex items-center gap-4 mb-8 transition-all duration-700 delay-200 ${
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="w-12 h-px bg-secondary" />
              <p className="text-xs tracking-[0.4em] uppercase text-background/70 font-medium">
                {slides[currentSlide].subtitle}
              </p>
            </div>

            {/* Main Title */}
            <h1
              className={`mb-8 transition-all duration-700 delay-300 ${
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] block text-background tracking-[-0.02em]">
                {slides[currentSlide].title[0]}
              </span>
              <span className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] block text-secondary italic tracking-[-0.02em]">
                {slides[currentSlide].title[1]}
              </span>
            </h1>

            {/* Description */}
            <p
              className={`text-base md:text-lg text-background/60 max-w-md leading-relaxed mb-10 transition-all duration-700 delay-500 ${
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {slides[currentSlide].description}
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-700 ${
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Button
                asChild
                size="lg"
                className="bg-background text-foreground hover:bg-background/90 rounded-none h-14 px-8 text-xs tracking-[0.2em] uppercase font-medium group"
              >
                <Link href="/shop">
                  Shop Collection
                  <ArrowRight className="ml-3 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-none h-14 px-8 text-xs tracking-[0.2em] uppercase font-medium border-background/30 text-background hover:bg-background/10 hover:border-background/50 bg-transparent"
              >
                <Link href="/lookbook" className="flex items-center gap-3">
                  <Play className="h-4 w-4 fill-current" />
                  Watch Film
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-6 lg:left-16 flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`relative h-0.5 transition-all duration-500 ${
                currentSlide === index ? "w-12 bg-background" : "w-6 bg-background/30 hover:bg-background/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute bottom-12 right-6 lg:right-16 flex items-center gap-2 text-background/50 text-sm font-medium tracking-wider">
          <span className="text-background">{String(currentSlide + 1).padStart(2, "0")}</span>
          <span>/</span>
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-background/40">Scroll</span>
          <div className="w-px h-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-background/40 to-transparent" />
            <div className="absolute w-full h-1/2 bg-background animate-pulse-soft" />
          </div>
        </div>
      </div>

      {/* Side Text */}
      <div className="absolute top-1/2 -translate-y-1/2 right-6 lg:right-16 hidden xl:block">
        <p
          className="text-xs tracking-[0.4em] uppercase text-background/30 font-medium writing-mode-vertical rotate-180 vertical-rl"
        >
          Sustainable Fashion Since 2019
        </p>
      </div>
    </section>
  )
}
