"use client"

import { useEffect, useRef, useState } from "react"

interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
  image?: string
  align?: "left" | "center"
}

export function PageHeader({ title, subtitle, description, image, align = "center" }: PageHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      className={`relative ${image ? "min-h-[50vh] md:min-h-[60vh]" : "py-16 md:py-24 lg:py-28"} flex items-center overflow-hidden`}
    >
      {image && (
        <>
          <div className="absolute inset-0">
            <img
              src={image || "/placeholder.svg"}
              alt=""
              className={`w-full h-full object-cover transition-transform duration-1000 ${isVisible ? "scale-100" : "scale-105"}`}
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-foreground/70 via-foreground/40 to-foreground/20" />
        </>
      )}

      <div
        ref={headerRef}
        className={`container mx-auto px-6 lg:px-16 relative z-10 ${align === "center" ? "text-center" : "text-left"}`}
      >
        {subtitle && (
          <p
            className={`text-xs tracking-[0.4em] uppercase mb-5 font-medium transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            } ${image ? "text-background/70" : "text-secondary"}`}
          >
            {subtitle}
          </p>
        )}
        <h1
          className={`font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.02em] transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          } ${image ? "text-background" : "text-foreground"}`}
        >
          {title}
        </h1>
        {description && (
          <p
            className={`mt-6 text-base md:text-lg max-w-2xl leading-relaxed transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            } ${align === "center" ? "mx-auto" : ""} ${image ? "text-background/80" : "text-muted-foreground"}`}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
