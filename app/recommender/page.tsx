import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { QuizWizard } from "@/components/recommender/quiz-wizard"
import { Sparkles } from "lucide-react"

export const metadata = {
  title: "EV Recommender | Find Your Perfect Electric Vehicle",
  description:
    "Take our smart quiz to find EVs that match your budget, lifestyle, and daily needs. Get personalized recommendations with match scores.",
}

export default function RecommenderPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            <span>Smart EV Matching</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Find Your Perfect EV
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Answer a few questions about your needs, and we&apos;ll recommend the
            best electric vehicles for you with personalized match scores.
          </p>
        </div>

        {/* Quiz Component */}
        <QuizWizard />
      </main>
      <Footer />
    </div>
  )
}
