"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, User, FileText } from "lucide-react"
import { appointmentService } from "@/lib/appointments"
import { useAuth } from "@/hooks/use-auth"

interface AppointmentBookingProps {
  onSuccess?: () => void
  onCancel?: () => void
  initialData?: {
    date?: string
    time?: string
    treatment?: string
    practitioner?: string
  }
}

export function AppointmentBooking({ onSuccess, onCancel, initialData }: AppointmentBookingProps) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    date: initialData?.date || "",
    time: initialData?.time || "",
    treatment: initialData?.treatment || "",
    practitioner: initialData?.practitioner || "",
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const treatments = [
    "Abhyanga (Oil Massage)",
    "Shirodhara (Oil Pouring)",
    "Udvartana (Herbal Powder Massage)",
    "Nasya (Nasal Therapy)",
    "Basti (Medicated Enema)",
    "Virechana (Purgation)",
    "Consultation",
  ]

  const practitioners = ["Dr. Priya Sharma", "Dr. Rajesh Kumar", "Dr. Meera Patel", "Dr. Arjun Singh"]

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setIsSubmitting(true)

    try {
      const appointment = appointmentService.createAppointment({
        patientId: user.id,
        patientName: user.name,
        practitionerId: "practitioner-1",
        practitionerName: formData.practitioner,
        date: formData.date,
        time: formData.time,
        treatment: formData.treatment,
        notes: formData.notes,
        status: "scheduled",
      })

      // Send notification to practitioner
      const notification = {
        id: Date.now().toString(),
        type: "appointment_booked",
        message: `New appointment booked: ${formData.treatment}`,
        timestamp: new Date().toISOString(),
        patientName: user.name,
        details: `${formData.date} at ${formData.time}`,
        read: false,
        appointmentId: appointment.id,
      }

      const existingNotifications = JSON.parse(localStorage.getItem("practitioner_notifications") || "[]")
      existingNotifications.unshift(notification)
      localStorage.setItem("practitioner_notifications", JSON.stringify(existingNotifications))

      console.log("[v0] Appointment booked successfully:", appointment)
      onSuccess?.()
    } catch (error) {
      console.error("[v0] Error booking appointment:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto border-green-200 dark:border-green-800">
      <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Book Your Appointment
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                min={new Date().toISOString().split("T")[0]}
                required
                className="border-green-300 focus:border-green-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Time
              </Label>
              <Select
                value={formData.time}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, time: value }))}
              >
                <SelectTrigger className="border-green-300 focus:border-green-500">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="treatment" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Treatment
            </Label>
            <Select
              value={formData.treatment}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, treatment: value }))}
            >
              <SelectTrigger className="border-green-300 focus:border-green-500">
                <SelectValue placeholder="Select treatment" />
              </SelectTrigger>
              <SelectContent>
                {treatments.map((treatment) => (
                  <SelectItem key={treatment} value={treatment}>
                    {treatment}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="practitioner" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Practitioner
            </Label>
            <Select
              value={formData.practitioner}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, practitioner: value }))}
            >
              <SelectTrigger className="border-green-300 focus:border-green-500">
                <SelectValue placeholder="Select practitioner" />
              </SelectTrigger>
              <SelectContent>
                {practitioners.map((practitioner) => (
                  <SelectItem key={practitioner} value={practitioner}>
                    {practitioner}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Any specific requirements or health concerns..."
              className="border-green-300 focus:border-green-500"
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={
                isSubmitting || !formData.date || !formData.time || !formData.treatment || !formData.practitioner
              }
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
            >
              {isSubmitting ? "Booking..." : "Book Appointment"}
            </Button>
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="border-green-300 text-green-700 hover:bg-green-50 bg-transparent"
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
