import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { PillarCards } from "@/components/pillar-cards"
import { FeaturedEVs } from "@/components/featured-evs"
import { Stats } from "@/components/stats"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <PillarCards />
        <Stats />
        <FeaturedEVs />
      </main>
      <Footer />
    </div>
  )
}
