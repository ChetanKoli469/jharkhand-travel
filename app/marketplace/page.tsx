import { MarketplaceGrid } from "@/components/marketplace-grid"
import { MarketplaceFilters } from "@/components/marketplace-filters"
import { VendorSpotlight } from "@/components/vendor-spotlight"

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Local Marketplace</h1>
          <p className="text-lg text-muted-foreground">
            Discover authentic tribal handicrafts and support local communities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <MarketplaceFilters />
          </div>
          <div className="lg:col-span-3 space-y-8">
            <VendorSpotlight />
            <MarketplaceGrid />
          </div>
        </div>
      </div>
    </div>
  )
}
