export interface Appointment {
  id: string
  patientId: string
  patientName: string
  practitionerId: string
  practitionerName: string
  therapyType: string
  date: string
  time: string
  duration: number // in minutes
  status: "scheduled" | "completed" | "cancelled"
  notes?: string
  createdAt: string
}

export interface TherapyType {
  id: string
  name: string
  duration: number
  description: string
}

export const therapyTypes: TherapyType[] = [
  {
    id: "abhyanga",
    name: "Abhyanga Massage",
    duration: 60,
    description: "Full body oil massage with warm herbal oils",
  },
  {
    id: "shirodhara",
    name: "Shirodhara",
    duration: 45,
    description: "Continuous pouring of warm oil on the forehead",
  },
  {
    id: "swedana",
    name: "Swedana",
    duration: 30,
    description: "Herbal steam therapy for detoxification",
  },
  {
    id: "nasya",
    name: "Nasya",
    duration: 30,
    description: "Nasal administration of medicated oils",
  },
  {
    id: "consultation",
    name: "Consultation",
    duration: 30,
    description: "Initial consultation and treatment planning",
  },
]

class AppointmentService {
  private storageKey = "ayursutra_appointments"

  getAppointments(): Appointment[] {
    if (typeof window === "undefined") return []

    try {
      const stored = localStorage.getItem(this.storageKey)
      return stored ? JSON.parse(stored) : this.getDefaultAppointments()
    } catch {
      return this.getDefaultAppointments()
    }
  }

  private getDefaultAppointments(): Appointment[] {
    const defaultAppointments: Appointment[] = [
      {
        id: "1",
        patientId: "patient1",
        patientName: "Priya Sharma",
        practitionerId: "practitioner1",
        practitionerName: "Dr. Ayurveda",
        therapyType: "Abhyanga Massage",
        date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // tomorrow
        time: "10:00",
        duration: 60,
        status: "scheduled",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        patientId: "patient2",
        patientName: "Raj Patel",
        practitionerId: "practitioner1",
        practitionerName: "Dr. Ayurveda",
        therapyType: "Shirodhara",
        date: new Date(Date.now() + 2 * 86400000).toISOString().split("T")[0], // day after tomorrow
        time: "14:00",
        duration: 45,
        status: "scheduled",
        createdAt: new Date().toISOString(),
      },
    ]

    this.saveAppointments(defaultAppointments)
    return defaultAppointments
  }

  saveAppointments(appointments: Appointment[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(this.storageKey, JSON.stringify(appointments))
  }

  bookAppointment(appointment: Omit<Appointment, "id" | "createdAt">): Appointment {
    const appointments = this.getAppointments()
    const newAppointment: Appointment = {
      ...appointment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    appointments.push(newAppointment)
    this.saveAppointments(appointments)
    return newAppointment
  }

  updateAppointment(id: string, updates: Partial<Appointment>): Appointment | null {
    const appointments = this.getAppointments()
    const index = appointments.findIndex((apt) => apt.id === id)

    if (index === -1) return null

    appointments[index] = { ...appointments[index], ...updates }
    this.saveAppointments(appointments)
    return appointments[index]
  }

  cancelAppointment(id: string): boolean {
    const appointments = this.getAppointments()
    const index = appointments.findIndex((apt) => apt.id === id)

    if (index === -1) return false

    appointments[index].status = "cancelled"
    this.saveAppointments(appointments)
    return true
  }

  getAppointmentsByUser(userId: string, role: "patient" | "practitioner"): Appointment[] {
    const appointments = this.getAppointments()
    return appointments.filter((apt) => (role === "patient" ? apt.patientId === userId : apt.practitionerId === userId))
  }

  getAppointmentsByDate(date: string): Appointment[] {
    const appointments = this.getAppointments()
    return appointments.filter((apt) => apt.date === date && apt.status !== "cancelled")
  }

  isTimeSlotAvailable(date: string, time: string, duration: number, excludeId?: string): boolean {
    const appointments = this.getAppointmentsByDate(date)
    const requestedStart = this.timeToMinutes(time)
    const requestedEnd = requestedStart + duration

    return !appointments.some((apt) => {
      if (excludeId && apt.id === excludeId) return false

      const aptStart = this.timeToMinutes(apt.time)
      const aptEnd = aptStart + apt.duration

      return requestedStart < aptEnd && requestedEnd > aptStart
    })
  }

  private timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(":").map(Number)
    return hours * 60 + minutes
  }

  getAvailableTimeSlots(date: string, duration: number): string[] {
    const slots: string[] = []
    const startHour = 9 // 9 AM
    const endHour = 18 // 6 PM
    const slotInterval = 30 // 30 minutes

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += slotInterval) {
        const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
        const timeInMinutes = hour * 60 + minute

        // Don't show slots that would end after closing time
        if (timeInMinutes + duration <= endHour * 60) {
          if (this.isTimeSlotAvailable(date, time, duration)) {
            slots.push(time)
          }
        }
      }
    }

    return slots
  }
}

export const appointmentService = new AppointmentService()
