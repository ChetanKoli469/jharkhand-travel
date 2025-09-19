import { AIChatbot } from "@/components/ai-chatbot"

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">AI Tourism Assistant</h1>
          <p className="text-lg text-muted-foreground">Get instant help planning your Jharkhand adventure</p>
        </div>
        <AIChatbot />
      </div>
    </div>
  )
}
