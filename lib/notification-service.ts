export interface NotificationData {
  id: string
  userId: string
  type:
    | "appointment_reminder"
    | "feedback_request"
    | "feedback_received"
    | "appointment_confirmed"
    | "appointment_cancelled"
    | "wellness_update"
    | "system_message"
  title: string
  message: string
  timestamp: string
  read: boolean
  actionUrl?: string
  metadata?: Record<string, any>
}

class NotificationService {
  private storageKey = "ayursutra_notifications"

  private getNotifications(): NotificationData[] {
    try {
      const stored = localStorage.getItem(this.storageKey)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  private saveNotifications(notifications: NotificationData[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(notifications))
    } catch (error) {
      console.error("[v0] Error saving notifications:", error)
    }
  }

  createNotification(data: Omit<NotificationData, "id" | "timestamp" | "read">): NotificationData {
    const notification: NotificationData = {
      ...data,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      read: false,
    }

    const notifications = this.getNotifications()
    notifications.unshift(notification)

    // Keep only last 100 notifications per user
    const userNotifications = notifications.filter((n) => n.userId === data.userId)
    if (userNotifications.length > 100) {
      const toRemove = userNotifications.slice(100)
      const filtered = notifications.filter((n) => !toRemove.some((r) => r.id === n.id))
      this.saveNotifications(filtered)
    } else {
      this.saveNotifications(notifications)
    }

    return notification
  }

  getUserNotifications(userId: string): NotificationData[] {
    return this.getNotifications()
      .filter((n) => n.userId === userId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  }

  getUnreadCount(userId: string): number {
    return this.getNotifications().filter((n) => n.userId === userId && !n.read).length
  }

  markAsRead(notificationId: string): void {
    const notifications = this.getNotifications()
    const notification = notifications.find((n) => n.id === notificationId)
    if (notification) {
      notification.read = true
      this.saveNotifications(notifications)
    }
  }

  markAllAsRead(userId: string): void {
    const notifications = this.getNotifications()
    notifications.forEach((n) => {
      if (n.userId === userId) {
        n.read = true
      }
    })
    this.saveNotifications(notifications)
  }

  deleteNotification(notificationId: string): void {
    const notifications = this.getNotifications()
    const filtered = notifications.filter((n) => n.id !== notificationId)
    this.saveNotifications(filtered)
  }

  // Specific notification creators
  createAppointmentReminder(userId: string, appointmentDetails: any): NotificationData {
    return this.createNotification({
      userId,
      type: "appointment_reminder",
      title: "Appointment Reminder",
      message: `Your ${appointmentDetails.treatment} appointment is tomorrow at ${appointmentDetails.time}`,
      actionUrl: "/schedule",
      metadata: { appointmentId: appointmentDetails.id },
    })
  }

  createFeedbackRequest(userId: string, sessionDetails: any): NotificationData {
    return this.createNotification({
      userId,
      type: "feedback_request",
      title: "Session Feedback Request",
      message: `Please share your experience from your recent ${sessionDetails.treatment} session`,
      actionUrl: "/submit-feedback",
      metadata: { sessionId: sessionDetails.id },
    })
  }

  createFeedbackReceived(practitionerId: string, patientName: string, rating: number): NotificationData {
    return this.createNotification({
      userId: practitionerId,
      type: "feedback_received",
      title: "New Patient Feedback",
      message: `${patientName} left a ${rating}/5 star review for their session`,
      actionUrl: "/practitioner-dashboard",
      metadata: { patientName, rating },
    })
  }

  createAppointmentConfirmed(userId: string, appointmentDetails: any): NotificationData {
    return this.createNotification({
      userId,
      type: "appointment_confirmed",
      title: "Appointment Confirmed",
      message: `Your ${appointmentDetails.treatment} appointment on ${appointmentDetails.date} at ${appointmentDetails.time} has been confirmed`,
      actionUrl: "/schedule",
      metadata: { appointmentId: appointmentDetails.id },
    })
  }

  createWellnessUpdate(userId: string, message: string): NotificationData {
    return this.createNotification({
      userId,
      type: "wellness_update",
      title: "Wellness Progress Update",
      message,
      actionUrl: "/wellness",
    })
  }
}

export const notificationService = new NotificationService()
