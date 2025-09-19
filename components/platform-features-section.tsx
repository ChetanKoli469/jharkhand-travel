import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, BarChart3, Globe, Smartphone, ShoppingBag } from "lucide-react"

export function PlatformFeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Secure transactions and verified guide certification system",
      color: "text-primary",
    },
    {
      icon: Users,
      title: "Community Integration",
      description: "Connect local artisans and tribal communities with tourists",
      color: "text-accent",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Real-time tourism trends and impact monitoring for officials",
      color: "text-primary",
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "AI chatbot assistance in multiple languages including local dialects",
      color: "text-accent",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Responsive platform optimized for smartphones and tablets",
      color: "text-primary",
    },
    {
      icon: ShoppingBag,
      title: "Local Marketplace",
      description: "Integrated platform for tribal handicrafts and eco-tourism services",
      color: "text-accent",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Platform Features</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive digital platform leverages cutting-edge technology to transform tourism in Jharkhand while
            empowering local communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <feature.icon className={`h-10 w-10 ${feature.color} mb-2`} />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
