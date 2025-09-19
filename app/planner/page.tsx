import { ItineraryPlanner } from "@/components/itinerary-planner"

export default function PlannerPage() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-4">AI Itinerary Planner</h1>
          <p className="text-lg text-muted-foreground">
            Create your perfect Jharkhand travel experience with AI-powered recommendations
          </p>
        </div>
        <ItineraryPlanner />
      </div>
    </div>
  )
}
