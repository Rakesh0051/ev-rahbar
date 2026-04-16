"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import {
  VehicleTypeStep,
  BudgetStep,
  CommuteStep,
  ChargingStep,
  QuizData,
} from "./quiz-steps"
import { QuizResults } from "./quiz-results"
import { Car, IndianRupee, Route, Zap, CheckCircle2 } from "lucide-react"

const steps = [
  { id: 1, name: "Vehicle Type", icon: Car },
  { id: 2, name: "Budget", icon: IndianRupee },
  { id: 3, name: "Commute", icon: Route },
  { id: 4, name: "Charging", icon: Zap },
]

export function QuizWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [showResults, setShowResults] = useState(false)
  const [quizData, setQuizData] = useState<QuizData>({
    vehicleType: "",
    budgetRange: [500000, 2500000],
    dailyCommute: "",
    chargingAccess: "",
  })

  const updateQuizData = (updates: Partial<QuizData>) => {
    setQuizData((prev) => {
      const newData = { ...prev, ...updates }
      // Adjust budget range when vehicle type changes
      if (updates.vehicleType === "2W") {
        newData.budgetRange = [75000, 200000]
      } else if (updates.vehicleType === "4W") {
        newData.budgetRange = [1000000, 3000000]
      }
      return newData
    })
  }

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleReset = () => {
    setCurrentStep(1)
    setShowResults(false)
    setQuizData({
      vehicleType: "",
      budgetRange: [500000, 2500000],
      dailyCommute: "",
      chargingAccess: "",
    })
  }

  const progress = showResults ? 100 : ((currentStep - 1) / steps.length) * 100

  if (showResults) {
    return (
      <div className="mx-auto max-w-4xl">
        <QuizResults quizData={quizData} onReset={handleReset} />
      </div>
    )
  }

  const stepProps = {
    data: quizData,
    updateData: updateQuizData,
    onNext: handleNext,
    onPrev: handlePrev,
    isFirst: currentStep === 1,
    isLast: currentStep === steps.length,
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress Header */}
      <div className="mb-8">
        {/* Step indicators */}
        <div className="mb-4 flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${
                  currentStep > step.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : currentStep === step.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background text-muted-foreground"
                }`}
              >
                {currentStep > step.id ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <step.icon className="h-5 w-5" />
                )}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 w-8 sm:w-16 lg:w-24 ${
                    currentStep > step.id ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <Progress value={progress} className="h-2" />

        {/* Step label */}
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Step {currentStep} of {steps.length}: {steps[currentStep - 1].name}
        </p>
      </div>

      {/* Step Content */}
      <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
        {currentStep === 1 && <VehicleTypeStep {...stepProps} />}
        {currentStep === 2 && <BudgetStep {...stepProps} />}
        {currentStep === 3 && <CommuteStep {...stepProps} />}
        {currentStep === 4 && <ChargingStep {...stepProps} />}
      </div>
    </div>
  )
}
