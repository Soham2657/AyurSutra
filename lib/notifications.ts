export interface Notification {
  id: string
  userId: string
  type: "appointment_reminder" | "pre_procedure" | "post_procedure" | "feedback_request" | "general"
  title: string
  message: string
  appointmentId?: string
  isRead: boolean
  isImportant: boolean
  createdAt: string
  scheduledFor?: string // For scheduled notifications
  actionUrl?: string
}

export interface NotificationPreferences {
  userId: string
  appointmentReminders: boolean
  preProcedureAlerts: boolean
  postProcedureAlerts: boolean
  feedbackRequests: boolean
  generalUpdates: boolean
  reminderHours: number // Hours before appointment
  emailNotifications: boolean
  inAppNotifications: boolean
}

export const defaultPreferences: Omit<NotificationPreferences, "userId"> = {
  appointmentReminders: true,
  preProcedureAlerts: true,
  postProcedureAlerts: true,
  feedbackRequests: true,
  generalUpdates: true,
  reminderHours: 24,
  emailNotifications: false, // Email not implemented in prototype
  inAppNotifications: true,
}

class NotificationService {
  private notificationsKey = "ayursutra_notifications"
  private preferencesKey = "ayursutra_notification_preferences"

  getNotifications(): Notification[] {
    if (typeof window === "undefined") return []

    try {
      const stored = localStorage.getItem(this.notificationsKey)
      return stored ? JSON.parse(stored) : this.getDefaultNotifications()
    } catch {
      return this.getDefaultNotifications()
    }
  }

  private getDefaultNotifications(): Notification[] {
    const defaultNotifications: Notification[] = [
      {
        id: "1",
        userId: "patient1",
        type: "appointment_reminder",
        title: "Upcoming Appointment",
        message: "You have an Abhyanga Massage session tomorrow at 10:00 AM. Please arrive 15 minutes early.",
        appointmentId: "1",
        isRead: false,
        isImportant: true,
        createdAt: new Date().toISOString(),
        actionUrl: "/schedule",
      },
      {
        id: "2",
        userId: "patient1",
        type: "pre_procedure",
        title: "Pre-Session Preparation",
        message:
          "For your Abhyanga session: Avoid heavy meals 2 hours before. Wear comfortable, loose clothing. Stay hydrated.",
        appointmentId: "1",
        isRead: false,
        isImportant: false,
        createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
      },
      {
        id: "3",
        userId: "practitioner1",
        type: "feedback_request",
        title: "Patient Feedback Available",
        message: "Priya Sharma has submitted feedback for her recent Abhyanga session. View her progress and comments.",
        isRead: false,
        isImportant: false,
        createdAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
        actionUrl: "/feedback",
      },
      {
        id: "4",
        userId: "patient1",
        type: "post_procedure",
        title: "Post-Session Care",
        message: "After your Shirodhara session: Rest for 30 minutes, drink warm water, avoid cold foods for 24 hours.",
        appointmentId: "2",
        isRead: true,
        isImportant: false,
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      },
    ]

    this.saveNotifications(defaultNotifications)
    return defaultNotifications
  }

  saveNotifications(notifications: Notification[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(this.notificationsKey, JSON.stringify(notifications))
  }

  createNotification(notification: Omit<Notification, "id" | "createdAt">): Notification {
    const notifications = this.getNotifications()
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    notifications.unshift(newNotification)
    this.saveNotifications(notifications)
    return newNotification
  }

  getNotificationsByUser(userId: string): Notification[] {
    const notifications = this.getNotifications()
    return notifications
      .filter((notification) => notification.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  getUnreadCount(userId: string): number {
    const notifications = this.getNotificationsByUser(userId)
    return notifications.filter((n) => !n.isRead).length
  }

  markAsRead(notificationId: string): void {
    const notifications = this.getNotifications()
    const index = notifications.findIndex((n) => n.id === notificationId)
    if (index !== -1) {
      notifications[index].isRead = true
      this.saveNotifications(notifications)
    }
  }

  markAllAsRead(userId: string): void {
    const notifications = this.getNotifications()
    const updated = notifications.map((n) => (n.userId === userId ? { ...n, isRead: true } : n))
    this.saveNotifications(updated)
  }

  deleteNotification(notificationId: string): void {
    const notifications = this.getNotifications()
    const filtered = notifications.filter((n) => n.id !== notificationId)
    this.saveNotifications(filtered)
  }

  // Notification Preferences
  getPreferences(userId: string): NotificationPreferences {
    if (typeof window === "undefined") {
      return { userId, ...defaultPreferences }
    }

    try {
      const stored = localStorage.getItem(this.preferencesKey)
      const allPreferences = stored ? JSON.parse(stored) : {}
      return allPreferences[userId] || { userId, ...defaultPreferences }
    } catch {
      return { userId, ...defaultPreferences }
    }
  }

  savePreferences(preferences: NotificationPreferences): void {
    if (typeof window === "undefined") return

    try {
      const stored = localStorage.getItem(this.preferencesKey)
      const allPreferences = stored ? JSON.parse(stored) : {}
      allPreferences[preferences.userId] = preferences
      localStorage.setItem(this.preferencesKey, JSON.stringify(allPreferences))
    } catch (error) {
      console.error("Error saving notification preferences:", error)
    }
  }

  // Generate automatic notifications based on appointments
  generateAppointmentNotifications(appointment: any, userId: string): void {
    const preferences = this.getPreferences(userId)
    const appointmentDate = new Date(`${appointment.date}T${appointment.time}`)
    const now = new Date()

    // Appointment reminder
    if (preferences.appointmentReminders) {
      const reminderTime = new Date(appointmentDate.getTime() - preferences.reminderHours * 60 * 60 * 1000)
      if (reminderTime > now) {
        this.createNotification({
          userId,
          type: "appointment_reminder",
          title: "Upcoming Appointment",
          message: `You have a ${appointment.therapyType} session on ${appointmentDate.toLocaleDateString()} at ${appointment.time}. Please arrive 15 minutes early.`,
          appointmentId: appointment.id,
          isRead: false,
          isImportant: true,
          scheduledFor: reminderTime.toISOString(),
          actionUrl: "/schedule",
        })
      }
    }

    // Pre-procedure alerts
    if (preferences.preProcedureAlerts) {
      const preProcedureAdvice = this.getPreProcedureAdvice(appointment.therapyType)
      this.createNotification({
        userId,
        type: "pre_procedure",
        title: "Pre-Session Preparation",
        message: preProcedureAdvice,
        appointmentId: appointment.id,
        isRead: false,
        isImportant: false,
      })
    }
  }

  generatePostProcedureNotification(appointment: any, userId: string): void {
    const preferences = this.getPreferences(userId)

    if (preferences.postProcedureAlerts) {
      const postProcedureAdvice = this.getPostProcedureAdvice(appointment.therapyType)
      this.createNotification({
        userId,
        type: "post_procedure",
        title: "Post-Session Care",
        message: postProcedureAdvice,
        appointmentId: appointment.id,
        isRead: false,
        isImportant: false,
      })
    }

    // Feedback request
    if (preferences.feedbackRequests) {
      setTimeout(() => {
        this.createNotification({
          userId,
          type: "feedback_request",
          title: "Share Your Experience",
          message: `How was your ${appointment.therapyType} session? Your feedback helps us improve your treatment.`,
          appointmentId: appointment.id,
          isRead: false,
          isImportant: false,
          actionUrl: "/feedback",
        })
      }, 2000) // Delay for demo purposes
    }
  }

  private getPreProcedureAdvice(therapyType: string): string {
    const advice = {
      "Abhyanga Massage":
        "Avoid heavy meals 2 hours before. Wear comfortable, loose clothing. Stay hydrated throughout the day.",
      Shirodhara: "Avoid caffeine 4 hours before. Come with clean hair. Wear old clothes as oil may stain.",
      Swedana: "Stay well-hydrated. Avoid alcohol 24 hours before. Inform us of any heart conditions.",
      Nasya: "Avoid cold foods and drinks. Come with an empty stomach (2 hours after meals).",
      Consultation:
        "Bring any medical reports. List current medications. Prepare questions about your health concerns.",
    }
    return advice[therapyType as keyof typeof advice] || "Please arrive 15 minutes early and stay hydrated."
  }

  private getPostProcedureAdvice(therapyType: string): string {
    const advice = {
      "Abhyanga Massage":
        "Rest for 30 minutes. Take a warm shower after 2 hours. Drink warm water and avoid cold foods.",
      Shirodhara:
        "Rest in a quiet place for 1 hour. Avoid washing hair for 6 hours. Keep head covered when going outside.",
      Swedana: "Cool down gradually. Drink plenty of water. Avoid cold showers for 2 hours.",
      Nasya: "Avoid cold air and foods. Rest for 30 minutes. Gentle breathing exercises are beneficial.",
      Consultation: "Follow the prescribed routine. Schedule your next appointment. Contact us with any questions.",
    }
    return (
      advice[therapyType as keyof typeof advice] ||
      "Rest well and stay hydrated. Follow any specific instructions given."
    )
  }
}

export const notificationService = new NotificationService()
