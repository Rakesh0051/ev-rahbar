"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Battery,
  Gauge,
  IndianRupee,
  Zap,
  Award,
  ArrowRight,
  RotateCcw,
  GitCompare,
} from "lucide-react"
import { QuizData } from "./quiz-steps"
import Link from "next/link"

interface EVResult {
  id: string
  name: string
  brand: string
  type: "2W" | "4W"
  price: number
  range: number
  batteryCapacity: number
  chargingTime: string
  topSpeed: number
  matchScore: number
  badges: string[]
  image: string
}

// Mock EV data - in production, this would come from an API
const mockEVs: EVResult[] = [
  {
    id: "1",
    name: "Nexon EV Max",
    brand: "Tata",
    type: "4W",
    price: 1899000,
    range: 437,
    batteryCapacity: 40.5,
    chargingTime: "56 min (10-80%)",
    topSpeed: 140,
    matchScore: 95,
    badges: ["Best Value", "Top Rated"],
    image: "/evs/nexon-ev.jpg",
  },
  {
    id: "2",
    name: "ZS EV",
    brand: "MG",
    type: "4W",
    price: 2499000,
    range: 461,
    batteryCapacity: 50.3,
    chargingTime: "42 min (10-80%)",
    topSpeed: 175,
    matchScore: 88,
    badges: ["Premium"],
    image: "/evs/mg-zs.jpg",
  },
  {
    id: "3",
    name: "Tigor EV",
    brand: "Tata",
    type: "4W",
    price: 1249000,
    range: 315,
    batteryCapacity: 26,
    chargingTime: "65 min (10-80%)",
    topSpeed: 120,
    matchScore: 82,
    badges: ["Budget Friendly"],
    image: "/evs/tigor-ev.jpg",
  },
  {
    id: "4",
    name: "450X",
    brand: "Ather",
    type: "2W",
    price: 154000,
    range: 146,
    batteryCapacity: 3.7,
    chargingTime: "5h 45min (0-100%)",
    topSpeed: 90,
    matchScore: 94,
    badges: ["Best Value", "Smart Features"],
    image: "/evs/ather-450x.jpg",
  },
  {
    id: "5",
    name: "S1 Pro",
    brand: "Ola",
    type: "2W",
    price: 140000,
    range: 181,
    batteryCapacity: 4,
    chargingTime: "6h 30min (0-100%)",
    topSpeed: 116,
    matchScore: 91,
    badges: ["Best Range"],
    image: "/evs/ola-s1.jpg",
  },
  {
    id: "6",
    name: "Chetak",
    brand: "Bajaj",
    type: "2W",
    price: 148000,
    range: 126,
    batteryCapacity: 3.2,
    chargingTime: "5h (0-100%)",
    topSpeed: 73,
    matchScore: 78,
    badges: ["Classic Design"],
    image: "/evs/chetak.jpg",
  },
]

function calculateMatchScore(ev: EVResult, quizData: QuizData): number {
  let score = 70 // Base score

  // Budget match
  if (ev.price >= quizData.budgetRange[0] && ev.price <= quizData.budgetRange[1]) {
    score += 15
  } else if (ev.price < quizData.budgetRange[0]) {
    score += 10 // Under budget is okay
  } else {
    score -= 20 // Over budget is bad
  }

  // Range match based on daily commute
  const commuteMap: { [key: string]: number } = {
    "0-20": 50,
    "20-50": 100,
    "50-100": 200,
    "100+": 300,
  }
  const requiredRange = commuteMap[quizData.dailyCommute] || 100
  if (ev.range >= requiredRange * 2) {
    score += 15 // Excellent range
  } else if (ev.range >= requiredRange * 1.5) {
    score += 10
  } else if (ev.range >= requiredRange) {
    score += 5
  }

  return Math.min(100, Math.max(0, score))
}

function formatPrice(price: number): string {
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} Lakh`
  }
  return `₹${price.toLocaleString("en-IN")}`
}

interface QuizResultsProps {
  quizData: QuizData
  onReset: () => void
}

export function QuizResults({ quizData, onReset }: QuizResultsProps) {
  // Filter and sort EVs based on quiz data
  const filteredEVs = mockEVs
    .filter((ev) => ev.type === quizData.vehicleType)
    .map((ev) => ({
      ...ev,
      matchScore: calculateMatchScore(ev, quizData),
    }))
    .sort((a, b) => b.matchScore - a.matchScore)

  return (
    <div className="space-y-8">
      {/* Results Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Your Personalized EV Recommendations
        </h2>
        <p className="mt-2 text-muted-foreground">
          Based on your preferences, we found {filteredEVs.length} matching EVs
        </p>
      </div>

      {/* Summary Card */}
      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="flex flex-wrap items-center justify-center gap-6 p-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Vehicle Type</p>
            <p className="font-semibold">
              {quizData.vehicleType === "2W" ? "2-Wheeler" : "4-Wheeler"}
            </p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Budget</p>
            <p className="font-semibold">
              {formatPrice(quizData.budgetRange[0])} -{" "}
              {formatPrice(quizData.budgetRange[1])}
            </p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Daily Commute</p>
            <p className="font-semibold">{quizData.dailyCommute} km</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Charging</p>
            <p className="font-semibold capitalize">
              {quizData.chargingAccess.replace("-", " + ")}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Results Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filteredEVs.map((ev, index) => (
          <Card
            key={ev.id}
            className={`relative overflow-hidden border-border/50 transition-all hover:border-primary/50 hover:shadow-lg ${
              index === 0 ? "lg:col-span-2 border-primary/30" : ""
            }`}
          >
            {index === 0 && (
              <div className="absolute right-4 top-4 z-10">
                <Badge className="bg-primary text-primary-foreground">
                  <Award className="mr-1 h-3 w-3" />
                  Top Match
                </Badge>
              </div>
            )}

            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{ev.brand}</p>
                  <h3 className="text-xl font-bold">{ev.name}</h3>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Match</span>
                    <span className="text-2xl font-bold text-primary">
                      {ev.matchScore}%
                    </span>
                  </div>
                  <Progress value={ev.matchScore} className="mt-1 h-2 w-24" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {ev.badges.map((badge) => (
                  <Badge key={badge} variant="secondary" className="text-xs">
                    {badge}
                  </Badge>
                ))}
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Price</p>
                    <p className="font-semibold">{formatPrice(ev.price)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Range</p>
                    <p className="font-semibold">{ev.range} km</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Battery className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Battery</p>
                    <p className="font-semibold">{ev.batteryCapacity} kWh</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Top Speed</p>
                    <p className="font-semibold">{ev.topSpeed} km/h</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button variant="outline" size="sm" className="flex-1" asChild>
                  <Link href={`/ev/${ev.id}`}>
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/compare?evs=${ev.id}`}>
                    <GitCompare className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center gap-4 pt-4 sm:flex-row sm:justify-center">
        <Button variant="outline" onClick={onReset} size="lg">
          <RotateCcw className="mr-2 h-4 w-4" />
          Start Over
        </Button>
        <Button size="lg" asChild>
          <Link href="/compare">
            <GitCompare className="mr-2 h-4 w-4" />
            Compare Selected EVs
          </Link>
        </Button>
      </div>
    </div>
  )
}
