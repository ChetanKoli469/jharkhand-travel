"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const attractions = [
  {
    id: 1,
    name: "Hundru Falls",
    type: "Waterfall",
    location: "Ranchi",
    coordinates: { lat: 23.4241, lng: 85.6158 },
    rating: 4.5,
    distance: "45 km from Ranchi",
    description: "Spectacular 98m high waterfall surrounded by lush greenery",
  },
  {
    id: 2,
    name: "Betla National Park",
    type: "Wildlife",
    location: "Latehar",
    coordinates: { lat: 23.8833, lng: 84.1833 },
    rating: 4.3,
    distance: "150 km from Ranchi",
    description: "Home to tigers, elephants and diverse wildlife",
  },
  {
    id: 3,
    name: "Dassam Falls",
    type: "Waterfall",
    location: "Ranchi",
    coordinates: { lat: 23.4667, lng: 85.5333 },
    rating: 4.2,
    distance: "40 km from Ranchi",
    description: "Beautiful cascade falling from 144 feet height",
  },
  {
    id: 4,
    name: "Tribal Museum",
    type: "Cultural",
    location: "Ranchi",
    coordinates: { lat: 23.3441, lng: 85.3096 },
    rating: 4.0,
    distance: "5 km from city center",
    description: "Rich collection of tribal art and cultural artifacts",
  },
  {
    id: 5,
    name: "Netarhat Hill Station",
    type: "Hill Station",
    location: "Latehar",
    coordinates: { lat: 23.4667, lng: 84.2667 },
    rating: 4.4,
    distance: "156 km from Ranchi",
    description: "Queen of Chotanagpur with stunning sunrise views",
  },
]

export function SimpleMap() {
  const [selectedAttraction, setSelectedAttraction] = useState(attractions[0])
  const [searchQuery, setSearchQuery] = useState("")
  const [mapView, setMapView] = useState<"satellite" | "terrain" | "roadmap">("terrain")

  const filteredAttractions = attractions.filter(
    (attraction) =>
      attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      attraction.type.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Card className="h-[600px]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-primary">📍</span>
          Interactive Tourism Map
        </CardTitle>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">🔍</span>
            <Input
              placeholder="Search attractions, places..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-1">
            <Button
              variant={mapView === "roadmap" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapView("roadmap")}
            >
              Roadmap
            </Button>
            <Button
              variant={mapView === "terrain" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapView("terrain")}
            >
              Terrain
            </Button>
            <Button
              variant={mapView === "satellite" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapView("satellite")}
            >
              Satellite
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative h-[450px] rounded-b-lg overflow-hidden">
          {/* Simple CSS-based map */}
          <div
            className={`w-full h-full relative transition-all duration-300 ${
              mapView === "satellite"
                ? "bg-gradient-to-br from-green-800 via-green-600 to-blue-600"
                : mapView === "terrain"
                  ? "bg-gradient-to-br from-green-200 via-green-300 to-blue-200"
                  : "bg-gradient-to-br from-gray-100 via-white to-gray-200"
            }`}
          >
            {/* Terrain features */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-10 left-10 w-20 h-20 bg-green-600 rounded-full opacity-60"></div>
              <div className="absolute top-20 right-20 w-16 h-16 bg-blue-500 rounded-full opacity-60"></div>
              <div className="absolute bottom-20 left-20 w-24 h-24 bg-green-700 rounded-full opacity-60"></div>
              <div className="absolute bottom-10 right-10 w-18 h-18 bg-blue-600 rounded-full opacity-60"></div>
            </div>

            {/* Attraction markers */}
            {filteredAttractions.map((attraction, index) => (
              <div
                key={attraction.id}
                className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 hover:scale-110 ${
                  selectedAttraction.id === attraction.id ? "z-20" : "z-10"
                }`}
                style={{
                  left: `${20 + index * 15}%`,
                  top: `${30 + index * 10}%`,
                }}
                onClick={() => setSelectedAttraction(attraction)}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg text-sm font-bold ${
                    attraction.type === "Waterfall"
                      ? "bg-blue-500"
                      : attraction.type === "Wildlife"
                        ? "bg-green-500"
                        : attraction.type === "Cultural"
                          ? "bg-purple-500"
                          : "bg-orange-500"
                  }`}
                >
                  📍
                </div>
                {selectedAttraction.id === attraction.id && (
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-3 min-w-[200px] border">
                    <h4 className="font-semibold text-sm">{attraction.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{attraction.description}</p>
                    <div className="flex items-center gap-2 text-xs">
                      <Badge variant="secondary">{attraction.type}</Badge>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">⭐</span>
                        <span>{attraction.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <span>🧭</span>
                      <span>{attraction.distance}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Map controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
              <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                🧭
              </Button>
              <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                📷
              </Button>
            </div>

            {/* Current location indicator */}
            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Your Location: Ranchi</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
