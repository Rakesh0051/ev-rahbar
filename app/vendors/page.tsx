"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  MapPin,
  Phone,
  Mail,
  Globe,
  ExternalLink,
  Building2,
  Star,
  Clock,
  Car
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

type Vendor = {
  id: string
  companyName: string
  ownerName: string
  email: string
  phone: string
  city: string
  state: string
  website: string
  evBrands: string[]
  status: "approved"
  registeredDate: string
  rating: number
  reviewCount: number
  specialties: string[]
  operatingHours: string
}

const approvedVendors: Vendor[] = [
  {
    id: "3",
    companyName: "Electra Auto",
    ownerName: "Amit Patel",
    email: "sales@electraauto.com",
    phone: "+91 76543 21098",
    city: "Ahmedabad",
    state: "Gujarat",
    website: "www.electraauto.com",
    evBrands: ["Tata", "Mahindra"],
    status: "approved",
    registeredDate: "Apr 08, 2026",
    rating: 4.8,
    reviewCount: 127,
    specialties: ["Battery Replacement", "Charging Setup", "Maintenance"],
    operatingHours: "Mon-Sat: 9AM-7PM"
  },
  {
    id: "4",
    companyName: "Future Wheels",
    ownerName: "Sneha Reddy",
    email: "hello@futurewheels.in",
    phone: "+91 65432 10987",
    city: "Hyderabad",
    state: "Telangana",
    website: "www.futurewheels.in",
    evBrands: ["MG", "Hyundai", "Kia"],
    status: "approved",
    registeredDate: "Apr 05, 2026",
    rating: 4.6,
    reviewCount: 89,
    specialties: ["New EV Sales", "Test Drives", "Financing"],
    operatingHours: "Mon-Sun: 10AM-8PM"
  },
  {
    id: "7",
    companyName: "Metro EV Solutions",
    ownerName: "Rahul Sharma",
    email: "contact@metroev.in",
    phone: "+91 98765 43210",
    city: "Mumbai",
    state: "Maharashtra",
    website: "www.metroev.in",
    evBrands: ["Tata", "MG", "BYD", "Tesla"],
    status: "approved",
    registeredDate: "Mar 15, 2026",
    rating: 4.9,
    reviewCount: 203,
    specialties: ["Premium Brands", "Home Charging", "Insurance"],
    operatingHours: "Mon-Sat: 9AM-8PM, Sun: 11AM-6PM"
  },
  {
    id: "8",
    companyName: "Green Drive Motors",
    ownerName: "Priya Singh",
    email: "info@greendrive.in",
    phone: "+91 87654 32109",
    city: "Delhi",
    state: "Delhi NCR",
    website: "www.greendrive.in",
    evBrands: ["Ather", "Ola", "TVS", "Bajaj"],
    status: "approved",
    registeredDate: "Mar 22, 2026",
    rating: 4.7,
    reviewCount: 156,
    specialties: ["Two-Wheelers", "Service Center", "Parts"],
    operatingHours: "Mon-Sat: 8AM-6PM"
  },
  {
    id: "9",
    companyName: "EcoMotion Hub",
    ownerName: "Vikram Rao",
    email: "sales@ecomotion.in",
    phone: "+91 76543 21098",
    city: "Bangalore",
    state: "Karnataka",
    website: "www.ecomotion.in",
    evBrands: ["Tata", "Mahindra", "Kia", "Hyundai"],
    status: "approved",
    registeredDate: "Mar 10, 2026",
    rating: 4.5,
    reviewCount: 94,
    specialties: ["Fleet Solutions", "Corporate Sales", "Maintenance"],
    operatingHours: "Mon-Fri: 9AM-7PM, Sat: 9AM-5PM"
  },
  {
    id: "10",
    companyName: "ChargePoint Dealers",
    ownerName: "Anjali Gupta",
    email: "hello@chargepoint.in",
    phone: "+91 65432 10987",
    city: "Pune",
    state: "Maharashtra",
    website: "www.chargepoint.in",
    evBrands: ["MG", "BYD", "Ola"],
    status: "approved",
    registeredDate: "Mar 28, 2026",
    rating: 4.4,
    reviewCount: 78,
    specialties: ["Charging Solutions", "Home Installation", "Consultation"],
    operatingHours: "Mon-Sat: 10AM-6PM"
  }
]

export default function VendorsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedState, setSelectedState] = useState<string>("all")
  const [selectedBrand, setSelectedBrand] = useState<string>("all")

  const filteredVendors = approvedVendors.filter((vendor) => {
    const matchesSearch =
      vendor.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.evBrands.some(brand => brand.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesState = selectedState === "all" || vendor.state === selectedState
    const matchesBrand = selectedBrand === "all" || vendor.evBrands.includes(selectedBrand)

    return matchesSearch && matchesState && matchesBrand
  })

  const states = Array.from(new Set(approvedVendors.map(v => v.state))).sort()
  const brands = Array.from(new Set(approvedVendors.flatMap(v => v.evBrands))).sort()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Page header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-4">
              Find EV Dealers Near You
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with trusted electric vehicle dealers and service centers.
              Get expert advice, test drives, and maintenance services.
            </p>
          </div>

          {/* Search and filters */}
          <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search dealers, brands, or cities..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                {states.map((state) => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select brand" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {brands.map((brand) => (
                  <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Results count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredVendors.length} dealer{filteredVendors.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Vendors grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVendors.length === 0 ? (
              <div className="col-span-full py-12 text-center">
                <Building2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4 text-muted-foreground">No dealers found matching your criteria</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedState("all")
                    setSelectedBrand("all")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              filteredVendors.map((vendor) => (
                <Card key={vendor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{vendor.companyName}</CardTitle>
                          <CardDescription>{vendor.ownerName}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{vendor.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({vendor.reviewCount})
                        </span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{vendor.city}, {vendor.state}</span>
                    </div>

                    {/* Contact */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{vendor.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="truncate">{vendor.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <a
                          href={`https://${vendor.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline flex items-center gap-1"
                        >
                          {vendor.website}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    {/* EV Brands */}
                    <div>
                      <p className="text-sm font-medium mb-2">Brands Available</p>
                      <div className="flex flex-wrap gap-1.5">
                        {vendor.evBrands.map((brand) => (
                          <Badge key={brand} variant="secondary" className="text-xs">
                            {brand}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Specialties */}
                    <div>
                      <p className="text-sm font-medium mb-2">Specialties</p>
                      <div className="flex flex-wrap gap-1.5">
                        {vendor.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Operating Hours */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t border-border">
                      <Clock className="h-4 w-4" />
                      <span>{vendor.operatingHours}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1 gap-2">
                        <Car className="h-4 w-4" />
                        Contact Dealer
                      </Button>
                      <Button variant="outline" size="icon">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}