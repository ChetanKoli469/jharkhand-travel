"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", visitors: 1200, domestic: 800, international: 400 },
  { month: "Feb", visitors: 1800, domestic: 1200, international: 600 },
  { month: "Mar", visitors: 2400, domestic: 1600, international: 800 },
  { month: "Apr", visitors: 2200, domestic: 1500, international: 700 },
  { month: "May", visitors: 2800, domestic: 1900, international: 900 },
  { month: "Jun", visitors: 3200, domestic: 2100, international: 1100 },
]

export function VisitorMetrics() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Visitor Analytics</CardTitle>
        <p className="text-sm text-muted-foreground">Monthly visitor trends and demographics</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="domestic" fill="#22c55e" name="Domestic" />
            <Bar dataKey="international" fill="#3b82f6" name="International" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
