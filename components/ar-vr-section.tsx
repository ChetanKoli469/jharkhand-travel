import { Eye, Smartphone, Headphones, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function ARVRSection() {
  const arvrFeatures = [
    {
      icon: Eye,
      title: "Virtual Site Tours",
      description: "Experience Jharkhand's attractions through immersive VR before you visit",
    },
    {
      icon: Smartphone,
      title: "AR Navigation",
      description: "Use your phone's camera to get real-time directions and information overlays",
    },
    {
      icon: Headphones,
      title: "Audio Guides",
      description: "Listen to stories and historical facts in multiple languages during your visit",
    },
    {
      icon: Play,
      title: "Interactive Experiences",
      description: "Engage with cultural performances and tribal traditions through AR",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">AR/VR Immersive Experiences</h2>
          <p className="text-xl text-blue-700 max-w-3xl mx-auto">
            Preview destinations and enhance your journey with cutting-edge augmented and virtual reality
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {arvrFeatures.map((feature, index) => (
            <Card key={index} className="border-blue-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-3">{feature.title}</h3>
                <p className="text-blue-700">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-blue-900">Virtual Preview Gallery</h3>
            <p className="text-blue-700 text-lg">
              Take a virtual tour of Jharkhand's most stunning destinations before planning your trip. Our VR
              experiences showcase the natural beauty and cultural richness of each location.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 shadow-md">
                <h4 className="font-semibold text-blue-900 mb-2">Hundru Falls VR</h4>
                <p className="text-sm text-blue-700">360° waterfall experience</p>
                <Button variant="outline" size="sm" className="mt-2 w-full bg-transparent">
                  <Play className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <h4 className="font-semibold text-blue-900 mb-2">Betla Safari VR</h4>
                <p className="text-sm text-blue-700">Wildlife sanctuary tour</p>
                <Button variant="outline" size="sm" className="mt-2 w-full bg-transparent">
                  <Play className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <h4 className="font-semibold text-blue-900 mb-2">Tribal Village AR</h4>
                <p className="text-sm text-blue-700">Cultural immersion</p>
                <Button variant="outline" size="sm" className="mt-2 w-full bg-transparent">
                  <Play className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <h4 className="font-semibold text-blue-900 mb-2">Netarhat Sunset</h4>
                <p className="text-sm text-blue-700">Hill station beauty</p>
                <Button variant="outline" size="sm" className="mt-2 w-full bg-transparent">
                  <Play className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8">
            <div className="aspect-video bg-blue-200 rounded-xl flex items-center justify-center mb-6">
              <div className="text-center">
                <Eye className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <p className="text-blue-800 font-semibold">VR Experience Preview</p>
                <p className="text-blue-600 text-sm">Click to start virtual tour</p>
              </div>
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Launch VR Experience</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
