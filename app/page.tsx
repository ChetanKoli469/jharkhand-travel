import { SmartHeroSection } from "@/components/smart-hero-section"
import { PlatformFeaturesSection } from "@/components/platform-features-section"
import { AttractionsSection } from "@/components/attractions-section"
import { CulturalSection } from "@/components/cultural-section"
import { MarketplacePreview } from "@/components/marketplace-preview"
import { AIFeaturesSection } from "@/components/ai-features-section"
import { BlockchainSection } from "@/components/blockchain-section"
import { ARVRSection } from "@/components/ar-vr-section"
import { TransportSection } from "@/components/transport-section"
import { AnalyticsPreview } from "@/components/analytics-preview"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <SmartHeroSection />
      <PlatformFeaturesSection />
      <AttractionsSection />
      <CulturalSection />
      <AIFeaturesSection />
      <BlockchainSection />
      <ARVRSection />
      <TransportSection />
      <MarketplacePreview />
      <AnalyticsPreview />
      <Footer />
    </main>
  )
}
