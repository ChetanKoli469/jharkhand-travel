import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, MapPin, DollarSign } from "lucide-react"

export function AnalyticsOverview() {
  const metrics = [
    {
      title: "Total Visitors",
      value: "24,567",
      change: "+12.5%",
      icon: Users,
      trend: "up",
    },
    {
      title: "Popular Destinations",
      value: "15",
      change: "+3",
      icon: MapPin,
      trend: "up",
    },
    {
      title: "Revenue Generated",
      value: "₹2.4L",
      change: "+18.2%",
      icon: DollarSign,
      trend: "up",
    },
    {
      title: "Platform Growth",
      value: "89%",
      change: "+5.3%",
      icon: TrendingUp,
      trend: "up",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <Card key={index} className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            <metric.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metric.value}</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {metric.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
