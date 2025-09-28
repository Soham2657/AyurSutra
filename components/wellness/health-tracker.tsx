"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { ArrowLeft, Heart, Brain, Zap, Moon, Utensils, Droplets, TrendingUp } from "lucide-react"

interface HealthTrackerProps {
  onBack: () => void
}

interface HealthMetric {
  id: string
  name: string
  icon: React.ReactNode
  value: number
  description: string
  color: string
}

export function HealthTracker({ onBack }: HealthTrackerProps) {
  const [metrics, setMetrics] = useState<HealthMetric[]>([
    {
      id: "energy",
      name: "Energy Level",
      icon: <Zap className="h-4 w-4" />,
      value: 8,
      description: "Overall vitality and alertness",
      color: "text-yellow-600",
    },
    {
      id: "mood",
      name: "Mood",
      icon: <Brain className="h-4 w-4" />,
      value: 7,
      description: "Emotional well-being and mental clarity",
      color: "text-purple-600",
    },
    {
      id: "sleep",
      name: "Sleep Quality",
      icon: <Moon className="h-4 w-4" />,
      value: 8,
      description: "Restfulness and sleep satisfaction",
      color: "text-blue-600",
    },
    {
      id: "digestion",
      name: "Digestion",
      icon: <Utensils className="h-4 w-4" />,
      value: 6,
      description: "Digestive comfort and regularity",
      color: "text-green-600",
    },
    {
      id: "stress",
      name: "Stress Level",
      icon: <Heart className="h-4 w-4" />,
      value: 4,
      description: "Stress and tension (lower is better)",
      color: "text-red-600",
    },
    {
      id: "hydration",
      name: "Hydration",
      icon: <Droplets className="h-4 w-4" />,
      value: 7,
      description: "Water intake and hydration level",
      color: "text-cyan-600",
    },
  ])

  const [notes, setNotes] = useState("")
  const [symptoms, setSymptoms] = useState("")

  const updateMetric = (id: string, value: number) => {
    setMetrics((prev) => prev.map((metric) => (metric.id === id ? { ...metric, value } : metric)))
  }

  const getScoreColor = (value: number, isStress = false) => {
    if (isStress) {
      // For stress, lower is better
      if (value <= 3) return "text-green-600"
      if (value <= 6) return "text-yellow-600"
      return "text-red-600"
    } else {
      // For other metrics, higher is better
      if (value >= 8) return "text-green-600"
      if (value >= 6) return "text-yellow-600"
      return "text-red-600"
    }
  }

  const getOverallWellness = () => {
    const totalScore = metrics.reduce((sum, metric) => {
      // Invert stress score since lower is better
      const score = metric.id === "stress" ? 10 - metric.value : metric.value
      return sum + score
    }, 0)
    return Math.round((totalScore / (metrics.length * 10)) * 100)
  }

  const handleSave = () => {
    // In a real app, this would save to a database
    console.log("Saving health data:", { metrics, notes, symptoms })
    // Show success message and go back
    onBack()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm leaf-shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Button variant="ghost" size="sm" onClick={onBack} className="mr-2">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <LeafIcon size={24} className="mr-3 text-primary drop-shadow-sm" />
            <h1 className="text-xl font-serif text-primary font-bold">Health Tracker</h1>
          </div>
          <Badge className="bg-primary/10 text-primary">Wellness Score: {getOverallWellness()}%</Badge>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">Today's Health Check-in</h2>
          <p className="text-muted-foreground text-lg">Track your daily wellness metrics</p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
        </div>

        {/* Overall Wellness Score */}
        <Card className="mb-8 leaf-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-primary" />
              Overall Wellness Score
            </CardTitle>
            <CardDescription>Based on your daily health metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{getOverallWellness()}%</div>
              <p className="text-muted-foreground">
                {getOverallWellness() >= 80
                  ? "Excellent wellness!"
                  : getOverallWellness() >= 60
                    ? "Good progress"
                    : "Focus on self-care"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Health Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {metrics.map((metric) => (
            <Card key={metric.id} className="leaf-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className={metric.color}>{metric.icon}</span>
                    <span className="ml-2">{metric.name}</span>
                  </div>
                  <Badge variant="secondary" className={getScoreColor(metric.value, metric.id === "stress")}>
                    {metric.value}/10
                  </Badge>
                </CardTitle>
                <CardDescription>{metric.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Slider
                  value={[metric.value]}
                  onValueChange={(value) => updateMetric(metric.id, value[0])}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>{metric.id === "stress" ? "Low" : "Poor"}</span>
                  <span>{metric.id === "stress" ? "High" : "Excellent"}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="leaf-shadow">
            <CardHeader>
              <CardTitle>Daily Notes</CardTitle>
              <CardDescription>How are you feeling today?</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Share any thoughts about your wellness journey today..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[120px]"
              />
            </CardContent>
          </Card>

          <Card className="leaf-shadow">
            <CardHeader>
              <CardTitle>Symptoms & Concerns</CardTitle>
              <CardDescription>Note any physical or mental symptoms</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Any symptoms, discomfort, or concerns to track..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="min-h-[120px]"
              />
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
            Save Today's Health Data
          </Button>
          <Button variant="outline">View Health History</Button>
          <Button variant="outline">Generate Report</Button>
        </div>
      </main>
    </div>
  )
}
