import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Star, MessageSquare, ThumbsUp } from "lucide-react"

const feedbackData = [
  { rating: 5, count: 1245, percentage: 62 },
  { rating: 4, count: 456, percentage: 23 },
  { rating: 3, count: 189, percentage: 9 },
  { rating: 2, count: 78, percentage: 4 },
  { rating: 1, count: 32, percentage: 2 },
]

const sentimentData = [
  { type: "Positive", count: 1567, percentage: 78, color: "bg-green-500" },
  { type: "Neutral", count: 312, percentage: 16, color: "bg-yellow-500" },
  { type: "Negative", count: 121, percentage: 6, color: "bg-red-500" },
]

export function FeedbackAnalytics() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Feedback & Sentiment Analysis</CardTitle>
        <p className="text-sm text-muted-foreground">User feedback trends and sentiment analysis</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
            <Star className="h-4 w-4" />
            Rating Distribution
          </h4>
          <div className="space-y-2">
            {feedbackData.map((item) => (
              <div key={item.rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-12">
                  <span className="text-sm">{item.rating}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                </div>
                <Progress value={item.percentage} className="flex-1" />
                <span className="text-sm text-muted-foreground w-16 text-right">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Sentiment Analysis
          </h4>
          <div className="space-y-3">
            {sentimentData.map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-sm font-medium">{item.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{item.count}</span>
                  <span className="text-sm font-medium">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Overall Satisfaction</span>
            <div className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4 text-green-600" />
              <span className="font-medium text-foreground">94% Positive</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
