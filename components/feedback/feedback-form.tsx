"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { useAuth } from "@/hooks/use-auth"
import { feedbackService, commonSymptoms, commonImprovements, commonSideEffects, type Feedback } from "@/lib/feedback"
import { Star, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FeedbackFormProps {
  appointmentId: string
  therapyType: string
  sessionDate: string
  practitionerId: string
  onSuccess: (feedback: Feedback) => void
  onCancel: () => void
}

export function FeedbackForm({
  appointmentId,
  therapyType,
  sessionDate,
  practitionerId,
  onSuccess,
  onCancel,
}: FeedbackFormProps) {
  const { user } = useAuth()
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [improvements, setImprovements] = useState<string[]>([])
  const [sideEffects, setSideEffects] = useState<string[]>([])
  const [overallExperience, setOverallExperience] = useState("")
  const [energyLevel, setEnergyLevel] = useState([5])
  const [sleepQuality, setSleepQuality] = useState([5])
  const [painLevel, setPainLevel] = useState([5])
  const [stressLevel, setStressLevel] = useState([5])
  const [additionalNotes, setAdditionalNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSymptomChange = (symptom: string, checked: boolean) => {
    if (checked) {
      setSymptoms([...symptoms, symptom])
    } else {
      setSymptoms(symptoms.filter((s) => s !== symptom))
    }
  }

  const handleImprovementChange = (improvement: string, checked: boolean) => {
    if (checked) {
      setImprovements([...improvements, improvement])
    } else {
      setImprovements(improvements.filter((i) => i !== improvement))
    }
  }

  const handleSideEffectChange = (sideEffect: string, checked: boolean) => {
    if (checked) {
      setSideEffects([...sideEffects, sideEffect])
    } else {
      setSideEffects(sideEffects.filter((s) => s !== sideEffect))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || rating === 0) return

    setLoading(true)
    setError("")

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const feedback = feedbackService.submitFeedback({
        appointmentId,
        patientId: user.id,
        patientName: user.name,
        practitionerId,
        therapyType,
        sessionDate,
        rating,
        symptoms,
        improvements,
        sideEffects,
        overallExperience,
        energyLevel: energyLevel[0],
        sleepQuality: sleepQuality[0],
        painLevel: painLevel[0],
        stressLevel: stressLevel[0],
        additionalNotes,
      })

      onSuccess(feedback)
    } catch (err) {
      setError("Failed to submit feedback. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Session Feedback</CardTitle>
        <CardDescription>
          Share your experience from your {therapyType} session on {formatDate(sessionDate)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Overall Rating */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Overall Rating</Label>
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
                <Slider value={painLevel} onValueChange={setPainLevel} max={10} min={1} step={1} className="w-full" />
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

          {/* Symptoms Addressed */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Symptoms Addressed (Select all that apply)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {commonSymptoms.map((symptom) => (
                <div key={symptom} className="flex items-center space-x-2">
                  <Checkbox
                    id={`symptom-${symptom}`}
                    checked={symptoms.includes(symptom)}
                    onCheckedChange={(checked) => handleSymptomChange(symptom, checked as boolean)}
                  />
                  <Label htmlFor={`symptom-${symptom}`} className="text-sm">
                    {symptom}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Improvements Noticed */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Improvements Noticed (Select all that apply)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {commonImprovements.map((improvement) => (
                <div key={improvement} className="flex items-center space-x-2">
                  <Checkbox
                    id={`improvement-${improvement}`}
                    checked={improvements.includes(improvement)}
                    onCheckedChange={(checked) => handleImprovementChange(improvement, checked as boolean)}
                  />
                  <Label htmlFor={`improvement-${improvement}`} className="text-sm">
                    {improvement}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Side Effects */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Side Effects (if any)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {commonSideEffects.map((sideEffect) => (
                <div key={sideEffect} className="flex items-center space-x-2">
                  <Checkbox
                    id={`sideEffect-${sideEffect}`}
                    checked={sideEffects.includes(sideEffect)}
                    onCheckedChange={(checked) => handleSideEffectChange(sideEffect, checked as boolean)}
                  />
                  <Label htmlFor={`sideEffect-${sideEffect}`} className="text-sm">
                    {sideEffect}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Overall Experience */}
          <div className="space-y-3">
            <Label htmlFor="experience" className="text-base font-medium">
              Overall Experience
            </Label>
            <Textarea
              id="experience"
              value={overallExperience}
              onChange={(e) => setOverallExperience(e.target.value)}
              placeholder="Describe your overall experience with this session..."
              rows={4}
              required
            />
          </div>

          {/* Additional Notes */}
          <div className="space-y-3">
            <Label htmlFor="notes" className="text-base font-medium">
              Additional Notes (Optional)
            </Label>
            <Textarea
              id="notes"
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="Any additional comments or suggestions..."
              rows={3}
            />
          </div>

          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="flex gap-3">
            <Button type="submit" disabled={rating === 0 || !overallExperience.trim() || loading} className="flex-1">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Feedback
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
