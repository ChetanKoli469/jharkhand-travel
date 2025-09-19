console.log("Groq key loaded?", process.env.GROQ_API_KEY ? "Yes" : "No");
console.log("Groq key value:", process.env.GROQ_API_KEY);

import { generateText } from "ai"
import { groq } from "@ai-sdk/groq"

export async function POST(req: Request) {
  try {
    const { message, context } = await req.json()

    const { text } = await generateText({
      model: groq("llama-3.3-70b-versatile", { apiKey: process.env.GROQ_API_KEY }),
      prompt: `You are a helpful tourism assistant for Jharkhand, India. You specialize in eco-tourism, cultural tourism, tribal heritage, waterfalls, national parks, and local experiences.

Context: ${context || "General tourism inquiry"}

User question: ${message}

Provide helpful, accurate information about Jharkhand tourism. Include specific recommendations for places to visit, cultural experiences, local food, accommodation, and travel tips. Be friendly and informative.`,
    })

    return Response.json({ response: text })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
