"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Search, Filter, Battery, Gauge, Zap } from "lucide-react"
import { evData, type EV } from "../lib/ev-data"

export function EVListings() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedBrand, setSelectedBrand] = useState<string>("all")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000000])
  const [rangeMin, setRangeMin] = useState<number>(0)
  const [showMore, setShowMore] = useState(false)

  const brands = useMemo(() => {
    const uniqueBrands = Array.from(new Set(evData.map((ev: EV) => ev.brand)))
    return uniqueBrands.sort()
  }, [])

  const filteredEVs = useMemo(() => {
    return evData.filter((ev: EV) => {
      const matchesSearch = ev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ev.brand.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || ev.category === selectedCategory
      const matchesBrand = selectedBrand === "all" || ev.brand === selectedBrand
      const matchesPrice = ev.price >= priceRange[0] && ev.price <= priceRange[1]
      const matchesRange = ev.range >= rangeMin

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRange
    })
  }, [searchTerm, selectedCategory, selectedBrand, priceRange, rangeMin])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price)
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Explore Electric Vehicles</h2>
          <p className="text-lg text-muted-foreground">Find the perfect EV for your needs with our advanced search and filters</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card rounded-lg shadow-sm p-6 mb-8 border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background border-input"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-background border-input">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all" className="text-popover-foreground hover:bg-accent">All Categories</SelectItem>
                <SelectItem value="2-Wheeler" className="text-popover-foreground hover:bg-accent">2-Wheeler</SelectItem>
                <SelectItem value="4-Wheeler" className="text-popover-foreground hover:bg-accent">4-Wheeler</SelectItem>
              </SelectContent>
            </Select>

            {/* Brand Filter */}
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="bg-background border-input">
                <SelectValue placeholder="Brand" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all" className="text-popover-foreground hover:bg-accent">All Brands</SelectItem>
                {brands.map((brand: string) => (
                  <SelectItem key={brand} value={brand} className="text-popover-foreground hover:bg-accent">{brand}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Range Filter */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Min Range: {rangeMin} km
              </label>
              <Slider
                value={[rangeMin]}
                onValueChange={(value) => setRangeMin(value[0])}
                max={500}
                step={10}
                className="w-full"
              />
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-4">
            <label className="text-sm font-medium text-foreground mb-2 block">
              Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
            </label>
            <Slider
              value={priceRange}
              onValueChange={(value) => setPriceRange(value as [number, number])}
              max={3000000}
              min={0}
              step={50000}
              className="w-full"
            />
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredEVs.length} of {evData.length} vehicles
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
                setSelectedBrand("all")
                setPriceRange([0, 3000000])
                setRangeMin(0)
                setShowMore(false)
              }}
              className="border-border hover:bg-accent"
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </div>

        {/* EV Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEVs.slice(0, showMore ? filteredEVs.length : 4).map((ev: EV) => (
            <Card key={ev.id} className="hover:shadow-lg transition-shadow bg-card border-border hover:bg-accent/50">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg text-card-foreground">{ev.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{ev.brand}</p>
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">{ev.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-2xl font-bold text-primary">
                    {formatPrice(ev.price)}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Battery className="h-4 w-4 text-chart-1" />
                      <span className="text-card-foreground">{ev.range} km</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-chart-2" />
                      <span className="text-card-foreground">{ev.battery} kWh</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gauge className="h-4 w-4 text-chart-3" />
                      <span className="text-card-foreground">{ev.topSpeed} km/h</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {ev.description}
                  </p>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="sm">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* See More Button */}
        {filteredEVs.length > 4 && (
          <div className="mt-8 flex justify-center">
            <Button
              onClick={() => setShowMore(!showMore)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-2"
              size="lg"
            >
              {showMore ? "See Less" : `See More (${filteredEVs.length - 4} more)`}
            </Button>
          </div>
        )}

        {filteredEVs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No vehicles match your current filters.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
                setSelectedBrand("all")
                setPriceRange([0, 3000000])
                setRangeMin(0)
                setShowMore(false)
              }}
              className="mt-4 border-border hover:bg-accent"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}