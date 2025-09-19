import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star } from "lucide-react"

const attractions = [
  {
    name: "Hundru Falls",
    location: "Ranchi",
    rating: 4.8,
    image: "/hundru-falls-waterfall-in-jharkhand-with-rocky-ter.jpg",
    description: "A spectacular 98-meter waterfall cascading down rocky cliffs, perfect for nature photography.",
    tags: ["Waterfall", "Photography", "Trekking"],
  },
  {
    name: "Betla National Park",
    location: "Latehar",
    rating: 4.6,
    image: "/betla-national-park-wildlife-sanctuary-with-tigers.jpg",
    description: "Home to tigers, elephants, and diverse wildlife in pristine forest landscapes.",
    tags: ["Wildlife", "Safari", "Nature"],
  },
  {
    name: "Netarhat",
    location: "Latehar",
    rating: 4.7,
    image: "/netarhat-hill-station-sunrise-view-with-rolling-hi.jpg",
    description: 'The "Queen of Chotanagpur" offers breathtaking sunrise views and cool climate.',
    tags: ["Hill Station", "Sunrise", "Scenic"],
  },
  {
    name: "Dassam Falls",
    location: "Ranchi",
    rating: 4.5,
    image: "/dassam-falls-waterfall-with-multiple-tiers-and-lus.jpg",
    description: "Multi-tiered waterfall creating natural pools, ideal for picnics and relaxation.",
    tags: ["Waterfall", "Picnic", "Swimming"],
  },
  {
    name: "Jagannath Temple",
    location: "Ranchi",
    rating: 4.4,
    image: "/jagannath-temple-ranchi-with-traditional-architect.jpg",
    description: "Ancient temple showcasing beautiful architecture and spiritual significance.",
    tags: ["Temple", "Architecture", "Spiritual"],
  },
  {
    name: "Palamau Tiger Reserve",
    location: "Latehar",
    rating: 4.6,
    image: "/palamau-tiger-reserve-forest-landscape-with-wildli.jpg",
    description: "One of India's oldest tiger reserves with rich biodiversity and scenic beauty.",
    tags: ["Tiger Reserve", "Wildlife", "Conservation"],
  },
]

export function AttractionsSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{"Top Attractions"}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {
              "Discover the most breathtaking destinations that showcase Jharkhand's natural beauty and cultural heritage"
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractions.map((attraction, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-border"
            >
              <div className="relative overflow-hidden">
                <img
                  src={attraction.image || "/placeholder.svg"}
                  alt={attraction.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{attraction.rating}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{attraction.location}</span>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{attraction.name}</h3>

                <p className="text-muted-foreground mb-4 leading-relaxed">{attraction.description}</p>

                <div className="flex flex-wrap gap-2">
                  {attraction.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
