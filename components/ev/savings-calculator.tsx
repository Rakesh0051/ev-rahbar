"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  Calculator, 
  TrendingUp, 
  Fuel, 
  Zap, 
  Leaf,
  IndianRupee,
  Car
} from "lucide-react"

interface SavingsCalculatorProps {
  evName: string
  evEfficiency: number // km per kWh
  evPrice: number // in lakhs
  category: "2-Wheeler" | "4-Wheeler"
}

export function SavingsCalculator({ 
  evName, 
  evEfficiency, 
  evPrice,
  category 
}: SavingsCalculatorProps) {
  // Default values based on vehicle category
  const defaults = category === "2-Wheeler" 
    ? { mileage: 30, fuelPrice: 105, dailyKm: 25, electricityRate: 6 }
    : { mileage: 12, fuelPrice: 105, dailyKm: 40, electricityRate: 6 }

  const [dailyKm, setDailyKm] = useState(defaults.dailyKm)
  const [petrolPrice, setPetrolPrice] = useState(defaults.fuelPrice)
  const [petrolMileage, setPetrolMileage] = useState(defaults.mileage)
  const [electricityRate, setElectricityRate] = useState(defaults.electricityRate)

  const calculations = useMemo(() => {
    const yearsToCalculate = 5
    const daysPerYear = 300 // accounting for weekends/holidays

    // Annual distance
    const annualKm = dailyKm * daysPerYear

    // Petrol vehicle costs (5 years)
    const petrolLitresPerYear = annualKm / petrolMileage
    const annualPetrolCost = petrolLitresPerYear * petrolPrice
    const fiveYearPetrolCost = annualPetrolCost * yearsToCalculate

    // EV costs (5 years)
    const kWhPerYear = annualKm / evEfficiency
    const annualElectricityCost = kWhPerYear * electricityRate
    const fiveYearElectricityCost = annualElectricityCost * yearsToCalculate

    // Savings
    const annualSavings = annualPetrolCost - annualElectricityCost
    const fiveYearSavings = fiveYearPetrolCost - fiveYearElectricityCost

    // CO2 savings (approximate: 2.3kg CO2 per litre of petrol)
    const co2SavedPerYear = (petrolLitresPerYear * 2.3) / 1000 // in tonnes
    const fiveYearCO2Saved = co2SavedPerYear * yearsToCalculate

    // Payback period (assuming EV premium over equivalent petrol vehicle)
    const evPremium = category === "2-Wheeler" ? 50000 : 500000 // approximate premium
    const paybackYears = annualSavings > 0 ? evPremium / annualSavings : 0

    return {
      annualKm,
      annualPetrolCost,
      fiveYearPetrolCost,
      annualElectricityCost,
      fiveYearElectricityCost,
      annualSavings,
      fiveYearSavings,
      fiveYearCO2Saved,
      paybackYears,
      kWhPerYear
    }
  }, [dailyKm, petrolPrice, petrolMileage, electricityRate, evEfficiency, category])

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `${(amount / 100000).toFixed(2)} Lakh`
    }
    return amount.toLocaleString("en-IN")
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Calculator className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">5-Year Savings Calculator</CardTitle>
            <CardDescription>
              Calculate your savings with {evName} vs a petrol vehicle
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Input Controls */}
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Daily Commute */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Daily Commute</Label>
              <span className="text-sm font-semibold text-primary">{dailyKm} km</span>
            </div>
            <Slider
              value={[dailyKm]}
              onValueChange={([value]) => setDailyKm(value)}
              min={5}
              max={category === "2-Wheeler" ? 100 : 200}
              step={5}
              className="py-2"
            />
            <p className="text-xs text-muted-foreground">
              {(dailyKm * 300).toLocaleString()} km per year (300 days)
            </p>
          </div>

          {/* Petrol Price */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Petrol Price</Label>
              <span className="text-sm font-semibold text-primary">Rs {petrolPrice}/L</span>
            </div>
            <Slider
              value={[petrolPrice]}
              onValueChange={([value]) => setPetrolPrice(value)}
              min={80}
              max={150}
              step={1}
              className="py-2"
            />
            <p className="text-xs text-muted-foreground">
              Current average: Rs 105/litre
            </p>
          </div>

          {/* Petrol Mileage */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">
                {category === "2-Wheeler" ? "Petrol Scooter" : "Petrol Car"} Mileage
              </Label>
              <span className="text-sm font-semibold text-primary">{petrolMileage} km/L</span>
            </div>
            <Slider
              value={[petrolMileage]}
              onValueChange={([value]) => setPetrolMileage(value)}
              min={category === "2-Wheeler" ? 20 : 8}
              max={category === "2-Wheeler" ? 60 : 25}
              step={1}
              className="py-2"
            />
            <p className="text-xs text-muted-foreground">
              Typical {category === "2-Wheeler" ? "scooter" : "sedan"} mileage
            </p>
          </div>

          {/* Electricity Rate */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Electricity Rate</Label>
              <span className="text-sm font-semibold text-primary">Rs {electricityRate}/kWh</span>
            </div>
            <Slider
              value={[electricityRate]}
              onValueChange={([value]) => setElectricityRate(value)}
              min={3}
              max={12}
              step={0.5}
              className="py-2"
            />
            <p className="text-xs text-muted-foreground">
              Home charging rate (varies by state)
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-card px-3 text-sm text-muted-foreground">
              5-Year Comparison
            </span>
          </div>
        </div>

        {/* Results Comparison */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Petrol Vehicle */}
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Fuel className="h-5 w-5 text-destructive" />
              <span className="font-medium text-destructive">Petrol Vehicle</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Annual fuel cost</span>
                <span>Rs {formatCurrency(calculations.annualPetrolCost)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>5-Year fuel cost</span>
                <span className="text-destructive">Rs {formatCurrency(calculations.fiveYearPetrolCost)}</span>
              </div>
            </div>
          </div>

          {/* Electric Vehicle */}
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-medium text-primary">{evName}</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Annual electricity cost</span>
                <span>Rs {formatCurrency(calculations.annualElectricityCost)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>5-Year electricity cost</span>
                <span className="text-primary">Rs {formatCurrency(calculations.fiveYearElectricityCost)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Summary */}
        <div className="rounded-xl border-2 border-primary/50 bg-gradient-to-br from-primary/10 to-primary/5 p-6">
          <div className="grid gap-6 sm:grid-cols-3">
            {/* Total Savings */}
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center gap-1">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Total Savings</span>
              </div>
              <p className="text-3xl font-bold text-primary">
                Rs {formatCurrency(calculations.fiveYearSavings)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">over 5 years</p>
            </div>

            {/* CO2 Saved */}
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center gap-1">
                <Leaf className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">CO2 Reduced</span>
              </div>
              <p className="text-3xl font-bold text-primary">
                {calculations.fiveYearCO2Saved.toFixed(1)} tons
              </p>
              <p className="mt-1 text-xs text-muted-foreground">carbon emissions</p>
            </div>

            {/* Payback Period */}
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center gap-1">
                <IndianRupee className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Payback Period</span>
              </div>
              <p className="text-3xl font-bold text-primary">
                {calculations.paybackYears.toFixed(1)} yrs
              </p>
              <p className="mt-1 text-xs text-muted-foreground">to recover premium</p>
            </div>
          </div>
        </div>

        {/* Efficiency Note */}
        <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-4">
          <Car className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
          <div className="text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">{evName}</strong> has an efficiency of{" "}
              <strong className="text-primary">{evEfficiency} km/kWh</strong>, meaning it uses{" "}
              {(calculations.kWhPerYear).toFixed(0)} kWh annually for your commute.
            </p>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="border-primary/30 bg-primary/5">
            <Zap className="mr-1 h-3 w-3" />
            Zero emissions while driving
          </Badge>
          <Badge variant="outline" className="border-primary/30 bg-primary/5">
            <TrendingUp className="mr-1 h-3 w-3" />
            Lower maintenance costs
          </Badge>
          <Badge variant="outline" className="border-primary/30 bg-primary/5">
            <Leaf className="mr-1 h-3 w-3" />
            Eco-friendly choice
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
