"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, Phone } from "lucide-react"

const nearbyServices = [
  {
    id: 1,
    name: "Hotel Radisson Blu",
    type: "Accommodation",
    distance: "0.5 km",
    rating: 4.5,
    status: "Open",
    amenities: ["WiFi", "Parking", "Restaurant"],
  },
  {
    id: 2,
    name: "Tribal Handicrafts Center",
    type: "Shopping",
    distance: "1.2 km",
    rating: 4.2,
    status: "Open",
    amenities: ["Authentic Crafts", "Cultural Tours"],
  },
  {
    id: 3,
    name: "Ranchi Railway Station",
    type: "Transport",
    distance: "3.5 km",
    rating: 4.0,
    status: "Active",
    amenities: ["Taxi Stand", "Food Court", "Waiting Room"],
  },
  {
    id: 4,
    name: "Jharkhand Tourism Office",
    type: "Information",
    distance: "0.8 km",
    rating: 4.3,
    status: "Open",
    amenities: ["Guides", "Maps", "Bookings"],
  },
]

export function LocationServices() {
  const [selectedService, setSelectedService] = useState<string | null>(null)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Nearby Services
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {nearbyServices.map((service) => (
          <div
            key={service.id}
            className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedService === service.id.toString() ? "border-primary bg-primary/5" : "border-border"
            }`}
            onClick={() => setSelectedService(service.id.toString())}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-semibold text-sm">{service.name}</h4>
                <p className="text-xs text-muted-foreground">{service.type}</p>
              </div>
              <Badge variant={service.status === "Open" ? "default" : "secondary"} className="text-xs">
                {service.status}
              </Badge>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
              <div className="flex items-center gap-1">
                <Navigation className="h-3 w-3" />
                <span>{service.distance}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>★ {service.rating}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 mb-2">
              {service.amenities.map((amenity, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {amenity}
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                <Navigation className="h-3 w-3 mr-1" />
                Directions
              </Button>
              <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                <Phone className="h-3 w-3 mr-1" />
                Call
              </Button>
            </div>
          </div>
        ))}

        <Button className="w-full bg-transparent" variant="outline">
          <MapPin className="h-4 w-4 mr-2" />
          Find More Services
        </Button>
      </CardContent>
    </Card>
  )
}
