import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Star, MapPin, ArrowRight } from "lucide-react"

export function MarketplacePreview() {
  const products = [
    {
      name: "Tribal Handwoven Textiles",
      price: "₹2,500",
      rating: 4.8,
      location: "Khunti District",
      image: "/tribal-handwoven-textiles-jharkhand.jpg",
      category: "Handicrafts",
      verified: true,
    },
    {
      name: "Eco-Tourism Homestay",
      price: "₹1,800/night",
      rating: 4.9,
      location: "Netarhat",
      image: "/eco-homestay-jharkhand-hills.jpg",
      category: "Accommodation",
      verified: true,
    },
    {
      name: "Traditional Pottery Workshop",
      price: "₹800",
      rating: 4.7,
      location: "Ranchi",
      image: "/traditional-pottery-workshop-tribal.jpg",
      category: "Experience",
      verified: true,
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Local Marketplace</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Support local artisans and communities while discovering authentic tribal handicrafts and eco-tourism
            experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted relative">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.verified && (
                  <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Verified</Badge>
                )}
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="h-4 w-4" />
                      {product.location}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">{product.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-medium">{product.rating}</span>
                  </div>
                  <span className="text-lg font-bold text-primary">{product.price}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="flex items-center gap-2 mx-auto">
            <ShoppingBag className="h-5 w-5" />
            Explore Full Marketplace
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
