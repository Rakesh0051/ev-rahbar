"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Battery, Gauge, Zap } from "lucide-react"

const featuredEVs = [
  {
    id: "1",
    name: "Nexon EV Max",
    brand: "Tata",
    price: "₹18.99 Lakh",
    range: "437 km",
    battery: "40.5 kWh",
    topSpeed: "140 km/h",
    badge: "Best Seller",
    category: "4-Wheeler",
  },
  {
    id: "2",
    name: "450X",
    brand: "Ather",
    price: "₹1.54 Lakh",
    range: "146 km",
    battery: "3.7 kWh",
    topSpeed: "90 km/h",
    badge: "Editor&apos;s Choice",
    category: "2-Wheeler",
  },
  {
    id: "3",
    name: "ZS EV",
    brand: "MG",
    price: "₹24.99 Lakh",
    range: "461 km",
    battery: "50.3 kWh",
    topSpeed: "175 km/h",
    badge: "Premium",
    category: "4-Wheeler",
  },
  {
    id: "4",
    name: "S1 Pro",
    brand: "Ola",
    price: "₹1.40 Lakh",
    range: "181 km",
    battery: "4.0 kWh",
    topSpeed: "116 km/h",
    badge: "Best Range",
    category: "2-Wheeler",
  },
]

export function FeaturedEVs() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Featured EVs
            </h2>
            <p className="mt-2 text-muted-foreground">
              Popular electric vehicles that are making waves in Pakistan
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/recommender">
              View All EVs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* EV Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredEVs.map((ev) => (
            <Link key={ev.id} href={`/ev/${ev.id}`} className="group">
              <Card className="h-full overflow-hidden border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                {/* Image placeholder with gradient */}
                <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="h-16 w-16 text-primary/30" />
                  </div>
                  <div className="absolute left-3 top-3">
                    <Badge
                      variant="secondary"
                      className="bg-background/80 backdrop-blur-sm"
                    >
                      {ev.badge}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                      {ev.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  {/* Title & Price */}
                  <div className="mb-3">
                    <p className="text-sm text-muted-foreground">{ev.brand}</p>
                    <h3 className="text-lg font-semibold">{ev.name}</h3>
                    <p className="mt-1 text-lg font-bold text-primary">
                      {ev.price}
                    </p>
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
                    <div className="flex flex-col items-center text-center">
                      <Gauge className="mb-1 h-4 w-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Range</span>
                      <span className="text-xs font-medium">{ev.range}</span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <Battery className="mb-1 h-4 w-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Battery</span>
                      <span className="text-xs font-medium">{ev.battery}</span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <Zap className="mb-1 h-4 w-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Speed</span>
                      <span className="text-xs font-medium">{ev.topSpeed}</span>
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
