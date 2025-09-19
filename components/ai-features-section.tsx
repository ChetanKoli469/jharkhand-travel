import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, MessageSquare, Route, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"

export function AIFeaturesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">AI-Powered Tourism Experience</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of travel with our intelligent systems designed to enhance every aspect of your
            Jharkhand journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Intelligent Trip Planning</h3>
                <p className="text-muted-foreground">
                  Our AI analyzes your preferences, budget, and time constraints to create personalized itineraries
                  featuring the best of Jharkhand's eco and cultural tourism.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <MessageSquare className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Multilingual Chatbot</h3>
                <p className="text-muted-foreground">
                  Get instant assistance in multiple languages including Hindi, English, and local tribal dialects.
                  Available 24/7 for all your travel queries.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Sentiment Analysis</h3>
                <p className="text-muted-foreground">
                  Continuous feedback analysis helps improve services and ensures the best possible experience for all
                  visitors.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Link href="/chat">
                <Button size="lg" className="flex items-center gap-2">
                  Try AI Assistant
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/planner">
                <Button variant="outline" size="lg" className="flex items-center gap-2 bg-transparent">
                  Plan Trip
                  <Route className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Existing code */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <Route className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Smart Routes</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  AI-optimized travel routes considering traffic, weather, and seasonal attractions
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <MessageSquare className="h-8 w-8 text-accent mb-2" />
                <CardTitle className="text-lg">Real-time Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Instant help with bookings, directions, and local recommendations</CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50 sm:col-span-2">
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Predictive Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Forecast tourism trends and optimize resource allocation for better visitor experiences
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
