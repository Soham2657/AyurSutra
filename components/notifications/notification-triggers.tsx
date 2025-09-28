"use client"

import { useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { notificationService } from "@/lib/notification-service"

export function NotificationTriggers() {
  const { user } = useAuth()

  useEffect(() => {
    if (!user) return

    const setupDemoNotifications = () => {
      const existingNotifications = notificationService.getUserNotifications(user.id)

      if (existingNotifications.length === 0) {
        // Welcome notification
        notificationService.createNotification({
          userId: user.id,
          type: "system_message",
          title: "Welcome to AyurSutra!",
          message: "Your wellness journey begins here. Explore our Ayurvedic treatments and book your first session.",
          actionUrl: "/centers",
        })

        // Appointment reminder (demo)
        setTimeout(() => {
          notificationService.createAppointmentReminder(user.id, {
            id: "demo-1",
            treatment: "Abhyanga Massage",
            time: "10:00 AM",
            date: "Tomorrow",
          })
        }, 2000)

        // Wellness update (demo)
        setTimeout(() => {
          notificationService.createWellnessUpdate(
            user.id,
            "Your wellness score has improved by 15% this week! Keep up the great progress.",
          )
        }, 5000)

        if (user.role === "patient") {
          // Feedback request for patients
          setTimeout(() => {
            notificationService.createFeedbackRequest(user.id, {
              id: "demo-session-1",
              treatment: "Shirodhara Therapy",
            })
          }, 8000)
        }
      }
    }

    const timer = setTimeout(setupDemoNotifications, 1000)
    return () => clearTimeout(timer)
  }, [user])

  // This component doesn't render anything
  return null
}
