"use client"

import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { WellnessProgressCharts } from "@/components/wellness/wellness-progress-charts"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { ArrowLeft, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function WellnessPage() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <LeafIcon size={48} className="mx-auto mb-4 text-primary animate-pulse" />
          <p className="text-muted-foreground">Please sign in to access wellness progress</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm leaf-shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center">
              <LeafIcon size={24} className="mr-3 text-primary drop-shadow-sm" />
              <h1 className="text-xl font-serif text-primary font-bold">AyurSutra</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground font-medium">Welcome, {user.name}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-2 font-bold flex items-center">
            <TrendingUp className="h-8 w-8 mr-3 text-primary" />
            Wellness Progress Dashboard
          </h2>
          <p className="text-muted-foreground text-lg">
            Track your healing journey with detailed analytics and insights
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
        </div>

        <WellnessProgressCharts />
      </main>
    </div>
  )
}
