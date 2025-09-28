"use client"

import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { NotificationBell } from "@/components/notifications/notification-bell"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { LogOut, Calendar, Heart, MessageSquare, Settings, Bot, MapPin } from "lucide-react"
import Link from "next/link"

export function PatientDashboard() {
  const { user, logout } = useAuth()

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
            <span className="text-sm text-muted-foreground font-medium">Welcome, {user?.name}</span>
            <NotificationBell />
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
          <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">Your Wellness Journey</h2>
          <p className="text-muted-foreground text-lg">Track your Panchakarma therapy progress and upcoming sessions</p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Upcoming Sessions */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-primary/10">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-primary">
                <Calendar className="h-5 w-5 mr-2" />
                Upcoming Sessions
              </CardTitle>
              <CardDescription>Your scheduled therapy appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">Next session: Tomorrow at 10:00 AM</p>
              <Link href="/schedule">
                <Button className="w-full bg-primary hover:bg-primary/90 shadow-md">View Schedule</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Progress Tracking */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-accent">
                <Heart className="h-5 w-5 mr-2" />
                Wellness Progress
              </CardTitle>
              <CardDescription>Track your healing journey</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">Overall wellness score: 85%</p>
              <Link href="/wellness">
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-accent/30 hover:bg-accent/10 hover:border-accent/50"
                >
                  View Progress
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Centers */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-green-200 dark:border-green-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-green-700 dark:text-green-300">
                <MapPin className="h-5 w-5 mr-2" />
                Our Centers
              </CardTitle>
              <CardDescription>Explore our wellness locations</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">Find the perfect center for your needs</p>
              <Link href="/centers">
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-green-300 text-green-700 hover:bg-green-50 hover:border-green-500 dark:border-green-700 dark:text-green-300 dark:hover:bg-green-950"
                >
                  View Centers
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Feedback */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-primary/10">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-primary">
                <MessageSquare className="h-5 w-5 mr-2" />
                Session Feedback
              </CardTitle>
              <CardDescription>Share your therapy experience</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">Help us improve your treatment</p>
              <div className="space-y-2">
                <Link href="/submit-feedback">
                  <Button className="w-full bg-primary hover:bg-primary/90 shadow-md">Submit New Feedback</Button>
                </Link>
                <Link href="/feedback">
                  <Button
                    variant="outline"
                    className="w-full bg-transparent border-primary/30 hover:bg-primary/10 hover:border-primary/50"
                  >
                    View Feedback History
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* AI Assistant */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-green-200 dark:border-green-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-green-700 dark:text-green-300">
                <Bot className="h-5 w-5 mr-2" />
                AI Assistant
              </CardTitle>
              <CardDescription>Get instant help with appointments and questions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">Chat with our AI for booking and support</p>
              <Link href="/ai-assistant">
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-green-300 text-green-700 hover:bg-green-50 hover:border-green-500 dark:border-green-700 dark:text-green-300 dark:hover:bg-green-950"
                >
                  Chat Now
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-accent">
                <Settings className="h-5 w-5 mr-2" />
                Notification Settings
              </CardTitle>
              <CardDescription>Manage your alerts and reminders</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 font-medium">Customize your notification preferences</p>
              <Link href="/notifications">
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-accent/30 hover:bg-accent/10 hover:border-accent/50"
                >
                  Manage Notifications
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
