import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SavingsCalculator } from "@/components/ev/savings-calculator"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { 
  ArrowLeft, 
  Battery, 
  Gauge, 
  Zap, 
  Clock, 
  MapPin,
  Shield,
  Star,
  CheckCircle,
  ExternalLink
} from "lucide-react"

// EV Database (in production, this would come from a database)
const evDatabase: Record<string, {
  id: string
  name: string
  brand: string
  price: number // in lakhs
  priceFormatted: string
  range: number // in km
  battery: number // in kWh
  topSpeed: number // in km/h
  acceleration: string // 0-100 or 0-60
  chargingTime: string
  fastChargingTime: string
  efficiency: number // km per kWh
  warranty: string
  batteryWarranty: string
  badge: string
  category: "2-Wheeler" | "4-Wheeler"
  description: string
  features: string[]
  colors: string[]
  pros: string[]
  cons: string[]
}> = {
  "1": {
    id: "1",
    name: "Nexon EV Max",
    brand: "Tata",
    price: 18.99,
    priceFormatted: "18.99 Lakh",
    range: 437,
    battery: 40.5,
    topSpeed: 140,
    acceleration: "0-100 km/h in 8.9s",
    chargingTime: "15 hours (home)",
    fastChargingTime: "56 min (10-80%)",
    efficiency: 10.8,
    warranty: "3 years / 1,25,000 km",
    batteryWarranty: "8 years / 1,60,000 km",
    badge: "Best Seller",
    category: "4-Wheeler",
    description: "The Tata Nexon EV Max is Pakistan's best-selling electric SUV, offering impressive range, peppy performance, and Tata's trusted build quality. It features a larger 40.5 kWh battery pack for extended range.",
    features: [
      "Connected car tech with ZConnect",
      "Automatic climate control",
      "7-inch touchscreen infotainment",
      "Regenerative braking modes",
      "Hill descent control",
      "Rain sensing wipers",
      "Auto headlamps"
    ],
    colors: ["Pristine White", "Daytona Grey", "Intensi-Teal", "Fearless Purple"],
    pros: ["Best-in-class range", "Affordable pricing", "Strong service network", "Good build quality"],
    cons: ["No sunroof option", "Rear seat space could be better", "Basic interior materials"]
  },
  "2": {
    id: "2",
    name: "450X",
    brand: "Ather",
    price: 1.54,
    priceFormatted: "1.54 Lakh",
    range: 146,
    battery: 3.7,
    topSpeed: 90,
    acceleration: "0-40 km/h in 3.3s",
    chargingTime: "5 hours (home)",
    fastChargingTime: "15 min (0-80%)",
    efficiency: 39.5,
    warranty: "3 years / 30,000 km",
    batteryWarranty: "5 years / 60,000 km",
    badge: "Editor's Choice",
    category: "2-Wheeler",
    description: "The Ather 450X is a premium electric scooter that combines cutting-edge technology with excellent performance. It features a touchscreen dashboard, over-the-air updates, and one of the best riding experiences in its segment.",
    features: [
      "7-inch touchscreen dashboard",
      "Google Maps navigation",
      "Bluetooth connectivity",
      "Over-the-air updates",
      "Reverse mode",
      "Theft detection",
      "AtherGrid charging network"
    ],
    colors: ["Mint Green", "Grey", "White", "Black"],
    pros: ["Best-in-class tech", "Smooth performance", "Premium build", "Fast charging network"],
    cons: ["Premium pricing", "Limited service centers", "Boot space could be larger"]
  },
  "3": {
    id: "3",
    name: "ZS EV",
    brand: "MG",
    price: 24.99,
    priceFormatted: "24.99 Lakh",
    range: 461,
    battery: 50.3,
    topSpeed: 175,
    acceleration: "0-100 km/h in 8.5s",
    chargingTime: "16.5 hours (home)",
    fastChargingTime: "60 min (0-80%)",
    efficiency: 9.2,
    warranty: "5 years / unlimited km",
    batteryWarranty: "8 years / 1,50,000 km",
    badge: "Premium",
    category: "4-Wheeler",
    description: "The MG ZS EV is a premium electric SUV that offers a perfect blend of style, space, and technology. With its 50.3 kWh battery and 461 km range, it's ideal for both city commutes and highway trips.",
    features: [
      "Panoramic sunroof",
      "10.1-inch infotainment",
      "360-degree camera",
      "PM 2.5 air filter",
      "6 airbags",
      "Level 2 ADAS",
      "Wireless phone charging"
    ],
    colors: ["Candy White", "Glaze Red", "Black Pearl", "Aurora Silver"],
    pros: ["Longest range in segment", "Premium features", "Spacious cabin", "Good ADAS"],
    cons: ["Higher price point", "Limited dealer network", "No AWD option"]
  },
  "4": {
    id: "4",
    name: "S1 Pro",
    brand: "Ola",
    price: 1.40,
    priceFormatted: "1.40 Lakh",
    range: 181,
    battery: 4.0,
    topSpeed: 116,
    acceleration: "0-40 km/h in 2.9s",
    chargingTime: "6.5 hours (home)",
    fastChargingTime: "18 min (0-75%)",
    efficiency: 45.3,
    warranty: "3 years / 40,000 km",
    batteryWarranty: "3 years / 40,000 km",
    badge: "Best Range",
    category: "2-Wheeler",
    description: "The Ola S1 Pro is a feature-packed electric scooter with industry-leading range and performance. Its 4.0 kWh battery delivers exceptional range, while the powerful motor provides thrilling acceleration.",
    features: [
      "7-inch touchscreen",
      "Navigation & music",
      "Voice assistant",
      "Proximity unlock",
      "Cruise control",
      "Hill hold",
      "Hypercharging network"
    ],
    colors: ["Jet Black", "Coral Glam", "Liquid Silver", "Neo Mint"],
    pros: ["Excellent range", "Feature rich", "Aggressive pricing", "Strong acceleration"],
    cons: ["Service network developing", "Software bugs reported", "Build quality concerns"]
  }
}

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  const ev = evDatabase[id]
  
  if (!ev) {
    return { title: "EV Not Found | EV Advisor" }
  }

  return {
    title: `${ev.brand} ${ev.name} | EV Advisor`,
    description: ev.description
  }
}

export default async function EVDetailPage({ params }: PageProps) {
  const { id } = await params
  const ev = evDatabase[id]

  if (!ev) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild className="gap-2 pl-0">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Hero Section */}
          <div className="mb-8 grid gap-8 lg:grid-cols-2">
            {/* Image Placeholder */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap className="h-32 w-32 text-primary/30" />
              </div>
              <div className="absolute left-4 top-4">
                <Badge className="bg-primary text-primary-foreground">
                  {ev.badge}
                </Badge>
              </div>
              <div className="absolute bottom-4 right-4">
                <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                  {ev.category}
                </Badge>
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center">
              <p className="text-lg text-muted-foreground">{ev.brand}</p>
              <h1 className="mb-2 text-4xl font-bold tracking-tight sm:text-5xl">
                {ev.name}
              </h1>
              <p className="mb-6 text-3xl font-bold text-primary">
                Rs {ev.priceFormatted}
                <span className="ml-2 text-base font-normal text-muted-foreground">
                  (ex-showroom)
                </span>
              </p>

              <p className="mb-6 text-muted-foreground">
                {ev.description}
              </p>

              {/* Quick Specs */}
              <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-lg border border-border/50 bg-card/50 p-3 text-center">
                  <Gauge className="mx-auto mb-1 h-5 w-5 text-primary" />
                  <p className="text-lg font-semibold">{ev.range} km</p>
                  <p className="text-xs text-muted-foreground">Range</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-card/50 p-3 text-center">
                  <Battery className="mx-auto mb-1 h-5 w-5 text-primary" />
                  <p className="text-lg font-semibold">{ev.battery} kWh</p>
                  <p className="text-xs text-muted-foreground">Battery</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-card/50 p-3 text-center">
                  <Zap className="mx-auto mb-1 h-5 w-5 text-primary" />
                  <p className="text-lg font-semibold">{ev.topSpeed} km/h</p>
                  <p className="text-xs text-muted-foreground">Top Speed</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-card/50 p-3 text-center">
                  <Clock className="mx-auto mb-1 h-5 w-5 text-primary" />
                  <p className="text-lg font-semibold">{ev.fastChargingTime}</p>
                  <p className="text-xs text-muted-foreground">Fast Charge</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="gap-2">
                  <MapPin className="h-4 w-4" />
                  Find Dealers
                </Button>
                <Button size="lg" variant="outline" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Book Test Drive
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <Tabs defaultValue="calculator" className="mb-12">
            <TabsList className="mb-6 grid w-full grid-cols-4">
              <TabsTrigger value="calculator">Savings Calculator</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="pros-cons">Pros & Cons</TabsTrigger>
            </TabsList>

            {/* Savings Calculator Tab */}
            <TabsContent value="calculator">
              <SavingsCalculator 
                evName={`${ev.brand} ${ev.name}`}
                evEfficiency={ev.efficiency}
                evPrice={ev.price}
                category={ev.category}
              />
            </TabsContent>

            {/* Specifications Tab */}
            <TabsContent value="specs">
              <Card className="border-border/50 bg-card/50">
                <CardHeader>
                  <CardTitle>Technical Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <SpecItem label="Range (ARAI)" value={`${ev.range} km`} />
                    <SpecItem label="Battery Capacity" value={`${ev.battery} kWh`} />
                    <SpecItem label="Top Speed" value={`${ev.topSpeed} km/h`} />
                    <SpecItem label="Acceleration" value={ev.acceleration} />
                    <SpecItem label="Efficiency" value={`${ev.efficiency} km/kWh`} />
                    <SpecItem label="Home Charging" value={ev.chargingTime} />
                    <SpecItem label="Fast Charging" value={ev.fastChargingTime} />
                    <SpecItem label="Vehicle Warranty" value={ev.warranty} />
                    <SpecItem label="Battery Warranty" value={ev.batteryWarranty} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Features Tab */}
            <TabsContent value="features">
              <Card className="border-border/50 bg-card/50">
                <CardHeader>
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {ev.features.map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-2 rounded-lg border border-border/30 bg-background/50 p-3"
                      >
                        <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <h4 className="mb-3 font-semibold">Available Colors</h4>
                    <div className="flex flex-wrap gap-2">
                      {ev.colors.map((color, index) => (
                        <Badge key={index} variant="outline">
                          {color}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pros & Cons Tab */}
            <TabsContent value="pros-cons">
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Pros */}
                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Star className="h-5 w-5" />
                      Pros
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {ev.pros.map((pro, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span className="text-sm">{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Cons */}
                <Card className="border-destructive/30 bg-destructive/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive">
                      <Shield className="h-5 w-5" />
                      Cons
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {ev.cons.map((con, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="mt-0.5 h-4 w-4 shrink-0 text-center text-destructive">-</span>
                          <span className="text-sm">{con}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border/30 bg-background/50 p-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}
