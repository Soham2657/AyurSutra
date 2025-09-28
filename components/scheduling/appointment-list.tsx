"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/hooks/use-auth"
import { appointmentService, type Appointment } from "@/lib/appointments"
import { Calendar, Clock, User, MapPin, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface AppointmentListProps {
  appointments: Appointment[]
  onUpdate: () => void
}

export function AppointmentList({ appointments, onUpdate }: AppointmentListProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState<string | null>(null)

  const handleCancelAppointment = async (appointmentId: string) => {
    setLoading(appointmentId)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500))
      appointmentService.cancelAppointment(appointmentId)
      onUpdate()
    } finally {
      setLoading(null)
    }
  }

  const handleCompleteAppointment = async (appointmentId: string) => {
    setLoading(appointmentId)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      appointmentService.updateAppointment(appointmentId, { status: "completed" })
      onUpdate()
    } finally {
      setLoading(null)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  const formatTime = (time: string, duration: number) => {
    const [hours, minutes] = time.split(":").map(Number)
    const startTime = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`

    const endTime = new Date()
    endTime.setHours(hours, minutes + duration)
    const endTimeString = endTime.toTimeString().slice(0, 5)

    return `${startTime} - ${endTimeString}`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (appointments.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground mb-2">No appointments found</h3>
          <p className="text-sm text-muted-foreground text-center">
            {user?.role === "patient"
              ? "Book your first therapy session to get started on your wellness journey."
              : "No appointments scheduled. Patients can book sessions with you."}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {appointments.map((appointment) => (
        <Card key={appointment.id}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-semibold text-lg">{appointment.therapyType}</h3>
                  <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(appointment.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{formatTime(appointment.time, appointment.duration)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>
                      {user?.role === "patient" ? `Dr. ${appointment.practitionerName}` : appointment.patientName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>AyurSutra Wellness Center</span>
                  </div>
                </div>

                {appointment.notes && (
                  <div className="mt-3 p-3 bg-muted/50 rounded-md">
                    <p className="text-sm">{appointment.notes}</p>
                  </div>
                )}
              </div>

              {appointment.status === "scheduled" && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {user?.role === "practitioner" && (
                      <DropdownMenuItem
                        onClick={() => handleCompleteAppointment(appointment.id)}
                        disabled={loading === appointment.id}
                      >
                        Mark as Completed
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem
                      onClick={() => handleCancelAppointment(appointment.id)}
                      disabled={loading === appointment.id}
                      className="text-destructive"
                    >
                      Cancel Appointment
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
