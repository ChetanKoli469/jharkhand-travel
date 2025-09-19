import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Music } from "lucide-react"

const culturalHighlights = [
  {
    title: "Sarhul Festival",
    description: "The most important festival of tribal communities celebrating the worship of nature and trees.",
    icon: Calendar,
    image: "/sarhul-festival-tribal-celebration-with-traditiona.jpg",
    season: "Spring (March-April)",
  },
  {
    title: "Tribal Art & Crafts",
    description: "Exquisite handwoven textiles, bamboo crafts, and traditional paintings by local artisans.",
    icon: Users,
    image: "/jharkhand-tribal-art-and-handicrafts-with-traditio.jpg",
    season: "Year Round",
  },
  {
    title: "Folk Music & Dance",
    description: "Experience the rhythmic beats of Jhumair, Paika, and other traditional dance forms.",
    icon: Music,
    image: "/jharkhand-folk-dance-performance-with-traditional-.jpg",
    season: "Festival Seasons",
  },
]

export function CulturalSection() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{"Rich Cultural Heritage"}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {"Immerse yourself in the vibrant traditions and customs of Jharkhand's indigenous communities"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {culturalHighlights.map((item, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border">
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground rounded-full p-2">
                  <item.icon className="h-5 w-5" />
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{item.title}</h3>
                  <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">{item.season}</span>
                </div>

                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
            {"Explore Cultural Tours"}
          </Button>
        </div>
      </div>
    </section>
  )
}
