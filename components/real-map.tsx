"use client"

import { useEffect, useRef, useState } from "react"

interface MapMarker {
  id: string
  name: string
  lat: number
  lng: number
  type: "attraction" | "hotel" | "restaurant"
}

const jharkhardAttractions: MapMarker[] = [
  { id: "1", name: "Hundru Falls", lat: 23.4241, lng: 85.5816, type: "attraction" },
  { id: "2", name: "Ranchi Hill", lat: 23.3441, lng: 85.3096, type: "attraction" },
  { id: "3", name: "Jagannath Temple", lat: 23.3569, lng: 85.335, type: "attraction" },
  { id: "4", name: "Dassam Falls", lat: 23.5833, lng: 85.5167, type: "attraction" },
  { id: "5", name: "Betla National Park", lat: 23.8833, lng: 84.1833, type: "attraction" },
  { id: "6", name: "Netarhat", lat: 23.4667, lng: 84.2667, type: "attraction" },
]

export function RealMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null)
  const [mapType, setMapType] = useState<"roadmap" | "satellite" | "terrain">("roadmap")

  useEffect(() => {
    if (!mapRef.current) return

    // Create the map container with OpenStreetMap tiles
    const mapContainer = mapRef.current
    mapContainer.innerHTML = `
      <div id="map-canvas" style="width: 100%; height: 100%; position: relative; background: #e5e7eb;">
        <iframe 
          src="https://www.openstreetmap.org/export/embed.html?bbox=83.3%2C22.0%2C87.5%2C25.5&layer=mapnik&marker=23.6693%2C85.3102"
          width="100%" 
          height="100%" 
          style="border: none; border-radius: 8px;"
          title="Jharkhand Map"
        ></iframe>
        <div id="map-overlay" style="position: absolute; top: 10px; left: 10px; z-index: 1000;">
          <div style="background: white; padding: 8px; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <h3 style="margin: 0; font-size: 14px; font-weight: bold;">Jharkhand Tourism Map</h3>
            <p style="margin: 4px 0 0 0; font-size: 12px; color: #666;">Interactive map powered by OpenStreetMap</p>
          </div>
        </div>
      </div>
    `
  }, [])

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Jharkhand Tourism Map</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setMapType("roadmap")}
              className={`px-3 py-1 text-sm rounded ${
                mapType === "roadmap" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Roadmap
            </button>
            <button
              onClick={() => setMapType("satellite")}
              className={`px-3 py-1 text-sm rounded ${
                mapType === "satellite" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Satellite
            </button>
            <button
              onClick={() => setMapType("terrain")}
              className={`px-3 py-1 text-sm rounded ${
                mapType === "terrain" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Terrain
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <div ref={mapRef} className="w-full h-96" />

        {/* Attraction markers overlay */}
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
          <h3 className="font-semibold text-gray-900 mb-3">Popular Attractions</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {jharkhardAttractions.map((attraction) => (
              <div
                key={attraction.id}
                className={`p-2 rounded cursor-pointer transition-colors ${
                  selectedMarker?.id === attraction.id ? "bg-blue-100 border border-blue-300" : "hover:bg-gray-100"
                }`}
                onClick={() => setSelectedMarker(attraction)}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{attraction.name}</p>
                    <p className="text-xs text-gray-500">
                      {attraction.lat.toFixed(4)}, {attraction.lng.toFixed(4)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected marker info */}
        {selectedMarker && (
          <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-sm">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900">{selectedMarker.name}</h4>
              <button onClick={() => setSelectedMarker(null)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Coordinates: {selectedMarker.lat.toFixed(4)}, {selectedMarker.lng.toFixed(4)}
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                Get Directions
              </button>
              <button className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300">
                More Info
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
