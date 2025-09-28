"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Feedback } from "@/lib/feedback"
import { Star, Calendar, User, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

interface FeedbackListProps {
  feedbacks: Feedback[]
  showPatientName?: boolean
}

export function FeedbackList({ feedbacks, showPatientName = false }: FeedbackListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return "text-green-600"
    if (rating >= 3) return "text-yellow-600"
    return "text-red-600"
  }

  const getWellnessColor = (value: number, isReverse = false) => {
    const threshold = isReverse ? 4 : 7
    if (isReverse) {
      return value <= threshold ? "text-green-600" : "text-red-600"
    } else {
      return value >= threshold ? "text-green-600" : "text-yellow-600"
    }
  }

  if (feedbacks.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Star className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground mb-2">No feedback yet</h3>
          <p className="text-sm text-muted-foreground text-center">
            Feedback will appear here after patients complete their sessions.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {feedbacks.map((feedback) => (
        <Card key={feedback.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-3">
                  <span>{feedback.therapyType}</span>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "h-4 w-4",
                          star <= feedback.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300",
                        )}
                      />
                    ))}
                    <span className={cn("ml-2 font-medium", getRatingColor(feedback.rating))}>{feedback.rating}/5</span>
                  </div>
                </CardTitle>
                <CardDescription className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(feedback.sessionDate)}</span>
                  </div>
                  {showPatientName && (
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{feedback.patientName}</span>
                    </div>
                  )}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Wellness Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Energy</span>
                </div>
                <span className={cn("text-lg font-bold", getWellnessColor(feedback.energyLevel))}>
                  {feedback.energyLevel}/10
                </span>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Sleep</span>
                </div>
                <span className={cn("text-lg font-bold", getWellnessColor(feedback.sleepQuality))}>
                  {feedback.sleepQuality}/10
                </span>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Pain</span>
                </div>
                <span className={cn("text-lg font-bold", getWellnessColor(feedback.painLevel, true))}>
                  {feedback.painLevel}/10
                </span>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Stress</span>
                </div>
                <span className={cn("text-lg font-bold", getWellnessColor(feedback.stressLevel, true))}>
                  {feedback.stressLevel}/10
                </span>
              </div>
            </div>

            {/* Experience Description */}
            <div>
              <h4 className="font-medium mb-2">Experience</h4>
              <p className="text-muted-foreground">{feedback.overallExperience}</p>
            </div>

            {/* Symptoms and Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {feedback.symptoms.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Symptoms Addressed</h4>
                  <div className="flex flex-wrap gap-2">
                    {feedback.symptoms.map((symptom) => (
                      <Badge key={symptom} variant="secondary">
                        {symptom}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {feedback.improvements.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Improvements Noticed</h4>
                  <div className="flex flex-wrap gap-2">
                    {feedback.improvements.map((improvement) => (
                      <Badge key={improvement} variant="default" className="bg-green-100 text-green-800">
                        {improvement}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Side Effects */}
            {feedback.sideEffects.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Side Effects</h4>
                <div className="flex flex-wrap gap-2">
                  {feedback.sideEffects.map((sideEffect) => (
                    <Badge key={sideEffect} variant="destructive" className="bg-orange-100 text-orange-800">
                      {sideEffect}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Notes */}
            {feedback.additionalNotes && (
              <div>
                <h4 className="font-medium mb-2">Additional Notes</h4>
                <p className="text-muted-foreground text-sm">{feedback.additionalNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
