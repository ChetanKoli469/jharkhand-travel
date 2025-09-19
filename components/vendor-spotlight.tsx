"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Users, Award, ArrowRight } from "lucide-react"

const featuredVendors = [
  {
    id: 1,
    name: "Sita Devi Cooperative",
    location: "Khunti District",
    speciality: "Traditional Textiles",
    rating: 4.9,
    products: 23,
    members: 45,
    established: "2018",
    image: "/tribal-women-weaving-textiles.jpg",
    description: "Women's cooperative specializing in authentic tribal textiles and handwoven fabrics",
    achievements: ["Fair Trade Certified", "UNESCO Recognition", "Export Quality"],
  },
  {
    id: 2,
    name: "Bamboo Craft Collective",
    location: "Gumla",
    speciality: "Bamboo Products",
    rating: 4.7,
    products: 34,
    members: 28,
    established: "2020",
    image: "/bamboo-artisan-working.jpg",
    description: "Sustainable bamboo crafts promoting eco-friendly living and traditional skills",
    achievements: ["Eco-Certified", "Government Award", "Zero Waste"],
  },
]

export function VendorSpotlight() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Featured Vendors</h2>
        <Button variant="outline" className="flex items-center gap-2 bg-transparent">
          View All Vendors
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredVendors.map((vendor) => (
          <Card key={vendor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-muted relative">
              <img src={vendor.image || "/placeholder.svg"} alt={vendor.name} className="w-full h-full object-cover" />
              <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Featured</Badge>
            </div>

            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{vendor.name}</CardTitle>
                  <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{vendor.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{vendor.rating}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Est. {vendor.established}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{vendor.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="font-semibold text-lg">{vendor.products}</div>
                  <div className="text-xs text-muted-foreground">Products</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg flex items-center justify-center gap-1">
                    <Users className="h-4 w-4" />
                    {vendor.members}
                  </div>
                  <div className="text-xs text-muted-foreground">Members</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg flex items-center justify-center gap-1">
                    <Award className="h-4 w-4" />3
                  </div>
                  <div className="text-xs text-muted-foreground">Awards</div>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Speciality: {vendor.speciality}</p>
                <div className="flex flex-wrap gap-1">
                  {vendor.achievements.map((achievement, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {achievement}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">View Products</Button>
                <Button variant="outline">Contact Vendor</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
