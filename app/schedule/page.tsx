"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/scheduling/calendar"
import { AppointmentForm } from "@/components/scheduling/appointment-form"
import { AppointmentList } from "@/components/scheduling/appointment-list"
import { appointmentService, type Appointment } from "@/lib/appointments"
import { Leaf, ArrowLeft, Plus } from "lucide-react"
import Link from "next/link"

export default function SchedulePage() {
  const { user } = useAuth()
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [calendarAppointments, setCalendarAppointments] = useState<Array<{ date: string; count: number }>>([])

  useEffect(() => {
    if (user) {
      loadAppointments()
    }
  }, [user])

  const loadAppointments = () => {
    if (!user) return

    const userAppointments = appointmentService.getAppointmentsByUser(user.id, user.role)
    setAppointments(userAppointments)

    // Create calendar appointment counts
    const appointmentCounts = userAppointments
      .filter((apt) => apt.status !== "cancelled")
      .reduce(
        (acc, apt) => {
          acc[apt.date] = (acc[apt.date] || 0) + 1
          return acc
        },
        {} as Record<string, number>,
      )

    const calendarData = Object.entries(appointmentCounts).map(([date, count]) => ({
      date,
      count,
    }))

    setCalendarAppointments(calendarData)
  }

  const handleDateSelect = (date: string) => {
    setSelectedDate(date)
    setShowBookingForm(false)
  }

  const handleBookingSuccess = (appointment: Appointment) => {
    setShowBookingForm(false)
    setSelectedDate(null)
    loadAppointments()
  }

  const handleBookingCancel = () => {
    setShowBookingForm(false)
  }

  const selectedDateAppointments = selectedDate ? appointments.filter((apt) => apt.date === selectedDate) : []

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Leaf className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Please sign in to access scheduling</p>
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
            {user.role === "patient" ? "Book Your Sessions" : "Manage Appointments"}
          </h2>
          <p className="text-muted-foreground">
            {user.role === "patient"
              ? "Schedule your Panchakarma therapy sessions"
              : "View and manage patient appointments"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-1">
            <Calendar selectedDate={selectedDate} onDateSelect={handleDateSelect} appointments={calendarAppointments} />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {showBookingForm && selectedDate ? (
              <AppointmentForm
                selectedDate={selectedDate}
                onSuccess={handleBookingSuccess}
                onCancel={handleBookingCancel}
              />
            ) : selectedDate ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>
                        {new Date(selectedDate).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </CardTitle>
                      <CardDescription>{selectedDateAppointments.length} appointment(s) scheduled</CardDescription>
                    </div>
                    {user.role === "patient" && (
                      <Button onClick={() => setShowBookingForm(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Book Session
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <AppointmentList appointments={selectedDateAppointments} onUpdate={loadAppointments} />
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-muted-foreground mb-2">Select a Date</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    Choose a date from the calendar to view or book appointments
                  </p>
                </CardContent>
              </Card>
            )}

            {/* All Appointments */}
            <Card>
              <CardHeader>
                <CardTitle>{user.role === "patient" ? "Your Appointments" : "All Appointments"}</CardTitle>
                <CardDescription>
                  {user.role === "patient"
                    ? "View all your scheduled therapy sessions"
                    : "Manage all patient appointments"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AppointmentList
                  appointments={appointments.filter((apt) => apt.status !== "cancelled")}
                  onUpdate={loadAppointments}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
