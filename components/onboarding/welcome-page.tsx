"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { Heart, Brain, Sparkles, ArrowRight } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

export function WelcomePage() {
  const { user, updateProfile } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)

  const welcomeSteps = [
    {
      title: "Welcome to AyurSutra",
      description: "Your journey to holistic wellness begins here",
      content: (
        <div className="text-center space-y-6">
          <div className="mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
            <LeafIcon size={48} className="text-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Hello, {user?.name}!</h3>
            <p className="text-muted-foreground text-lg text-balance">
              AyurSutra combines ancient Ayurvedic wisdom with modern technology to create your personalized wellness
              journey.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Discover Your Constitution",
      description: "Understanding your unique Prakriti",
      content: (
        <div className="text-center space-y-6">
          <div className="mx-auto w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center">
            <Heart size={48} className="text-accent" />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Your Unique Constitution</h3>
            <p className="text-muted-foreground text-lg text-balance">
              We'll help you discover your Prakriti (natural constitution) through a comprehensive assessment based on
              traditional Ayurvedic principles.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Personalized Recommendations",
      description: "Tailored guidance for your wellness",
      content: (
        <div className="text-center space-y-6">
          <div className="mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
            <Brain size={48} className="text-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-2">AI-Powered Insights</h3>
            <p className="text-muted-foreground text-lg text-balance">
              Receive personalized diet plans, lifestyle recommendations, herbal suggestions, and daily routines based
              on your constitution and current health goals.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Track Your Progress",
      description: "Monitor your wellness journey",
      content: (
        <div className="text-center space-y-6">
          <div className="mx-auto w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center">
            <Sparkles size={48} className="text-accent" />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Holistic Tracking</h3>
            <p className="text-muted-foreground text-lg text-balance">
              Monitor your energy levels, sleep quality, digestion, mood, and overall well-being with our comprehensive
              tracking tools.
            </p>
          </div>
        </div>
      ),
    },
  ]

  const handleNext = () => {
    if (currentStep < welcomeSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleCompleteOnboarding()
    }
  }

  const handleCompleteOnboarding = async () => {
    setLoading(true)
    try {
      await updateProfile({ hasCompletedOnboarding: true })
    } catch (error) {
      console.error("Failed to complete onboarding:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSkip = async () => {
    setLoading(true)
    try {
      await updateProfile({ hasCompletedOnboarding: true })
    } catch (error) {
      console.error("Failed to skip onboarding:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen ayurveda-gradient flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl leaf-shadow">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center mb-4">
            <LeafIcon size={24} className="mr-3 text-primary" />
            <CardTitle className="text-xl font-serif text-primary">AyurSutra</CardTitle>
          </div>
          <CardTitle className="text-2xl font-serif">{welcomeSteps[currentStep].title}</CardTitle>
          <CardDescription className="text-lg">{welcomeSteps[currentStep].description}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          {welcomeSteps[currentStep].content}

          {/* Progress indicators */}
          <div className="flex justify-center space-x-2">
            {welcomeSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={handleSkip} disabled={loading}>
              Skip Introduction
            </Button>
            <Button onClick={handleNext} className="bg-primary hover:bg-primary/90" disabled={loading}>
              {currentStep < welcomeSteps.length - 1 ? (
                <>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              ) : (
                "Start Your Journey"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
