import { AnalyticsOverview } from "@/components/analytics-overview"
import { VisitorMetrics } from "@/components/visitor-metrics"
import { PopularDestinations } from "@/components/popular-destinations"
import { RevenueAnalytics } from "@/components/revenue-analytics"
import { FeedbackAnalytics } from "@/components/feedback-analytics"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Tourism Analytics Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Real-time insights and data-driven tourism management for Jharkhand
          </p>
        </div>

        <div className="space-y-8">
          <AnalyticsOverview />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <VisitorMetrics />
            <PopularDestinations />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <RevenueAnalytics />
            <FeedbackAnalytics />
          </div>
        </div>
      </div>
    </div>
  )
}
