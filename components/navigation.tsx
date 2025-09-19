"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, MapPin, Bot, ShoppingBag, BarChart3, User } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-xl font-bold text-primary">Jharkhand Tourism</h1>
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/maps">
                <Button variant="ghost" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Maps
                </Button>
              </Link>
              <Link href="/chat">
                <Button variant="ghost" className="flex items-center gap-2">
                  <Bot className="h-4 w-4" />
                  AI Assistant
                </Button>
              </Link>
              <Link href="/planner">
                <Button variant="ghost" className="flex items-center gap-2">
                  <Bot className="h-4 w-4" />
                  Trip Planner
                </Button>
              </Link>
              <Link href="/marketplace">
                <Button variant="ghost" className="flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  Marketplace
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="ghost" className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <User className="h-4 w-4" />
                  Login
                </Button>
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card">
            <Link href="/maps">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <MapPin className="h-4 w-4" />
                Maps
              </Button>
            </Link>
            <Link href="/chat">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Bot className="h-4 w-4" />
                AI Assistant
              </Button>
            </Link>
            <Link href="/planner">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Bot className="h-4 w-4" />
                Trip Planner
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <ShoppingBag className="h-4 w-4" />
                Marketplace
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <BarChart3 className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <User className="h-4 w-4" />
                Login
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
