"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { Star, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function SubmitFeedbackPage() {
  const { user } = useAuth()
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState("")
  const [energyLevel, setEnergyLevel] = useState([5])
  const [sleepQuality, setSleepQuality] = useState([5])
  const [painLevel, setPainLevel] = useState([5])
  const [stressLevel, setStressLevel] = useState([5])
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || rating === 0 || !comment.trim()) return

    setLoading(true)

    try {
      const feedback = {
        id: Date.now().toString(),
        patientName: user.name,
        rating,
        comment: comment.trim(),
        date: new Date().toISOString().split("T")[0],
        replied: false,
        energyLevel: energyLevel[0],
        sleepQuality: sleepQuality[0],
        painLevel: painLevel[0],
        stressLevel: stressLevel[0],
        timestamp: new Date().toISOString(),
      }

      const existingFeedback = JSON.parse(localStorage.getItem("patient_feedback") || "[]")
      existingFeedback.unshift(feedback)
      localStorage.setItem("patient_feedback", JSON.stringify(existingFeedback))

      const notification = {
        id: Date.now().toString(),
        type: "feedback_received",
        message: `New feedback received from ${user.name}`,
        timestamp: new Date().toISOString(),
        patientName: user.name,
        details: `Rating: ${rating}/5 - ${comment.substring(0, 100)}...`,
        read: false,
      }

      const existingNotifications = JSON.parse(localStorage.getItem("practitioner_notifications") || "[]")
      existingNotifications.unshift(notification)
      localStorage.setItem("practitioner_notifications", JSON.stringify(existingNotifications))

      setSubmitted(true)
    } catch (error) {
      console.error("[v0] Error submitting feedback:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <LeafIcon className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Please sign in to submit feedback</p>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm leaf-shadow">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center">
                <LeafIcon size={24} className="mr-3 text-primary drop-shadow-sm" />
                <h1 className="text-xl font-serif text-primary font-bold">AyurSutra</h1>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">Thank You!</h2>
              <p className="text-muted-foreground text-lg">
                Your feedback has been submitted successfully. Your practitioner will review it and may respond with
                guidance.
              </p>
            </div>

            <div className="space-y-4">
              <Link href="/">
                <Button className="w-full">Return to Dashboard</Button>
              </Link>
              <Link href="/feedback">
                <Button variant="outline" className="w-full bg-transparent">
                  View Your Feedback History
                </Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm leaf-shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center">
              <LeafIcon size={24} className="mr-3 text-primary drop-shadow-sm" />
              <h1 className="text-xl font-serif text-primary font-bold">AyurSutra</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">Session Feedback</h2>
            <p className="text-muted-foreground text-lg">Share your experience and help us improve your treatment</p>
            <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
          </div>

          <Card className="leaf-shadow">
            <CardHeader>
              <CardTitle className="text-primary">How was your session?</CardTitle>
              <CardDescription>Your feedback helps us provide better care</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Overall Rating */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Overall Rating *</Label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="p-1 transition-colors"
                      >
                        <Star
                          className={cn(
                            "h-8 w-8 transition-colors",
                            (hoveredRating || rating) >= star ? "fill-yellow-400 text-yellow-400" : "text-gray-300",
                          )}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">
                      {rating > 0 &&
                        (rating === 1
                          ? "Poor"
                          : rating === 2
                            ? "Fair"
                            : rating === 3
                              ? "Good"
                              : rating === 4
                                ? "Very Good"
                                : "Excellent")}
                    </span>
                  </div>
                </div>

                {/* Wellness Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-base font-medium">Energy Level (1-10)</Label>
                    <div className="px-3">
                      <Slider
                        value={energyLevel}
                        onValueChange={setEnergyLevel}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>Low</span>
                        <span className="font-medium">{energyLevel[0]}</span>
                        <span>High</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-base font-medium">Sleep Quality (1-10)</Label>
                    <div className="px-3">
                      <Slider
                        value={sleepQuality}
                        onValueChange={setSleepQuality}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>Poor</span>
                        <span className="font-medium">{sleepQuality[0]}</span>
                        <span>Excellent</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-base font-medium">Pain Level (1-10)</Label>
                    <div className="px-3">
                      <Slider
                        value={painLevel}
                        onValueChange={setPainLevel}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>None</span>
                        <span className="font-medium">{painLevel[0]}</span>
                        <span>Severe</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-base font-medium">Stress Level (1-10)</Label>
                    <div className="px-3">
                      <Slider
                        value={stressLevel}
                        onValueChange={setStressLevel}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>Relaxed</span>
                        <span className="font-medium">{stressLevel[0]}</span>
                        <span>Stressed</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Comments */}
                <div className="space-y-3">
                  <Label htmlFor="comment" className="text-base font-medium">
                    Your Experience *
                  </Label>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Please describe your experience with the session, any improvements you noticed, or concerns you have..."
                    rows={4}
                    required
                  />
                </div>

                <div className="flex gap-3">
                  <Button type="submit" disabled={rating === 0 || !comment.trim() || loading} className="flex-1">
                    {loading ? "Submitting..." : "Submit Feedback"}
                  </Button>
                  <Link href="/">
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
