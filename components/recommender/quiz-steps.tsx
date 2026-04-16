"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { 
  Car, 
  Bike, 
  Home, 
  Building2, 
  Zap,
  Route,
  ArrowRight,
  ArrowLeft,
  CheckCircle2
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface QuizData {
  vehicleType: "2W" | "4W" | ""
  budgetRange: [number, number]
  dailyCommute: string
  chargingAccess: string
}

interface StepProps {
  data: QuizData
  updateData: (updates: Partial<QuizData>) => void
  onNext: () => void
  onPrev: () => void
  isFirst: boolean
  isLast: boolean
}

// Step 1: Vehicle Type Selection
export function VehicleTypeStep({ data, updateData, onNext }: StepProps) {
  const options = [
    {
      value: "2W",
      label: "2-Wheeler",
      description: "Electric scooters & motorcycles",
      icon: Bike,
    },
    {
      value: "4W",
      label: "4-Wheeler",
      description: "Electric cars & SUVs",
      icon: Car,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">What type of EV are you looking for?</h2>
        <p className="mt-2 text-muted-foreground">
          Select the vehicle category that fits your needs
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {options.map((option) => (
          <Card
            key={option.value}
            className={cn(
              "cursor-pointer border-2 transition-all hover:border-primary/50",
              data.vehicleType === option.value
                ? "border-primary bg-primary/5"
                : "border-border"
            )}
            onClick={() => updateData({ vehicleType: option.value as "2W" | "4W" })}
          >
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div
                className={cn(
                  "mb-4 flex h-16 w-16 items-center justify-center rounded-full",
                  data.vehicleType === option.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <option.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold">{option.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {option.description}
              </p>
              {data.vehicleType === option.value && (
                <CheckCircle2 className="mt-3 h-5 w-5 text-primary" />
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <Button
          onClick={onNext}
          disabled={!data.vehicleType}
          size="lg"
        >
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

// Step 2: Budget Range
export function BudgetStep({ data, updateData, onNext, onPrev }: StepProps) {
  const is2Wheeler = data.vehicleType === "2W"
  const minBudget = is2Wheeler ? 50000 : 500000
  const maxBudget = is2Wheeler ? 300000 : 5000000
  const step = is2Wheeler ? 10000 : 100000

  const formatCurrency = (value: number) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`
    }
    return `₹${(value / 1000).toFixed(0)}K`
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">What&apos;s your budget range?</h2>
        <p className="mt-2 text-muted-foreground">
          Drag the sliders to set your minimum and maximum budget
        </p>
      </div>

      <Card className="border-border">
        <CardContent className="p-6">
          <div className="mb-8 flex items-center justify-between">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Minimum</p>
              <p className="text-2xl font-bold text-primary">
                {formatCurrency(data.budgetRange[0])}
              </p>
            </div>
            <div className="flex-1 px-8">
              <div className="h-px bg-border" />
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Maximum</p>
              <p className="text-2xl font-bold text-primary">
                {formatCurrency(data.budgetRange[1])}
              </p>
            </div>
          </div>

          <Slider
            value={data.budgetRange}
            min={minBudget}
            max={maxBudget}
            step={step}
            onValueChange={(value) =>
              updateData({ budgetRange: value as [number, number] })
            }
            className="py-4"
          />

          <div className="mt-4 flex justify-between text-sm text-muted-foreground">
            <span>{formatCurrency(minBudget)}</span>
            <span>{formatCurrency(maxBudget)}</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onPrev} size="lg">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={onNext} size="lg">
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

// Step 3: Daily Commute
export function CommuteStep({ data, updateData, onNext, onPrev }: StepProps) {
  const options = [
    { value: "0-20", label: "0-20 km", description: "Short city commutes" },
    { value: "20-50", label: "20-50 km", description: "Regular daily travel" },
    { value: "50-100", label: "50-100 km", description: "Extended commutes" },
    { value: "100+", label: "100+ km", description: "Long distance travel" },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">How far do you travel daily?</h2>
        <p className="mt-2 text-muted-foreground">
          This helps us recommend EVs with the right range for your needs
        </p>
      </div>

      <RadioGroup
        value={data.dailyCommute}
        onValueChange={(value) => updateData({ dailyCommute: value })}
        className="grid gap-3 sm:grid-cols-2"
      >
        {options.map((option) => (
          <Label
            key={option.value}
            htmlFor={option.value}
            className={cn(
              "flex cursor-pointer items-center gap-4 rounded-lg border-2 p-4 transition-all hover:border-primary/50",
              data.dailyCommute === option.value
                ? "border-primary bg-primary/5"
                : "border-border"
            )}
          >
            <RadioGroupItem value={option.value} id={option.value} />
            <div className="flex items-center gap-3">
              <Route className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">{option.label}</p>
                <p className="text-sm text-muted-foreground">
                  {option.description}
                </p>
              </div>
            </div>
          </Label>
        ))}
      </RadioGroup>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onPrev} size="lg">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={onNext} disabled={!data.dailyCommute} size="lg">
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

// Step 4: Charging Access
export function ChargingStep({ data, updateData, onNext, onPrev, isLast }: StepProps) {
  const options = [
    {
      value: "home",
      label: "Home Charging",
      description: "I can install a charger at home",
      icon: Home,
    },
    {
      value: "workplace",
      label: "Workplace Charging",
      description: "Charging available at my office",
      icon: Building2,
    },
    {
      value: "public",
      label: "Public Stations Only",
      description: "I&apos;ll rely on public charging",
      icon: Zap,
    },
    {
      value: "both",
      label: "Home + Workplace",
      description: "Multiple charging options available",
      icon: CheckCircle2,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Where will you charge your EV?</h2>
        <p className="mt-2 text-muted-foreground">
          Your charging access affects which EVs work best for you
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <Card
            key={option.value}
            className={cn(
              "cursor-pointer border-2 transition-all hover:border-primary/50",
              data.chargingAccess === option.value
                ? "border-primary bg-primary/5"
                : "border-border"
            )}
            onClick={() => updateData({ chargingAccess: option.value })}
          >
            <CardContent className="flex items-center gap-4 p-4">
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg",
                  data.chargingAccess === option.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <option.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-medium">{option.label}</p>
                <p className="text-sm text-muted-foreground">
                  {option.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onPrev} size="lg">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!data.chargingAccess}
          size="lg"
          className="bg-primary"
        >
          {isLast ? "See Results" : "Continue"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
