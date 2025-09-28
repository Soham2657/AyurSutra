"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { LoginForm } from "@/components/auth/login-form"
import { RegisterForm } from "@/components/auth/register-form"
import { WelcomePage } from "@/components/onboarding/welcome-page"
import { ConstitutionAssessment } from "@/components/assessment/constitution-assessment"
import { PersonalizedDashboard } from "@/components/dashboard/personalized-dashboard"
import { PractitionerDashboard } from "@/components/dashboard/practitioner-dashboard"
import { LeafIcon } from "@/components/ui/leaf-icon"

export default function Home() {
  const { user, isAuthenticated, loading } = useAuth()
  const [isLogin, setIsLogin] = useState(true)

  if (loading) {
    return (
      <div className="min-h-screen ayurveda-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="mb-4 animate-pulse">
            <LeafIcon size={48} className="mx-auto text-primary drop-shadow-lg" />
          </div>
          <p className="text-muted-foreground font-medium">Loading AyurSutra...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen ayurveda-gradient flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <LeafIcon size={32} className="mr-3 text-primary drop-shadow-md" />
              <h1 className="text-3xl font-serif text-primary font-bold">AyurSutra</h1>
            </div>
            <p className="text-muted-foreground text-lg text-balance">Your Personal Ayurveda Wellness Companion</p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-3 rounded-full"></div>
          </div>

          {isLogin ? (
            <LoginForm onToggleMode={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onToggleMode={() => setIsLogin(true)} />
          )}
        </div>
      </div>
    )
  }

  if (!user?.hasCompletedOnboarding) {
    return <WelcomePage />
  }

  if (!user?.constitutionType && user?.role === "patient") {
    return <ConstitutionAssessment />
  }

  return (
    <div className="min-h-screen ayurveda-gradient">
      {user?.role === "practitioner" ? (
        <PractitionerDashboard />
      ) : (
        <PersonalizedDashboard />
      )}
    </div>
  )
}
