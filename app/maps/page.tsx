import { RealMap } from "@/components/real-map"
import { LocationServices } from "@/components/location-services"
import { TransportTracker } from "@/components/transport-tracker"

export default function MapsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Interactive Maps & Location Services</h1>
          <p className="text-lg text-muted-foreground">
            Explore Jharkhand with real-time navigation and location-based services
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <RealMap />
          </div>
          <div className="space-y-6">
            <LocationServices />
            <TransportTracker />
          </div>
        </div>
      </div>
    </div>
  )
}
