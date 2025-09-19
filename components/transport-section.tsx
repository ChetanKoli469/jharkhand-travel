import { MapPin, Clock, Bus, Car, Train, Plane } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function TransportSection() {
  const transportOptions = [
    {
      icon: Bus,
      title: "Local Buses",
      description: "Real-time bus schedules and routes to all major attractions",
      status: "Live tracking available",
    },
    {
      icon: Car,
      title: "Taxi & Cabs",
      description: "Verified local drivers and ride-sharing options",
      status: "Book instantly",
    },
    {
      icon: Train,
      title: "Railway Network",
      description: "Train connections to Jharkhand from major cities",
      status: "Check availability",
    },
    {
      icon: Plane,
      title: "Air Travel",
      description: "Flight information to Ranchi and nearby airports",
      status: "Compare prices",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-orange-900 mb-4">Real-Time Transport & Navigation</h2>
          <p className="text-xl text-orange-700 max-w-3xl mx-auto">
            Get live updates on transportation options and navigate seamlessly across Jharkhand
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {transportOptions.map((option, index) => (
            <Card key={index} className="border-orange-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <option.icon className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-orange-900 mb-3">{option.title}</h3>
                <p className="text-orange-700 mb-4">{option.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-orange-600 font-medium">{option.status}</span>
                  <Button variant="outline" size="sm" className="border-orange-300 text-orange-700 bg-transparent">
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-orange-900 mb-6">Live Transport Dashboard</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Bus className="w-6 h-6 text-orange-600" />
                    <div>
                      <p className="font-semibold text-orange-900">Ranchi to Netarhat</p>
                      <p className="text-sm text-orange-700">Route 45A</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-orange-900">12 min</p>
                    <p className="text-sm text-orange-700">Next departure</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Car className="w-6 h-6 text-orange-600" />
                    <div>
                      <p className="font-semibold text-orange-900">Taxi to Hundru Falls</p>
                      <p className="text-sm text-orange-700">Verified driver</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-orange-900">₹450</p>
                    <p className="text-sm text-orange-700">Estimated fare</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Train className="w-6 h-6 text-orange-600" />
                    <div>
                      <p className="font-semibold text-orange-900">Delhi to Ranchi</p>
                      <p className="text-sm text-orange-700">Rajdhani Express</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-orange-900">On time</p>
                    <p className="text-sm text-orange-700">Arr: 6:30 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-orange-50 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <MapPin className="w-6 h-6 text-orange-600" />
                  <h4 className="font-semibold text-orange-900">Your Location</h4>
                </div>
                <p className="text-orange-700 mb-4">Ranchi Railway Station</p>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  <Clock className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </div>

              <div className="bg-orange-50 rounded-xl p-6">
                <h4 className="font-semibold text-orange-900 mb-4">Quick Actions</h4>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start border-orange-300 bg-transparent">
                    Book Local Transport
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-orange-300 bg-transparent">
                    Check Traffic Updates
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-orange-300 bg-transparent">
                    Emergency Contacts
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
