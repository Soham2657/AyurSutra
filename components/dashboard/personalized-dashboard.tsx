"use client"

import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LeafIcon } from "@/components/ui/leaf-icon"
import Link from "next/link"
import {
  LogOut,
  Calendar,
  Heart,
  BookOpen,
  Users,
  ShoppingBag,
  Utensils,
  Moon,
  Activity,
  Brain,
  Droplets,
  Sun,
  Bell,
  Bot,
  MapPin,
  MessageCircle,
  TrendingUp,
  Clock,
  ArrowLeft
} from "lucide-react"
import { DailyRoutinePlanner } from "@/components/wellness/daily-routine-planner"
import { HealthTracker } from "@/components/wellness/health-tracker"
import { PersonalizedRecommendations } from "@/components/recommendations/personalized-recommendations"
import { useState } from "react"

export function PersonalizedDashboard() {
  const { user, logout } = useAuth()
  const [activeView, setActiveView] = useState<"dashboard" | "routine" | "health" | "recommendations" | "learning">("dashboard")

  // Mock user constitution - in real app this would come from user profile
  const constitution = user?.constitutionType || "vata"

  const getConstitutionColor = (type: string) => {
    switch (type) {
      case "vata":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "pitta":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "kapha":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTodaysRecommendations = (constitution: string) => {
    const recommendations = {
      vata: {
        diet: "Warm, cooked foods with healthy fats",
        lifestyle: "Gentle yoga and meditation",
        herbs: "Ashwagandha and Brahmi",
        routine: "Regular sleep schedule, 10 PM bedtime",
      },
      pitta: {
        diet: "Cooling foods, avoid spicy meals",
        lifestyle: "Swimming or moderate exercise",
        herbs: "Aloe vera and Neem",
        routine: "Avoid midday sun, cool environment",
      },
      kapha: {
        diet: "Light, spicy foods, avoid dairy",
        lifestyle: "Vigorous exercise, cardio",
        herbs: "Ginger and Turmeric",
        routine: "Early morning routine, stay active",
      },
    }

    return recommendations[constitution as keyof typeof recommendations] || recommendations.vata
  }

  const todaysRecs = getTodaysRecommendations(constitution)

  if (activeView === "routine") {
    return <DailyRoutinePlanner onBack={() => setActiveView("dashboard")} />
  }

  if (activeView === "health") {
    return <HealthTracker onBack={() => setActiveView("dashboard")} />
  }

  if (activeView === "recommendations") {
    return <PersonalizedRecommendations onBack={() => setActiveView("dashboard")} />
  }

  if (activeView === "learning") {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <Button 
          variant="ghost"
          onClick={() => setActiveView("dashboard")}
          className="flex items-center gap-2 text-green-700 hover:text-green-800"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>
        
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="w-8 h-8 text-accent" />
            <h1 className="text-4xl font-bold text-accent">Learn Ayurveda</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Deepen your understanding of Ayurvedic principles and your {constitution.charAt(0).toUpperCase() + constitution.slice(1)} constitution
          </p>
        </div>
        
        <div className="grid gap-6">
          {/* Constitution Guide */}
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="text-accent">Understanding Your {constitution.charAt(0).toUpperCase() + constitution.slice(1)} Constitution</CardTitle>
              <CardDescription>Learn about your dominant dosha and its characteristics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {constitution === "vata" && (
                <div>
                  <h4 className="font-semibold mb-2">Vata Characteristics:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                    <li>Elements: Air and Space (Ether)</li>
                    <li>Qualities: Light, dry, cold, rough, subtle, mobile</li>
                    <li>Body type: Thin, light frame, prominent joints</li>
                    <li>Mind: Creative, quick thinking, tends to worry</li>
                    <li>Balanced: Energetic, creative, enthusiastic</li>
                    <li>Imbalanced: Anxious, restless, digestive issues</li>
                  </ul>
                </div>
              )}
              {constitution === "pitta" && (
                <div>
                  <h4 className="font-semibold mb-2">Pitta Characteristics:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                    <li>Elements: Fire and Water</li>
                    <li>Qualities: Hot, sharp, light, liquid, mobile</li>
                    <li>Body type: Medium build, muscular, warm body</li>
                    <li>Mind: Intelligent, focused, goal-oriented</li>
                    <li>Balanced: Confident, courageous, good leader</li>
                    <li>Imbalanced: Irritable, angry, inflammatory conditions</li>
                  </ul>
                </div>
              )}
              {constitution === "kapha" && (
                <div>
                  <h4 className="font-semibold mb-2">Kapha Characteristics:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                    <li>Elements: Earth and Water</li>
                    <li>Qualities: Heavy, slow, cool, oily, smooth, stable</li>
                    <li>Body type: Large frame, strong, gains weight easily</li>
                    <li>Mind: Calm, steady, compassionate</li>
                    <li>Balanced: Strong immunity, patient, loving</li>
                    <li>Imbalanced: Sluggish, overweight, congestion</li>
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Daily Routines */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Ayurvedic Daily Routine (Dinacharya)</CardTitle>
              <CardDescription>Traditional practices for optimal health</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Morning Routine:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                    <li>Wake up before sunrise (5-6 AM)</li>
                    <li>Drink warm water with lemon</li>
                    <li>Oil pulling (gargling with oil)</li>
                    <li>Tongue scraping</li>
                    <li>Meditation or pranayama</li>
                    <li>Light exercise or yoga</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Evening Routine:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                    <li>Light dinner before sunset</li>
                    <li>Gentle walk after meals</li>
                    <li>Self-massage (abhyanga)</li>
                    <li>Warm bath or shower</li>
                    <li>Reading or gentle activities</li>
                    <li>Sleep by 10 PM</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Seasonal Guidance */}
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="text-accent">Seasonal Wisdom (Ritucharya)</CardTitle>
              <CardDescription>How to adapt your lifestyle with the seasons</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">🍂 Autumn (Vata Season)</h4>
                  <p className="text-sm text-yellow-700">Focus on grounding, warmth, and routine. Increase oils, cooked foods, and calming practices.</p>
                </div>
                <div className="p-4 bg-red-50 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">☀️ Summer (Pitta Season)</h4>
                  <p className="text-sm text-red-700">Stay cool and calm. Avoid excess heat, spicy foods, and intense activities during midday.</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">❄️ Winter/Spring (Kapha Season)</h4>
                  <p className="text-sm text-green-700">Stay active and light. Include warming spices, avoid heavy foods, and maintain regular exercise.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm leaf-shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <LeafIcon size={24} className="mr-3 text-primary drop-shadow-sm" />
            <h1 className="text-xl font-serif text-primary font-bold">AyurSutra</h1>
          </div>
          <div className="flex items-center gap-4">
            <Badge className={getConstitutionColor(constitution)}>
              {constitution.charAt(0).toUpperCase() + constitution.slice(1)} Constitution
            </Badge>
            <span className="text-sm text-muted-foreground font-medium">Welcome, {user?.name}</span>
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-2 w-2 bg-accent rounded-full"></span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-2 font-bold text-balance">
            Your Personalized Wellness Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            Tailored recommendations based on your {constitution} constitution
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
        </div>

        {/* Quick Access Navigation */}
        <div className="mb-8">
          <h3 className="text-xl font-serif font-semibold mb-4 flex items-center">
            <Brain className="h-5 w-5 mr-2 text-primary" />
            Your AyurSutra Features
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <Link href="/ai-assistant">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-primary/10 hover:border-primary/50">
                <Bot className="h-6 w-6 text-primary" />
                <span className="text-xs font-medium">AI Assistant</span>
              </Button>
            </Link>
            <Link href="/schedule">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent/10 hover:border-accent/50">
                <Clock className="h-6 w-6 text-accent" />
                <span className="text-xs font-medium">Schedule</span>
              </Button>
            </Link>
            <Link href="/wellness">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-primary/10 hover:border-primary/50">
                <TrendingUp className="h-6 w-6 text-primary" />
                <span className="text-xs font-medium">Progress</span>
              </Button>
            </Link>
            <Link href="/centers">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent/10 hover:border-accent/50">
                <MapPin className="h-6 w-6 text-accent" />
                <span className="text-xs font-medium">Centers</span>
              </Button>
            </Link>
            <Link href="/submit-feedback">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-primary/10 hover:border-primary/50">
                <MessageCircle className="h-6 w-6 text-primary" />
                <span className="text-xs font-medium">Give Feedback</span>
              </Button>
            </Link>
            <Link href="/notifications">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent/10 hover:border-accent/50">
                <Bell className="h-6 w-6 text-accent" />
                <span className="text-xs font-medium">Alerts</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Today's Recommendations */}
        <div className="mb-8">
          <h3 className="text-xl font-serif font-semibold mb-4 flex items-center">
            <Sun className="h-5 w-5 mr-2 text-accent" />
            Today's Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="leaf-shadow border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-primary text-sm">
                  <Utensils className="h-4 w-4 mr-2" />
                  Diet
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{todaysRecs.diet}</p>
              </CardContent>
            </Card>

            <Card className="leaf-shadow border-accent/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-accent text-sm">
                  <Activity className="h-4 w-4 mr-2" />
                  Lifestyle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{todaysRecs.lifestyle}</p>
              </CardContent>
            </Card>

            <Card className="leaf-shadow border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-primary text-sm">
                  <Droplets className="h-4 w-4 mr-2" />
                  Herbs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{todaysRecs.herbs}</p>
              </CardContent>
            </Card>

            <Card className="leaf-shadow border-accent/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-accent text-sm">
                  <Moon className="h-4 w-4 mr-2" />
                  Routine
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{todaysRecs.routine}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Daily Routine Planner */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-primary/10">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-primary">
                <Calendar className="h-5 w-5 mr-2" />
                Daily Routine
              </CardTitle>
              <CardDescription>Your personalized daily schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">Next: Morning meditation at 6:00 AM</p>
              <Button
                className="w-full bg-primary hover:bg-primary/90 shadow-md"
                onClick={() => setActiveView("routine")}
              >
                View Today's Plan
              </Button>
            </CardContent>
          </Card>

          {/* Health Tracking */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-accent">
                <Heart className="h-5 w-5 mr-2" />
                Health Tracking
              </CardTitle>
              <CardDescription>Monitor your wellness metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">
                Energy: 8/10 | Sleep: 7.5 hrs | Mood: Good
              </p>
              <Button
                variant="outline"
                className="w-full bg-transparent border-accent/30 hover:bg-accent/10 hover:border-accent/50"
                onClick={() => setActiveView("health")}
              >
                Log Today's Health
              </Button>
            </CardContent>
          </Card>

          {/* Personalized Recommendations */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-primary/10">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-primary">
                <Brain className="h-5 w-5 mr-2" />
                AI Recommendations
              </CardTitle>
              <CardDescription>Personalized wellness insights</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">
                3 new recommendations based on your progress
              </p>
              <Button
                variant="outline"
                className="w-full bg-transparent border-primary/30 hover:bg-primary/10 hover:border-primary/50"
                onClick={() => setActiveView("recommendations")}
              >
                View Recommendations
              </Button>
            </CardContent>
          </Card>

          {/* Educational Content */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-accent">
                <BookOpen className="h-5 w-5 mr-2" />
                Learn Ayurveda
              </CardTitle>
              <CardDescription>Expand your wellness knowledge</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">
                Today: Understanding {constitution.charAt(0).toUpperCase() + constitution.slice(1)} Dosha
              </p>
              <Button
                variant="outline"
                className="w-full bg-transparent border-accent/30 hover:bg-accent/10 hover:border-accent/50"
                onClick={() => setActiveView("learning")}
              >
                Continue Learning
              </Button>
            </CardContent>
          </Card>

          {/* Community */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-primary/10">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-primary">
                <Users className="h-5 w-5 mr-2" />
                Community
              </CardTitle>
              <CardDescription>Connect with fellow wellness seekers</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">
                3 new posts in {constitution.charAt(0).toUpperCase() + constitution.slice(1)} Support Group
              </p>
              <Button
                variant="outline"
                className="w-full bg-transparent border-primary/30 hover:bg-primary/10 hover:border-primary/50"
              >
                Join Discussions
              </Button>
            </CardContent>
          </Card>

          {/* Marketplace */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-accent">
                <ShoppingBag className="h-5 w-5 mr-2" />
                Ayurvedic Products
              </CardTitle>
              <CardDescription>Curated herbs and wellness products</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">
                Recommended: {todaysRecs.herbs.split(" and ")[0]}
              </p>
              <Button
                variant="outline"
                className="w-full bg-transparent border-accent/30 hover:bg-accent/10 hover:border-accent/50"
              >
                Browse Products
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
