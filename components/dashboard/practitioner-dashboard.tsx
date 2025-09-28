"use client"

import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { LogOut, Users, Calendar, MessageSquare, BarChart3, Bell, Eye, Reply } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"

interface Notification {
  id: string
  type: string
  message: string
  timestamp: string
  patientName: string
  details: string
  read: boolean
  appointmentData?: any
}

interface PatientProgress {
  id: string
  patientName: string
  treatment: string
  sessions: number
  totalSessions: number
  progress: number
  lastSession: string
  notes: string
}

interface PatientFeedback {
  id: string
  patientName: string
  rating: number
  comment: string
  date: string
  replied: boolean
  reply?: string
}

interface Appointment {
  id: string
  patientName: string
  treatment: string
  date: string
  time: string
  duration: string
  status: "confirmed" | "pending" | "completed"
}

export function PractitionerDashboard() {
  const { user, logout } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [patientProgress, setPatientProgress] = useState<PatientProgress[]>([])
  const [patientFeedback, setPatientFeedback] = useState<PatientFeedback[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    loadNotifications()
    loadPatientProgress()
    loadPatientFeedback()
    loadAppointments()
  }, [])

  const loadNotifications = () => {
    try {
      const stored = localStorage.getItem("practitioner_notifications") || "[]"
      setNotifications(JSON.parse(stored))
    } catch (error) {
      console.error("[v0] Error loading notifications:", error)
    }
  }

  const loadPatientProgress = () => {
    const demoProgress: PatientProgress[] = [
      {
        id: "1",
        patientName: "Priya Sharma",
        treatment: "Abhyanga Massage",
        sessions: 3,
        totalSessions: 7,
        progress: 43,
        lastSession: "2024-01-15",
        notes: "Good response to treatment, stress levels decreasing",
      },
      {
        id: "2",
        patientName: "Raj Patel",
        treatment: "Shirodhara",
        sessions: 5,
        totalSessions: 10,
        progress: 50,
        lastSession: "2024-01-14",
        notes: "Sleep quality improving, continue current protocol",
      },
      {
        id: "3",
        patientName: "Anita Kumar",
        treatment: "Panchakarma Detox",
        sessions: 2,
        totalSessions: 14,
        progress: 14,
        lastSession: "2024-01-13",
        notes: "Initial assessment complete, starting main treatment",
      },
    ]
    setPatientProgress(demoProgress)
  }

  const loadPatientFeedback = () => {
    try {
      const stored = localStorage.getItem("patient_feedback") || "[]"
      const feedback = JSON.parse(stored)
      setPatientFeedback(feedback)
    } catch (error) {
      console.error("[v0] Error loading feedback:", error)
      const demoFeedback: PatientFeedback[] = [
        {
          id: "1",
          patientName: "Priya Sharma",
          rating: 5,
          comment: "Excellent session! Feeling much more relaxed and energized.",
          date: "2024-01-15",
          replied: false,
        },
        {
          id: "2",
          patientName: "Raj Patel",
          rating: 4,
          comment: "Good treatment, slight improvement in sleep quality.",
          date: "2024-01-14",
          replied: false,
        },
      ]
      setPatientFeedback(demoFeedback)
    }
  }

  const loadAppointments = () => {
    const demoAppointments: Appointment[] = [
      {
        id: "1",
        patientName: "Priya Sharma",
        treatment: "Abhyanga Massage",
        date: "2024-01-16",
        time: "9:00 AM",
        duration: "45 min",
        status: "confirmed",
      },
      {
        id: "2",
        patientName: "Raj Patel",
        treatment: "Shirodhara",
        date: "2024-01-16",
        time: "11:00 AM",
        duration: "60 min",
        status: "confirmed",
      },
      {
        id: "3",
        patientName: "Anita Kumar",
        treatment: "Consultation",
        date: "2024-01-16",
        time: "2:00 PM",
        duration: "30 min",
        status: "pending",
      },
    ]
    setAppointments(demoAppointments)
  }

  const markNotificationAsRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    setNotifications(updated)
    localStorage.setItem("practitioner_notifications", JSON.stringify(updated))
  }

  const updatePatientProgress = (id: string, notes: string, progress: number) => {
    const updated = patientProgress.map((p) => (p.id === id ? { ...p, notes, progress } : p))
    setPatientProgress(updated)
    // In a real app, this would save to a database
  }

  const replyToFeedback = (feedbackId: string) => {
    const reply = replyText[feedbackId]
    if (!reply?.trim()) return

    const updated = patientFeedback.map((f) => (f.id === feedbackId ? { ...f, replied: true, reply } : f))
    setPatientFeedback(updated)
    localStorage.setItem("patient_feedback", JSON.stringify(updated))
    setReplyText((prev) => ({ ...prev, [feedbackId]: "" }))
  }

  const unreadNotifications = notifications.filter((n) => !n.read).length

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
            <div className="relative">
              <Bell className="h-5 w-5 text-muted-foreground" />
              {unreadNotifications > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-red-500">
                  {unreadNotifications}
                </Badge>
              )}
            </div>
            <span className="text-sm text-muted-foreground font-medium">Dr. {user?.name}</span>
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

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">Practitioner Dashboard</h2>
          <p className="text-muted-foreground text-lg">Manage your patients and track treatment progress</p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-primary/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Patients</p>
                  <p className="text-2xl font-bold text-primary">{patientProgress.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary/70" />
              </div>
            </CardContent>
          </Card>

          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Today's Sessions</p>
                  <p className="text-2xl font-bold text-accent">{appointments.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-accent/70" />
              </div>
            </CardContent>
          </Card>

          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-primary/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">New Notifications</p>
                  <p className="text-2xl font-bold text-primary">{unreadNotifications}</p>
                </div>
                <MessageSquare className="h-8 w-8 text-primary/70" />
              </div>
            </CardContent>
          </Card>

          <Card className="leaf-shadow hover:shadow-lg transition-all duration-300 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Rating</p>
                  <p className="text-2xl font-bold text-accent">4.6</p>
                </div>
                <BarChart3 className="h-8 w-8 text-accent/70" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="appointments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="progress">Patient Progress</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>

          {/* Appointments Tab */}
          <TabsContent value="appointments">
            <Card className="leaf-shadow">
              <CardHeader>
                <CardTitle className="text-primary">Patient Appointments</CardTitle>
                <CardDescription>Manage and view all patient appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-primary/10"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="font-medium">{appointment.patientName}</p>
                            <p className="text-sm text-muted-foreground">{appointment.treatment}</p>
                          </div>
                          <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                            {appointment.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary">{appointment.time}</p>
                        <p className="text-xs text-muted-foreground">{appointment.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card className="leaf-shadow">
              <CardHeader>
                <CardTitle className="text-primary">AI Assistant Notifications</CardTitle>
                <CardDescription>Notifications from patients using the AI assistant</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <div className="space-y-4">
                    {notifications.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">No notifications yet</p>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 rounded-lg border ${notification.read ? "bg-muted/30" : "bg-primary/5 border-primary/20"}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <p className="font-medium">{notification.patientName}</p>
                                {!notification.read && (
                                  <Badge variant="destructive" className="text-xs">
                                    New
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                              <p className="text-xs text-muted-foreground">{notification.details}</p>
                              <p className="text-xs text-muted-foreground mt-2">
                                {new Date(notification.timestamp).toLocaleString()}
                              </p>
                            </div>
                            {!notification.read && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => markNotificationAsRead(notification.id)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Mark Read
                              </Button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Patient Progress Tab */}
          <TabsContent value="progress">
            <Card className="leaf-shadow">
              <CardHeader>
                <CardTitle className="text-primary">Patient Progress Tracking</CardTitle>
                <CardDescription>Monitor and update patient treatment progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {patientProgress.map((patient) => (
                    <div key={patient.id} className="p-4 border rounded-lg space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{patient.patientName}</h4>
                          <p className="text-sm text-muted-foreground">{patient.treatment}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">
                            Session {patient.sessions}/{patient.totalSessions}
                          </p>
                          <p className="text-xs text-muted-foreground">Last: {patient.lastSession}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Progress</span>
                          <span className="text-sm font-medium">{patient.progress}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${patient.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Treatment Notes</label>
                        <Textarea
                          value={patient.notes}
                          onChange={(e) => updatePatientProgress(patient.id, e.target.value, patient.progress)}
                          placeholder="Add treatment notes..."
                          className="min-h-[80px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback">
            <Card className="leaf-shadow">
              <CardHeader>
                <CardTitle className="text-primary">Patient Feedback & Replies</CardTitle>
                <CardDescription>View patient feedback and provide guidance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {patientFeedback.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No feedback yet</p>
                  ) : (
                    patientFeedback.map((feedback) => (
                      <div key={feedback.id} className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{feedback.patientName}</h4>
                            <div className="flex items-center gap-2">
                              <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <span
                                    key={star}
                                    className={star <= feedback.rating ? "text-accent" : "text-muted-foreground"}
                                  >
                                    ★
                                  </span>
                                ))}
                              </div>
                              <span className="text-sm text-muted-foreground">({feedback.rating}/5)</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">{feedback.date}</p>
                            {feedback.replied && (
                              <Badge variant="secondary" className="mt-1">
                                Replied
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="bg-secondary/50 p-3 rounded-lg">
                          <p className="text-sm">{feedback.comment}</p>
                        </div>

                        {feedback.replied && feedback.reply && (
                          <div className="bg-primary/5 p-3 rounded-lg border-l-4 border-primary">
                            <p className="text-sm font-medium text-primary mb-1">Your Reply:</p>
                            <p className="text-sm">{feedback.reply}</p>
                          </div>
                        )}

                        {!feedback.replied && (
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Reply to Patient</label>
                            <div className="flex gap-2">
                              <Textarea
                                value={replyText[feedback.id] || ""}
                                onChange={(e) => setReplyText((prev) => ({ ...prev, [feedback.id]: e.target.value }))}
                                placeholder="Provide guidance and reply to the patient..."
                                className="flex-1"
                              />
                              <Button
                                onClick={() => replyToFeedback(feedback.id)}
                                disabled={!replyText[feedback.id]?.trim()}
                                className="self-end"
                              >
                                <Reply className="h-4 w-4 mr-1" />
                                Reply
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <Card className="leaf-shadow">
              <CardHeader>
                <CardTitle className="text-primary">Today's Schedule</CardTitle>
                <CardDescription>Your appointments and sessions for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-primary/10"
                    >
                      <div>
                        <p className="font-medium">{appointment.patientName}</p>
                        <p className="text-sm text-muted-foreground">{appointment.treatment}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary">{appointment.time}</p>
                        <p className="text-xs text-muted-foreground">{appointment.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/schedule">
                  <Button className="w-full mt-4 bg-transparent" variant="outline">
                    View Full Schedule
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
