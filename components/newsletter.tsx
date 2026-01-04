"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Check } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section className="py-24 md:py-32 lg:py-40 bg-foreground text-background relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-background/50 mb-6 font-medium">Stay Connected</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-background mb-6 tracking-[-0.02em]">
            Join the NOOMA World
          </h2>

          <p className="text-base md:text-lg text-background/50 max-w-xl mx-auto leading-relaxed mb-10">
            Be the first to discover new arrivals, exclusive collections, and receive 10% off your first order.
          </p>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-background/5 border-background/20 text-background placeholder:text-background/30 rounded-none h-14 px-5 text-sm focus:bg-background/10 focus:border-background/40 transition-colors"
                required
              />
              <Button
                type="submit"
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-none h-14 px-8 text-xs tracking-[0.2em] uppercase font-medium group"
              >
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-3 py-4">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                <Check className="h-5 w-5 text-secondary" />
              </div>
              <span className="text-lg text-background">Welcome to the community!</span>
            </div>
          )}

          <p className="text-[11px] text-background/30 tracking-wide mt-6">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
