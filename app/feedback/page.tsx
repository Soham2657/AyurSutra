"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { FeedbackList } from "@/components/feedback/feedback-list"
import { FeedbackStatsComponent } from "@/components/feedback/feedback-stats"
import { feedbackService, type Feedback, type FeedbackStats } from "@/lib/feedback"
import { Leaf, ArrowLeft, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function FeedbackPage() {
  const { user } = useAuth()
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])
  const [stats, setStats] = useState<FeedbackStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadFeedbacks()
    }
  }, [user])

  const loadFeedbacks = () => {
    if (!user) return

    setLoading(true)
    try {
      const userFeedbacks =
        user.role === "patient"
          ? feedbackService.getFeedbacksByPatient(user.id)
          : feedbackService.getFeedbacksByPractitioner(user.id)

      setFeedbacks(userFeedbacks)

      if (user.role === "practitioner") {
        const feedbackStats = feedbackService.getFeedbackStats(user.id)
        setStats(feedbackStats)
      }
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Leaf className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Please sign in to access feedback</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading feedback...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center">
              <Leaf className="h-6 w-6 text-primary mr-2" />
              <h1 className="text-xl font-serif text-primary">AyurSutra</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {user.role === "patient" ? user.name : `Dr. ${user.name}`}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-2">
            {user.role === "patient" ? "Your Feedback History" : "Patient Feedback"}
          </h2>
          <p className="text-muted-foreground">
            {user.role === "patient"
              ? "Review your session feedback and track your wellness journey"
              : "Monitor patient feedback and treatment effectiveness"}
          </p>
        </div>

        {/* Stats for Practitioners */}
        {user.role === "practitioner" && stats && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Feedback Overview</h3>
            <FeedbackStatsComponent stats={stats} />
          </div>
        )}

        {/* Feedback List */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            {user.role === "patient" ? "Your Session Feedback" : "Recent Patient Feedback"}
          </h3>
          <FeedbackList feedbacks={feedbacks} showPatientName={user.role === "practitioner"} />
        </div>
      </main>
    </div>
  )
}
