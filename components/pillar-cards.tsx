"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Car, FileText, Store } from "lucide-react"

const pillars = [
  {
    title: "EV Recommender",
    description:
      "Take our smart quiz to find EVs that match your budget, lifestyle, and daily needs. Get personalized recommendations with match scores.",
    icon: Car,
    href: "/recommender",
    stats: "500+ EVs",
    color: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    title: "Govt. Schemes",
    description:
      "Explore subsidies, tax rebates, and incentives available in your state. Save lakhs on your EV purchase with the right schemes.",
    icon: FileText,
    href: "/schemes",
    stats: "28 States",
    color: "from-blue-500/20 to-blue-600/5",
  },
  {
    title: "Vendor Directory",
    description:
      "Find authorized dealers, charging stations, and service centers near you. Connect with verified vendors for the best deals.",
    icon: Store,
    href: "/vendors",
    stats: "2000+ Vendors",
    color: "from-amber-500/20 to-amber-600/5",
  },
]

export function PillarCards() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your Complete EV Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Everything you need to make an informed decision about your electric
            vehicle purchase, all in one place.
          </p>
        </div>

        {/* Pillar Cards Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Link key={pillar.title} href={pillar.href} className="group">
              <Card className="relative h-full overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <CardContent className="relative flex h-full flex-col p-6">
                  {/* Icon */}
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <pillar.icon className="h-6 w-6" />
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 text-xl font-semibold">{pillar.title}</h3>
                  <p className="mb-6 flex-1 text-sm text-muted-foreground">
                    {pillar.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">
                      {pillar.stats}
                    </span>
                    <div className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors group-hover:text-primary">
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
