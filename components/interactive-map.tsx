"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MapPin, Search, Navigation, Star, Loader2 } from "lucide-react"
import dynamic from "next/dynamic"

const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false })
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), { ssr: false })
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false })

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

export function InteractiveMap() {
  const [selectedAttraction, setSelectedAttraction] = useState(attractions[0])
  const [searchQuery, setSearchQuery] = useState("")
  const [mapView, setMapView] = useState<"satellite" | "terrain" | "roadmap">("terrain")
  const [isMapLoaded, setIsMapLoaded] = useState(false)

  useEffect(() => {
    const loadLeafletCSS = async () => {
      if (typeof window !== "undefined") {
        const leafletCSS = document.createElement("link")
        leafletCSS.rel = "stylesheet"
        leafletCSS.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        leafletCSS.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        leafletCSS.crossOrigin = ""
        document.head.appendChild(leafletCSS)

        // Wait for CSS to load
        leafletCSS.onload = () => setIsMapLoaded(true)
      }
    }
    loadLeafletCSS()
  }, [])

  const filteredAttractions = attractions.filter(
    (attraction) =>
      attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      attraction.type.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getTileLayerUrl = () => {
    switch (mapView) {
      case "satellite":
        return "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
      case "terrain":
        return "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
      default:
        return "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    }
  }

  const getAttribution = () => {
    switch (mapView) {
      case "satellite":
        return '&copy; <a href="https://www.esri.com/">Esri</a>'
      case "terrain":
        return '&copy; <a href="https://opentopomap.org/">OpenTopoMap</a>'
      default:
        return '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }
  }

  return (
    <Card className="h-[600px]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Interactive Tourism Map
        </CardTitle>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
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
          {!isMapLoaded ? (
            <div className="flex items-center justify-center h-full bg-muted">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading map...</span>
              </div>
            </div>
          ) : (
            <MapContainer
              center={[23.3441, 85.3096]} // Ranchi coordinates
              zoom={8}
              style={{ height: "100%", width: "100%" }}
              className="z-0"
            >
              <TileLayer url={getTileLayerUrl()} attribution={getAttribution()} />

              {filteredAttractions.map((attraction) => (
                <Marker
                  key={attraction.id}
                  position={[attraction.coordinates.lat, attraction.coordinates.lng]}
                  eventHandlers={{
                    click: () => setSelectedAttraction(attraction),
                  }}
                >
                  <Popup>
                    <div className="p-2 min-w-[200px]">
                      <h4 className="font-semibold text-sm mb-1">{attraction.name}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{attraction.description}</p>
                      <div className="flex items-center gap-2 text-xs mb-1">
                        <Badge variant="secondary">{attraction.type}</Badge>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{attraction.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Navigation className="h-3 w-3" />
                        <span>{attraction.distance}</span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
