import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, Compass, TreePine, Mountain } from "lucide-react"

const experiences = [
  {
    title: "Wildlife Photography",
    description: "Capture stunning shots of tigers, elephants, and exotic birds in their natural habitat.",
    icon: Camera,
    duration: "3-5 Days",
    difficulty: "Moderate",
    image: "/wildlife-photography-in-jharkhand-forest-with-came.jpg",
  },
  {
    title: "Waterfall Trekking",
    description: "Trek through dense forests to discover hidden waterfalls and natural pools.",
    icon: Mountain,
    duration: "1-2 Days",
    difficulty: "Easy to Moderate",
    image: "/trekking-to-waterfalls-in-jharkhand-with-hiking-tr.jpg",
  },
  {
    title: "Tribal Village Tours",
    description: "Experience authentic tribal lifestyle, customs, and traditional cooking.",
    icon: Compass,
    duration: "2-3 Days",
    difficulty: "Easy",
    image: "/tribal-village-tour-in-jharkhand-with-traditional-.jpg",
  },
  {
    title: "Forest Camping",
    description: "Sleep under the stars in pristine forests with guided nature walks.",
    icon: TreePine,
    duration: "2-4 Days",
    difficulty: "Moderate",
    image: "/forest-camping-in-jharkhand-with-tents-and-campfir.jpg",
  },
]

export function ExperiencesSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{"Adventure Experiences"}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {"Choose from our curated experiences designed to showcase the best of Jharkhand's wilderness"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((experience, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-border"
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3">
                  <img
                    src={experience.image || "/placeholder.svg"}
                    alt={experience.title}
                    className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <CardContent className="md:w-2/3 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-primary/10 text-primary rounded-full p-2">
                        <experience.icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {experience.title}
                      </h3>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">{experience.description}</p>

                    <div className="flex gap-4 mb-4">
                      <div className="text-sm">
                        <span className="font-medium">{"Duration: "}</span>
                        <span className="text-muted-foreground">{experience.duration}</span>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">{"Level: "}</span>
                        <span className="text-muted-foreground">{experience.difficulty}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-fit hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    {"Learn More"}
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
            {"Plan Your Adventure"}
          </Button>
        </div>
      </div>
    </section>
  )
}
