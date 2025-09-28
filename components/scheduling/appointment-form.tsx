"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/hooks/use-auth"
import { appointmentService, therapyTypes, type Appointment } from "@/lib/appointments"
import { Loader2 } from "lucide-react"

interface AppointmentFormProps {
  selectedDate: string
  onSuccess: (appointment: Appointment) => void
  onCancel: () => void
}

export function AppointmentForm({ selectedDate, onSuccess, onCancel }: AppointmentFormProps) {
  const { user } = useAuth()
  const [therapyType, setTherapyType] = useState("")
  const [time, setTime] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const selectedTherapy = therapyTypes.find((t) => t.id === therapyType)
  const availableSlots = selectedTherapy
    ? appointmentService.getAvailableTimeSlots(selectedDate, selectedTherapy.duration)
    : []

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !selectedTherapy) return

    setLoading(true)
    setError("")

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const appointment = appointmentService.bookAppointment({
        patientId: user.role === "patient" ? user.id : "patient1",
        patientName: user.role === "patient" ? user.name : "Patient Name",
        practitionerId: user.role === "practitioner" ? user.id : "practitioner1",
        practitionerName: user.role === "practitioner" ? user.name : "Dr. Ayurveda",
        therapyType: selectedTherapy.name,
        date: selectedDate,
        time,
        duration: selectedTherapy.duration,
        status: "scheduled",
        notes,
      })

      onSuccess(appointment)
    } catch (err) {
      setError("Failed to book appointment. Please try again.")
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
    <Card>
      <CardHeader>
        <CardTitle>Book Appointment</CardTitle>
        <CardDescription>Schedule your therapy session for {formatDate(selectedDate)}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="therapy">Therapy Type</Label>
            <Select value={therapyType} onValueChange={setTherapyType}>
              <SelectTrigger>
                <SelectValue placeholder="Select therapy type" />
              </SelectTrigger>
              <SelectContent>
                {therapyTypes.map((therapy) => (
                  <SelectItem key={therapy.id} value={therapy.id}>
                    <div>
                      <div className="font-medium">{therapy.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {therapy.duration} minutes - {therapy.description}
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedTherapy && (
            <div className="space-y-2">
              <Label htmlFor="time">Available Time Slots</Label>
              <Select value={time} onValueChange={setTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  {availableSlots.length > 0 ? (
                    availableSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot} - {(() => {
                          const [hours, minutes] = slot.split(":").map(Number)
                          const endTime = new Date()
                          endTime.setHours(hours, minutes + selectedTherapy.duration)
                          return endTime.toTimeString().slice(0, 5)
                        })()}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="" disabled>
                      No available slots for this date
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any special requirements or notes..."
              rows={3}
            />
          </div>

          {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={!therapyType || !time || loading || availableSlots.length === 0}
              className="flex-1"
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Book Appointment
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
