"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CalendarProps {
  selectedDate: string | null
  onDateSelect: (date: string) => void
  appointments?: Array<{ date: string; count: number }>
}

export function Calendar({ selectedDate, onDateSelect, appointments = [] }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const today = new Date()
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const firstDayOfWeek = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1))
  }

  const formatDate = (day: number): string => {
    return `${year}-${(month + 1).toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
  }

  const getAppointmentCount = (date: string): number => {
    const appointment = appointments.find((apt) => apt.date === date)
    return appointment ? appointment.count : 0
  }

  const isPastDate = (day: number): boolean => {
    const date = new Date(year, month, day)
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  }

  const renderCalendarDays = () => {
    const days = []

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-10" />)
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = formatDate(day)
      const appointmentCount = getAppointmentCount(dateString)
      const isSelected = selectedDate === dateString
      const isPast = isPastDate(day)
      const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day

      days.push(
        <button
          key={day}
          onClick={() => !isPast && onDateSelect(dateString)}
          disabled={isPast}
          className={cn(
            "h-10 w-10 rounded-md text-sm font-medium transition-colors relative",
            "hover:bg-accent hover:text-accent-foreground",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
            isSelected && "bg-primary text-primary-foreground hover:bg-primary/90",
            isPast && "text-muted-foreground cursor-not-allowed opacity-50",
            isToday && !isSelected && "bg-accent text-accent-foreground",
          )}
        >
          {day}
          {appointmentCount > 0 && (
            <div className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
              {appointmentCount}
            </div>
          )}
        </button>,
      )
    }

    return days
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {monthNames[month]} {year}
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={goToPreviousMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={goToNextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1 mb-4">
          {dayNames.map((day) => (
            <div key={day} className="h-10 flex items-center justify-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">{renderCalendarDays()}</div>
      </CardContent>
    </Card>
  )
}
