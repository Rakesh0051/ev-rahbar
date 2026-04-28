"use client"

import { Sparkles } from "lucide-react"
import { EVListings } from "@/components/ev-listings"

export function Hero() {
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

        {/* EV Listings */}
        <div className="mt-12">
          <EVListings />
        </div>
      </div>
    </section>
  )
}
