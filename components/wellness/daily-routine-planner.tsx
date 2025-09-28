"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { ArrowLeft, Clock, CheckCircle, Sun, Sunrise, Sunset, Moon } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

interface RoutineItem {
  id: string
  time: string
  activity: string
  description: string
  completed: boolean
  category: "morning" | "afternoon" | "evening" | "night"
  constitution: "vata" | "pitta" | "kapha" | "all"
}

interface DailyRoutinePlannerProps {
  onBack: () => void
}

export function DailyRoutinePlanner({ onBack }: DailyRoutinePlannerProps) {
  const { user } = useAuth()
  const constitution = user?.constitutionType || "vata"

  const [routineItems, setRoutineItems] = useState<RoutineItem[]>([
    {
      id: "1",
      time: "6:00 AM",
      activity: "Wake up & Hydrate",
      description: "Drink warm water with lemon to kickstart digestion",
      completed: true,
      category: "morning",
      constitution: "all",
    },
    {
      id: "2",
      time: "6:15 AM",
      activity: "Morning Meditation",
      description: "10-15 minutes of mindfulness or pranayama",
      completed: true,
      category: "morning",
      constitution: "vata",
    },
    {
      id: "3",
      time: "6:30 AM",
      activity: "Gentle Yoga",
      description: "Sun salutations and grounding poses",
      completed: false,
      category: "morning",
      constitution: "vata",
    },
    {
      id: "4",
      time: "7:30 AM",
      activity: "Warm Breakfast",
      description: "Cooked oats with ghee, nuts, and warming spices",
      completed: false,
      category: "morning",
      constitution: "vata",
    },
    {
      id: "5",
      time: "12:00 PM",
      activity: "Mindful Lunch",
      description: "Largest meal of the day with warm, cooked foods",
      completed: false,
      category: "afternoon",
      constitution: "all",
    },
    {
      id: "6",
      time: "3:00 PM",
      activity: "Herbal Tea Break",
      description: "Ashwagandha tea for grounding and stress relief",
      completed: false,
      category: "afternoon",
      constitution: "vata",
    },
    {
      id: "7",
      time: "6:00 PM",
      activity: "Light Dinner",
      description: "Easy to digest meal 3 hours before bed",
      completed: false,
      category: "evening",
      constitution: "all",
    },
    {
      id: "8",
      time: "8:00 PM",
      activity: "Evening Wind Down",
      description: "Gentle stretching or reading",
      completed: false,
      category: "evening",
      constitution: "vata",
    },
    {
      id: "9",
      time: "9:30 PM",
      activity: "Prepare for Sleep",
      description: "Warm oil massage and calming routine",
      completed: false,
      category: "night",
      constitution: "vata",
    },
    {
      id: "10",
      time: "10:00 PM",
      activity: "Sleep",
      description: "Consistent bedtime for optimal rest",
      completed: false,
      category: "night",
      constitution: "all",
    },
  ])

  const toggleComplete = (id: string) => {
    setRoutineItems((items) => items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)))
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "morning":
        return <Sunrise className="h-4 w-4" />
      case "afternoon":
        return <Sun className="h-4 w-4" />
      case "evening":
        return <Sunset className="h-4 w-4" />
      case "night":
        return <Moon className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "morning":
        return "text-orange-600 bg-orange-100 dark:bg-orange-900 dark:text-orange-200"
      case "afternoon":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200"
      case "evening":
        return "text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-200"
      case "night":
        return "text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-200"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const completedCount = routineItems.filter((item) => item.completed).length
  const totalCount = routineItems.length
  const progressPercentage = (completedCount / totalCount) * 100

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
            <h1 className="text-xl font-serif text-primary font-bold">Daily Routine Planner</h1>
          </div>
          <Badge className="bg-primary/10 text-primary">
            {completedCount}/{totalCount} Complete
          </Badge>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">Today's Wellness Routine</h2>
          <p className="text-muted-foreground text-lg">Personalized for your {constitution} constitution</p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8 leaf-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-primary" />
              Today's Progress
            </CardTitle>
            <CardDescription>
              You've completed {completedCount} out of {totalCount} activities ({Math.round(progressPercentage)}%)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-muted rounded-full h-3">
              <div
                className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Routine Items */}
        <div className="space-y-4">
          {routineItems.map((item) => (
            <Card
              key={item.id}
              className={`leaf-shadow transition-all duration-300 ${
                item.completed ? "bg-muted/30 border-primary/20" : "hover:shadow-lg"
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Checkbox checked={item.completed} onCheckedChange={() => toggleComplete(item.id)} className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <h3
                          className={`font-semibold ${item.completed ? "line-through text-muted-foreground" : "text-foreground"}`}
                        >
                          {item.activity}
                        </h3>
                        <Badge className={getCategoryColor(item.category)} variant="secondary">
                          {getCategoryIcon(item.category)}
                          <span className="ml-1 capitalize">{item.category}</span>
                        </Badge>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        {item.time}
                      </div>
                    </div>
                    <p className={`text-sm ${item.completed ? "text-muted-foreground" : "text-muted-foreground"}`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <Button className="bg-primary hover:bg-primary/90">Customize Routine</Button>
          <Button variant="outline">View Weekly Plan</Button>
        </div>
      </main>
    </div>
  )
}
