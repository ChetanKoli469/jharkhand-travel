"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Calendar, MapPin } from "lucide-react"

const interests = [
  "Waterfalls & Nature",
  "Wildlife & National Parks",
  "Tribal Culture & Heritage",
  "Adventure Sports",
  "Local Handicrafts",
  "Religious Sites",
  "City Experiences",
  "Photography",
]

export function ItineraryPlanner() {
  const [formData, setFormData] = useState({
    duration: "",
    budget: "",
    preferences: "",
    selectedInterests: [] as string[],
  })
  const [itinerary, setItinerary] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      selectedInterests: checked
        ? [...prev.selectedInterests, interest]
        : prev.selectedInterests.filter((i) => i !== interest),
    }))
  }

  const generateItinerary = async () => {
    if (!formData.duration || !formData.budget || formData.selectedInterests.length === 0) {
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          duration: formData.duration,
          budget: formData.budget,
          preferences: formData.preferences,
          interests: formData.selectedInterests,
        }),
      })

      const data = await response.json()
      setItinerary(data.itinerary || "Failed to generate itinerary")
    } catch (error) {
      console.error("Itinerary error:", error)
      setItinerary("Sorry, there was an error generating your itinerary. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Plan Your Jharkhand Trip
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="duration">Trip Duration</Label>
              <Select
                value={formData.duration}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, duration: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select days" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Days</SelectItem>
                  <SelectItem value="3">3 Days</SelectItem>
                  <SelectItem value="5">5 Days</SelectItem>
                  <SelectItem value="7">1 Week</SelectItem>
                  <SelectItem value="10">10 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="budget">Budget Range</Label>
              <Select
                value={formData.budget}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, budget: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Budget (₹5,000-15,000)</SelectItem>
                  <SelectItem value="mid-range">Mid-range (₹15,000-30,000)</SelectItem>
                  <SelectItem value="luxury">Luxury (₹30,000+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Your Interests</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {interests.map((interest) => (
                <div key={interest} className="flex items-center space-x-2">
                  <Checkbox
                    id={interest}
                    checked={formData.selectedInterests.includes(interest)}
                    onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                  />
                  <Label htmlFor={interest} className="text-sm">
                    {interest}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="preferences">Additional Preferences</Label>
            <Textarea
              id="preferences"
              placeholder="Any specific requirements, accessibility needs, or special interests..."
              value={formData.preferences}
              onChange={(e) => setFormData((prev) => ({ ...prev, preferences: e.target.value }))}
            />
          </div>

          <Button
            onClick={generateItinerary}
            disabled={isLoading || !formData.duration || !formData.budget || formData.selectedInterests.length === 0}
            className="w-full"
          >
            {isLoading ? "Generating Your Itinerary..." : "Create My Itinerary"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Your Personalized Itinerary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96 w-full">
            {itinerary ? (
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap text-sm">{itinerary}</pre>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <div className="text-center">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Fill out the form to generate your personalized Jharkhand itinerary</p>
                </div>
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
