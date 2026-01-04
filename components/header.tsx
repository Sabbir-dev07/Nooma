"use client"

import Link from "next/link"
import { ShoppingBag, Search, User, Menu, X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "New In", href: "/collections" },
    { label: "Women", href: "/women" },
    { label: "Men", href: "/men" },
    { label: "Collections", href: "/lifestyle" },
    { label: "About", href: "/about" },
  ]

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-foreground text-background py-2.5 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="mx-12 text-[11px] tracking-[0.25em] uppercase font-medium">
              Complimentary Shipping on Orders Over $150 &nbsp;&nbsp;•&nbsp;&nbsp; Sustainable Packaging
              &nbsp;&nbsp;•&nbsp;&nbsp; 30-Day Returns &nbsp;&nbsp;•&nbsp;&nbsp; Made with Intention
            </span>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          isScrolled ? "bg-background/98 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.05)]" : "bg-background"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-16">
          <div className="flex h-18 items-center justify-between">
            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-10 w-10 hover:bg-transparent"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </Button>

            {/* Logo */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0">
              <span className="font-serif text-2xl lg:text-[28px] tracking-[-0.02em] text-foreground">NOOMA</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative text-[13px] tracking-[0.08em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-medium line-animate"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-10 w-10 hover:bg-accent">
                <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </Button>
              <Link href="/account">
                <Button variant="ghost" size="icon" className="hidden sm:flex h-10 w-10 hover:bg-accent">
                  <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </Button>
              </Link>
              <Link href="/wishlist">
                <Button variant="ghost" size="icon" className="hidden sm:flex h-10 w-10 hover:bg-accent">
                  <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </Button>
              </Link>
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative h-10 w-10 hover:bg-accent">
                  <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  <span className="absolute -top-0 -right-0 h-[18px] w-[18px] rounded-full bg-secondary text-secondary-foreground text-[10px] font-semibold flex items-center justify-center">
                    2
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-background border-b border-border transition-all duration-400 overflow-hidden ${
            isMobileMenuOpen ? "max-h-125 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="container mx-auto px-6 py-8 flex flex-col gap-1">
            {navLinks.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-2xl font-serif text-foreground/80 hover:text-foreground transition-colors py-3 border-b border-border/50"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-4 pt-6 mt-4">
              <Link
                href="/account"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="h-4 w-4" strokeWidth={1.5} />
                Account
              </Link>
              <Link
                href="/wishlist"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Heart className="h-4 w-4" strokeWidth={1.5} />
                Wishlist
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
