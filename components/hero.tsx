"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <section className="relative overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[600px] translate-x-1/4 translate-y-1/4 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
          <Sparkles className="h-4 w-4" />
          <span>Pakistan&apos;s #1 EV Discovery Platform</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Find Your Perfect{" "}
          <span className="text-primary">Electric Vehicle</span>
        </h1>

        {/* Subheading */}
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
          Compare EVs, discover government incentives, and connect with trusted
          dealers. Make your switch to electric easy and informed.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search EVs, brands, or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 pl-12 pr-4 text-base"
            />
          </div>
          <Button type="submit" size="lg" className="h-12 px-8">
            Search
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        {/* Quick links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span>Popular:</span>
          <button
            onClick={() => router.push("/search?q= Vlektra Velocity 180")}
            className="rounded-full border border-border px-3 py-1 transition-colors hover:border-primary hover:text-primary"
          >
            Vlektra Velocity 180
          </button>
           <button
            onClick={() => router.push("/search?q=JMEV EV3")}
            className="rounded-full border border-border px-3 py-1 transition-colors hover:border-primary hover:text-primary"
          >
           JMEV EV3
          </button>
          <button
            onClick={() => router.push("/search?q=Jolta JE-100L")}
            className="rounded-full border border-border px-3 py-1 transition-colors hover:border-primary hover:text-primary"
          >
           Jolta JE-100L
          </button>
          <button
            onClick={() => router.push("/search?q=Deepal S07")}
            className="rounded-full border border-border px-3 py-1 transition-colors hover:border-primary hover:text-primary"
          >
           Deepal S07
          </button>

        </div>
      </div>
    </section>
  )
}
