"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, ShoppingCart, Heart, Shield, Truck } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Tribal Handwoven Textiles",
    price: 2500,
    originalPrice: 3000,
    rating: 4.8,
    reviews: 124,
    location: "Khunti District",
    vendor: "Sita Devi Cooperative",
    image: "/tribal-handwoven-textiles-jharkhand.jpg",
    category: "Handicrafts",
    verified: true,
    inStock: true,
    description: "Authentic tribal patterns woven by local artisans",
    features: ["Handmade", "Organic Cotton", "Traditional Design"],
  },
  {
    id: 2,
    name: "Eco-Tourism Homestay",
    price: 1800,
    originalPrice: 2200,
    rating: 4.9,
    reviews: 89,
    location: "Netarhat",
    vendor: "Green Valley Homestays",
    image: "/eco-homestay-jharkhand-hills.jpg",
    category: "Accommodation",
    verified: true,
    inStock: true,
    description: "Sustainable accommodation in the hills",
    features: ["Eco-Friendly", "Local Cuisine", "Nature Walks"],
  },
  {
    id: 3,
    name: "Traditional Pottery Workshop",
    price: 800,
    originalPrice: 1000,
    rating: 4.7,
    reviews: 67,
    location: "Ranchi",
    vendor: "Pottery Masters Guild",
    image: "/traditional-pottery-workshop-tribal.jpg",
    category: "Experience",
    verified: true,
    inStock: true,
    description: "Learn traditional pottery techniques",
    features: ["Hands-on", "Certificate", "Take Home Pottery"],
  },
  {
    id: 4,
    name: "Bamboo Handicrafts Set",
    price: 1200,
    originalPrice: 1500,
    rating: 4.6,
    reviews: 156,
    location: "Gumla",
    vendor: "Bamboo Craft Collective",
    image: "/bamboo-handicrafts-jharkhand-tribal.jpg",
    category: "Handicrafts",
    verified: true,
    inStock: true,
    description: "Sustainable bamboo products for daily use",
    features: ["Eco-Friendly", "Durable", "Handcrafted"],
  },
  {
    id: 5,
    name: "Tribal Dance Performance",
    price: 1500,
    originalPrice: 1800,
    rating: 4.9,
    reviews: 43,
    location: "Chaibasa",
    vendor: "Cultural Heritage Group",
    image: "/tribal-dance-performance-jharkhand.jpg",
    category: "Experience",
    verified: true,
    inStock: true,
    description: "Authentic tribal dance and music show",
    features: ["Live Performance", "Cultural Stories", "Photo Opportunity"],
  },
  {
    id: 6,
    name: "Organic Honey & Spices",
    price: 600,
    originalPrice: 750,
    rating: 4.5,
    reviews: 201,
    location: "Hazaribagh",
    vendor: "Forest Produce Cooperative",
    image: "/organic-honey-spices-jharkhand.jpg",
    category: "Food",
    verified: true,
    inStock: true,
    description: "Pure forest honey and traditional spices",
    features: ["Organic", "Forest Sourced", "Chemical Free"],
  },
]

export function MarketplaceGrid() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [cart, setCart] = useState<number[]>([])
  const [displayCount, setDisplayCount] = useState(6)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const addToCart = (productId: number) => {
    setCart((prev) => [...prev, productId])
  }

  const loadMoreProducts = async () => {
    setIsLoadingMore(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setDisplayCount((prev) => Math.min(prev + 6, products.length))
    setIsLoadingMore(false)
  }

  const displayedProducts = products.slice(0, displayCount)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Featured Products</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{products.length} products found</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {displayedProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all duration-200 group">
            <div className="relative aspect-video bg-muted">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              <div className="absolute top-2 left-2 flex gap-2">
                {product.verified && (
                  <Badge className="bg-primary text-primary-foreground flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    Verified
                  </Badge>
                )}
                {product.originalPrice > product.price && (
                  <Badge variant="destructive">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
            </div>

            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{product.location}</span>
                  </div>
                </div>
                <Badge variant="secondary">{product.category}</Badge>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {product.features.slice(0, 3).map((feature, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-primary">₹{product.price.toLocaleString()}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Truck className="h-3 w-3" />
                  <span>Free delivery</span>
                </div>
              </div>

              <div className="text-xs text-muted-foreground mb-3">
                Sold by: <span className="font-medium">{product.vendor}</span>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => addToCart(product.id)} disabled={cart.includes(product.id)}>
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {cart.includes(product.id) ? "Added" : "Add to Cart"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => console.log("View details for product:", product.id)}
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {displayCount < products.length && (
        <div className="mt-8 text-center">
          <Button variant="outline" size="lg" onClick={loadMoreProducts} disabled={isLoadingMore}>
            {isLoadingMore ? "Loading..." : "Load More Products"}
          </Button>
        </div>
      )}
    </div>
  )
}
