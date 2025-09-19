"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bus, Train, Car, Clock, MapPin, AlertCircle } from "lucide-react"

const transportData = [
  {
    id: 1,
    type: "bus",
    route: "Ranchi - Hundru Falls",
    departure: "09:30 AM",
    arrival: "10:45 AM",
    status: "On Time",
    delay: 0,
    nextStop: "Kanke Road",
  },
  {
    id: 2,
    type: "train",
    route: "Ranchi - Jamshedpur",
    departure: "11:15 AM",
    arrival: "02:30 PM",
    status: "Delayed",
    delay: 15,
    nextStop: "Muri Junction",
  },
  {
    id: 3,
    type: "bus",
    route: "Ranchi - Betla National Park",
    departure: "06:00 AM",
    arrival: "09:30 AM",
    status: "Departed",
    delay: 0,
    nextStop: "Latehar",
  },
]

export function TransportTracker() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedTransport, setSelectedTransport] = useState<string | null>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000) // Update every minute

    return () => clearInterval(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On Time":
        return "default"
      case "Delayed":
        return "destructive"
      case "Departed":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getTransportIcon = (type: string) => {
    switch (type) {
      case "bus":
        return <Bus className="h-4 w-4" />
      case "train":
        return <Train className="h-4 w-4" />
      case "car":
        return <Car className="h-4 w-4" />
      default:
        return <Bus className="h-4 w-4" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Real-time Transport
        </CardTitle>
        <p className="text-sm text-muted-foreground">Current time: {currentTime.toLocaleTimeString()}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {transportData.map((transport) => (
          <div
            key={transport.id}
            className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedTransport === transport.id.toString() ? "border-primary bg-primary/5" : "border-border"
            }`}
            onClick={() => setSelectedTransport(transport.id.toString())}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                {getTransportIcon(transport.type)}
                <div>
                  <h4 className="font-semibold text-sm">{transport.route}</h4>
                  <p className="text-xs text-muted-foreground">
                    {transport.departure} → {transport.arrival}
                  </p>
                </div>
              </div>
              <Badge variant={getStatusColor(transport.status)} className="text-xs">
                {transport.status}
                {transport.delay > 0 && ` +${transport.delay}m`}
              </Badge>
            </div>

            {transport.delay > 0 && (
              <div className="flex items-center gap-1 text-xs text-orange-600 mb-2">
                <AlertCircle className="h-3 w-3" />
                <span>Delayed by {transport.delay} minutes</span>
              </div>
            )}

            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
              <MapPin className="h-3 w-3" />
              <span>Next: {transport.nextStop}</span>
            </div>

            {selectedTransport === transport.id.toString() && (
              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                    Track Live
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                    Book Ticket
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="pt-4 border-t border-border">
          <h4 className="font-semibold text-sm mb-2">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button size="sm" variant="outline" className="text-xs bg-transparent">
              <Bus className="h-3 w-3 mr-1" />
              Bus Routes
            </Button>
            <Button size="sm" variant="outline" className="text-xs bg-transparent">
              <Train className="h-3 w-3 mr-1" />
              Train Status
            </Button>
            <Button size="sm" variant="outline" className="text-xs bg-transparent">
              <Car className="h-3 w-3 mr-1" />
              Taxi Booking
            </Button>
            <Button size="sm" variant="outline" className="text-xs bg-transparent">
              <MapPin className="h-3 w-3 mr-1" />
              Route Planner
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
