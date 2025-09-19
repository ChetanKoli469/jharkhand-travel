"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"

const categories = [
  { id: "handicrafts", name: "Handicrafts", count: 45 },
  { id: "accommodation", name: "Accommodation", count: 23 },
  { id: "experiences", name: "Experiences", count: 34 },
  { id: "food", name: "Food & Beverages", count: 28 },
  { id: "textiles", name: "Textiles", count: 19 },
  { id: "pottery", name: "Pottery", count: 12 },
]

const locations = [
  { id: "ranchi", name: "Ranchi", count: 67 },
  { id: "khunti", name: "Khunti", count: 23 },
  { id: "gumla", name: "Gumla", count: 18 },
  { id: "netarhat", name: "Netarhat", count: 15 },
  { id: "hazaribagh", name: "Hazaribagh", count: 21 },
  { id: "chaibasa", name: "Chaibasa", count: 12 },
]

export function MarketplaceFilters() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedLocations, setSelectedLocations] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [inStockOnly, setInStockOnly] = useState(true)

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    setSelectedCategories((prev) => (checked ? [...prev, categoryId] : prev.filter((id) => id !== categoryId)))
  }

  const handleLocationChange = (locationId: string, checked: boolean) => {
    setSelectedLocations((prev) => (checked ? [...prev, locationId] : prev.filter((id) => id !== locationId)))
  }

  const applyQuickFilter = (type: string, value: string | number[]) => {
    switch (type) {
      case "price":
        setPriceRange(value as number[])
        break
      case "category":
        setSelectedCategories([value as string])
        break
      case "location":
        setSelectedLocations([value as string])
        break
      case "verified":
        setVerifiedOnly(true)
        break
    }
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategories([])
    setSelectedLocations([])
    setPriceRange([0, 5000])
    setVerifiedOnly(false)
    setInStockOnly(true)
  }

  const activeFiltersCount =
    selectedCategories.length +
    selectedLocations.length +
    (verifiedOnly ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 5000 ? 1 : 0)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
            {activeFiltersCount > 0 && <Badge variant="secondary">{activeFiltersCount}</Badge>}
          </CardTitle>
          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="w-fit">
              <X className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search */}
          <div>
            <Label htmlFor="search">Search Products</Label>
            <div className="relative mt-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search by name, vendor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Price Range */}
          <div>
            <Label>Price Range</Label>
            <div className="mt-2">
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={5000}
                min={0}
                step={100}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-1">
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <Label>Categories</Label>
            <div className="mt-2 space-y-2">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={category.id}
                    checked={selectedCategories.includes(category.id)}
                    onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                  />
                  <Label htmlFor={category.id} className="text-sm flex-1">
                    {category.name}
                  </Label>
                  <span className="text-xs text-muted-foreground">({category.count})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <Label>Locations</Label>
            <div className="mt-2 space-y-2">
              {locations.map((location) => (
                <div key={location.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={location.id}
                    checked={selectedLocations.includes(location.id)}
                    onCheckedChange={(checked) => handleLocationChange(location.id, checked as boolean)}
                  />
                  <Label htmlFor={location.id} className="text-sm flex-1">
                    {location.name}
                  </Label>
                  <span className="text-xs text-muted-foreground">({location.count})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Filters */}
          <div>
            <Label>Additional Options</Label>
            <div className="mt-2 space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="verified" checked={verifiedOnly} onCheckedChange={setVerifiedOnly} />
                <Label htmlFor="verified" className="text-sm">
                  Verified vendors only
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="instock" checked={inStockOnly} onCheckedChange={setInStockOnly} />
                <Label htmlFor="instock" className="text-sm">
                  In stock only
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => applyQuickFilter("price", [0, 1000])}>
              Under ₹1000
            </Button>
            <Button variant="outline" size="sm" onClick={() => applyQuickFilter("category", "handicrafts")}>
              Handicrafts
            </Button>
            <Button variant="outline" size="sm" onClick={() => applyQuickFilter("category", "experiences")}>
              Experiences
            </Button>
            <Button variant="outline" size="sm" onClick={() => applyQuickFilter("location", "ranchi")}>
              Local Ranchi
            </Button>
            <Button variant="outline" size="sm" onClick={() => applyQuickFilter("verified", true)}>
              Verified
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
