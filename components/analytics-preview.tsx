import { BarChart3, TrendingUp, Users, MapPin, Calendar, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function AnalyticsPreview() {
  const analyticsData = [
    {
      icon: Users,
      title: "Monthly Visitors",
      value: "45,231",
      change: "+12.5%",
      trend: "up",
    },
    {
      icon: MapPin,
      title: "Popular Destinations",
      value: "Hundru Falls",
      change: "Most visited",
      trend: "neutral",
    },
    {
      icon: Calendar,
      title: "Peak Season",
      value: "Oct - Mar",
      change: "85% bookings",
      trend: "up",
    },
    {
      icon: Star,
      title: "Avg. Rating",
      value: "4.7/5",
      change: "+0.3 this month",
      trend: "up",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-purple-900 mb-4">Tourism Analytics Dashboard</h2>
          <p className="text-xl text-purple-700 max-w-3xl mx-auto">
            Real-time insights and data-driven decisions for tourism officials and stakeholders
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {analyticsData.map((metric, index) => (
            <Card key={index} className="border-purple-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <metric.icon className="w-8 h-8 text-purple-600" />
                  <div
                    className={`text-sm font-medium ${metric.trend === "up" ? "text-green-600" : "text-purple-600"}`}
                  >
                    {metric.change}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-900 mb-1">{metric.value}</div>
                <div className="text-sm text-purple-700">{metric.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-purple-900">
                <BarChart3 className="w-6 h-6" />
                <span>Visitor Trends</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-purple-700">Domestic Tourists</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-purple-100 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                    <span className="text-purple-900 font-semibold">75%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-700">International Tourists</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-purple-100 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                    <span className="text-purple-900 font-semibold">25%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-700">Eco-Tourism</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-purple-100 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                    <span className="text-purple-900 font-semibold">60%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-700">Cultural Tourism</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-purple-100 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "40%" }}></div>
                    </div>
                    <span className="text-purple-900 font-semibold">40%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-purple-900">
                <TrendingUp className="w-6 h-6" />
                <span>Impact Metrics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-900 mb-2">₹12.5 Cr</div>
                  <div className="text-purple-700">Tourism Revenue (Monthly)</div>
                  <div className="text-sm text-green-600 font-medium">+18% from last month</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-900">2,450</div>
                    <div className="text-sm text-purple-700">Local Jobs Created</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-900">850</div>
                    <div className="text-sm text-purple-700">Artisan Partners</div>
                  </div>
                </div>

                <div className="text-center">
                  <Button className="bg-purple-600 hover:bg-purple-700">View Full Dashboard</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-purple-900 mb-4">AI-Powered Insights & Recommendations</h3>
            <p className="text-purple-700 max-w-2xl mx-auto">
              Our platform uses advanced analytics to provide actionable insights for tourism development and policy
              making
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-purple-900 mb-2">Predictive Analytics</h4>
              <p className="text-purple-700 text-sm">Forecast tourist arrivals and seasonal trends</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-purple-900 mb-2">Sentiment Analysis</h4>
              <p className="text-purple-700 text-sm">Monitor visitor feedback and satisfaction levels</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-purple-900 mb-2">Growth Opportunities</h4>
              <p className="text-purple-700 text-sm">Identify emerging destinations and market gaps</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
