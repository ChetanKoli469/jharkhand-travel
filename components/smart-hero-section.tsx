import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, Map, Smartphone } from "lucide-react"

export function SmartHeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/5">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: "url('/jharkhand-waterfall-landscape-with-lush-green-fore.jpg')",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Smart Digital Platform for <span className="text-primary">Jharkhand Tourism</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
            Experience AI-powered travel planning, discover authentic tribal culture, and explore eco-tourism
            destinations with our comprehensive digital platform
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Start AI Planning
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="flex items-center gap-2 bg-transparent">
              <Map className="h-5 w-5" />
              Explore Destinations
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border/50">
              <Bot className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">AI-Powered Planning</h3>
              <p className="text-sm text-muted-foreground">
                Personalized itineraries with multilingual chatbot assistance
              </p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border/50">
              <Smartphone className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Real-time Information</h3>
              <p className="text-sm text-muted-foreground">Live transport updates and location-based services</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border/50">
              <Map className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Interactive Maps</h3>
              <p className="text-sm text-muted-foreground">AR/VR previews of cultural sites and attractions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
