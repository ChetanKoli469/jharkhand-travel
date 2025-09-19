import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star } from "lucide-react"

const destinations = [
  {
    name: "Hundru Falls",
    visits: 4567,
    rating: 4.8,
    growth: "+15%",
    category: "Waterfall",
  },
  {
    name: "Betla National Park",
    visits: 3421,
    rating: 4.6,
    growth: "+22%",
    category: "Wildlife",
  },
  {
    name: "Netarhat",
    visits: 2890,
    rating: 4.7,
    growth: "+8%",
    category: "Hill Station",
  },
  {
    name: "Dassam Falls",
    visits: 2456,
    rating: 4.5,
    growth: "+12%",
    category: "Waterfall",
  },
  {
    name: "Palamau Fort",
    visits: 1876,
    rating: 4.3,
    growth: "+18%",
    category: "Heritage",
  },
]

export function PopularDestinations() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Popular Destinations</CardTitle>
        <p className="text-sm text-muted-foreground">Top visited places and their performance metrics</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {destinations.map((destination, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{destination.name}</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {destination.rating}
                    <span>•</span>
                    <Badge variant="secondary" className="text-xs">
                      {destination.category}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-foreground">{destination.visits.toLocaleString()}</div>
                <div className="text-sm text-green-600">{destination.growth}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
