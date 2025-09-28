"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bell, Calendar, MessageSquare, User, Clock, Check, X } from "lucide-react"
import { LeafIcon } from "@/components/ui/leaf-icon"

interface Notification {
  id: string
  type: string
  message: string
  timestamp: string
  patientName: string
  details: string
  read: boolean
  appointmentId?: string
}

export function PractitionerNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    loadNotifications()
    // Poll for new notifications every 30 seconds
    const interval = setInterval(loadNotifications, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadNotifications = () => {
    try {
      const stored = localStorage.getItem("practitioner_notifications")
      if (stored) {
        const parsedNotifications = JSON.parse(stored)
        setNotifications(parsedNotifications)
        setUnreadCount(parsedNotifications.filter((n: Notification) => !n.read).length)
      }
    } catch (error) {
      console.error("[v0] Error loading notifications:", error)
    }
  }

  const markAsRead = (notificationId: string) => {
    try {
      const updatedNotifications = notifications.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
      setNotifications(updatedNotifications)
      localStorage.setItem("practitioner_notifications", JSON.stringify(updatedNotifications))
      setUnreadCount(updatedNotifications.filter((n) => !n.read).length)
    } catch (error) {
      console.error("[v0] Error marking notification as read:", error)
    }
  }

  const markAllAsRead = () => {
    try {
      const updatedNotifications = notifications.map((n) => ({ ...n, read: true }))
      setNotifications(updatedNotifications)
      localStorage.setItem("practitioner_notifications", JSON.stringify(updatedNotifications))
      setUnreadCount(0)
    } catch (error) {
      console.error("[v0] Error marking all notifications as read:", error)
    }
  }

  const deleteNotification = (notificationId: string) => {
    try {
      const updatedNotifications = notifications.filter((n) => n.id !== notificationId)
      setNotifications(updatedNotifications)
      localStorage.setItem("practitioner_notifications", JSON.stringify(updatedNotifications))
      setUnreadCount(updatedNotifications.filter((n) => !n.read).length)
    } catch (error) {
      console.error("[v0] Error deleting notification:", error)
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "appointment_request":
      case "appointment_booked":
        return <Calendar className="h-4 w-4" />
      case "feedback_received":
        return <MessageSquare className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "appointment_request":
      case "appointment_booked":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "feedback_received":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) {
      return "Just now"
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto border-green-200 dark:border-green-800">
      <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <LeafIcon className="h-5 w-5" />
            Practitioner Notifications
            {unreadCount > 0 && (
              <Badge variant="secondary" className="bg-white/20 text-white">
                {unreadCount} new
              </Badge>
            )}
          </CardTitle>
          {unreadCount > 0 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={markAllAsRead}
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            >
              <Check className="h-4 w-4 mr-1" />
              Mark all read
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <ScrollArea className="h-[500px]">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Bell className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No notifications</h3>
              <p className="text-sm text-muted-foreground">You'll see appointment requests and patient feedback here</p>
            </div>
          ) : (
            <div className="divide-y divide-green-100 dark:divide-green-800">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-green-50 dark:hover:bg-green-950/50 transition-colors ${
                    !notification.read ? "bg-green-50/50 dark:bg-green-950/30 border-l-4 border-l-green-500" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p
                            className={`text-sm font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                          >
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <User className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{notification.patientName}</span>
                            <Clock className="h-3 w-3 text-muted-foreground ml-2" />
                            <span className="text-xs text-muted-foreground">
                              {formatTimestamp(notification.timestamp)}
                            </span>
                          </div>
                          {notification.details && (
                            <p className="text-xs text-muted-foreground mt-1">{notification.details}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          {!notification.read && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                              className="h-8 w-8 p-0 hover:bg-green-100 dark:hover:bg-green-900"
                            >
                              <Check className="h-3 w-3" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteNotification(notification.id)}
                            className="h-8 w-8 p-0 hover:bg-red-100 dark:hover:bg-red-900 text-red-600"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
