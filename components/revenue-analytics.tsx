"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const revenueData = [
  { month: "Jan", marketplace: 45000, bookings: 32000, total: 77000 },
  { month: "Feb", marketplace: 52000, bookings: 38000, total: 90000 },
  { month: "Mar", marketplace: 48000, bookings: 45000, total: 93000 },
  { month: "Apr", marketplace: 61000, bookings: 42000, total: 103000 },
  { month: "May", marketplace: 55000, bookings: 58000, total: 113000 },
  { month: "Jun", marketplace: 67000, bookings: 65000, total: 132000 },
]

export function RevenueAnalytics() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Revenue Analytics</CardTitle>
        <p className="text-sm text-muted-foreground">Monthly revenue breakdown by source</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            <Line type="monotone" dataKey="marketplace" stroke="#22c55e" strokeWidth={2} name="Marketplace" />
            <Line type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={2} name="Bookings" />
            <Line type="monotone" dataKey="total" stroke="#f59e0b" strokeWidth={2} name="Total" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
