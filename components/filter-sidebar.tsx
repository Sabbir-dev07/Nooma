"use client"

import { useState } from "react"
import { ChevronDown, X } from "lucide-react"

interface FilterSidebarProps {
  categories: string[]
  colors: string[]
  sizes: string[]
  onFilterChange?: (filters: FilterState) => void
}

interface FilterState {
  categories: string[]
  colors: string[]
  sizes: string[]
  priceRange: [number, number]
}

export function FilterSidebar({ categories, colors, sizes }: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState<string[]>(["category", "color", "size"])
  const [selectedFilters, setSelectedFilters] = useState<FilterState>({
    categories: [],
    colors: [],
    sizes: [],
    priceRange: [0, 500],
  })

  const toggleSection = (section: string) => {
    setOpenSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const toggleFilter = (type: keyof FilterState, value: string) => {
    if (type === "priceRange") return
    setSelectedFilters((prev) => ({
      ...prev,
      [type]: prev[type].includes(value) ? prev[type].filter((v) => v !== value) : [...prev[type], value],
    }))
  }

  const clearAllFilters = () => {
    setSelectedFilters({
      categories: [],
      colors: [],
      sizes: [],
      priceRange: [0, 500],
    })
  }

  const hasActiveFilters =
    selectedFilters.categories.length > 0 || selectedFilters.colors.length > 0 || selectedFilters.sizes.length > 0

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="sticky top-28">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-sm tracking-[0.2em] uppercase font-medium">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="border-t border-border py-6">
          <button
            onClick={() => toggleSection("category")}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="text-sm font-medium">Category</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${openSections.includes("category") ? "rotate-180" : ""}`}
            />
          </button>
          {openSections.includes("category") && (
            <div className="mt-4 space-y-3">
              {categories.map((category) => (
                <label key={category} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedFilters.categories.includes(category)}
                    onChange={() => toggleFilter("categories", category)}
                    className="w-4 h-4 rounded border-border text-foreground focus:ring-foreground"
                  />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {category}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Color Filter */}
        <div className="border-t border-border py-6">
          <button onClick={() => toggleSection("color")} className="flex items-center justify-between w-full text-left">
            <span className="text-sm font-medium">Color</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${openSections.includes("color") ? "rotate-180" : ""}`}
            />
          </button>
          {openSections.includes("color") && (
            <div className="mt-4 flex flex-wrap gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => toggleFilter("colors", color)}
                  className={`px-3 py-1.5 text-xs border transition-colors ${
                    selectedFilters.colors.includes(color)
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Size Filter */}
        <div className="border-t border-border py-6">
          <button onClick={() => toggleSection("size")} className="flex items-center justify-between w-full text-left">
            <span className="text-sm font-medium">Size</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${openSections.includes("size") ? "rotate-180" : ""}`}
            />
          </button>
          {openSections.includes("size") && (
            <div className="mt-4 flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleFilter("sizes", size)}
                  className={`w-10 h-10 text-xs border transition-colors ${
                    selectedFilters.sizes.includes(size)
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="border-t border-border pt-6">
            <p className="text-xs text-muted-foreground mb-3">Active Filters</p>
            <div className="flex flex-wrap gap-2">
              {[...selectedFilters.categories, ...selectedFilters.colors, ...selectedFilters.sizes].map((filter) => (
                <span key={filter} className="inline-flex items-center gap-1 px-2 py-1 bg-muted text-xs">
                  {filter}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => {
                      if (selectedFilters.categories.includes(filter)) toggleFilter("categories", filter)
                      else if (selectedFilters.colors.includes(filter)) toggleFilter("colors", filter)
                      else toggleFilter("sizes", filter)
                    }}
                  />
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
