import { generateText } from "ai"
import { groq } from "@ai-sdk/groq"

export async function POST(req: Request) {
  try {
    const { preferences, duration, budget, interests } = await req.json()

    const { text } = await generateText({
      model: groq("llama-3.3-70b-versatile"),
      prompt: `Create a detailed ${duration}-day itinerary for Jharkhand tourism based on these preferences:

Budget: ${budget}
Interests: ${interests.join(", ")}
Additional preferences: ${preferences}

Include:
- Day-by-day schedule with specific locations
- Recommended accommodations (eco-friendly options preferred)
- Local food experiences and tribal cuisine
- Cultural activities and festivals
- Transportation suggestions
- Estimated costs for major activities
- Best times to visit each location
- Safety tips and local customs

Focus on eco-tourism and cultural tourism opportunities. Include major attractions like:
- Hundru Falls, Dassam Falls, Jonha Falls
- Betla National Park, Hazaribagh Wildlife Sanctuary
- Tribal villages and cultural centers
- Ranchi, Jamshedpur city experiences
- Local handicraft markets

Format as a structured itinerary with clear sections for each day.`,
    })

    return Response.json({ itinerary: text })
  } catch (error) {
    console.error("Itinerary API error:", error)
    return Response.json({ error: "Failed to generate itinerary" }, { status: 500 })
  }
}
