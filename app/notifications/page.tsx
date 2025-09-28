"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NotificationPreferencesComponent } from "@/components/notifications/notification-preferences"
import { notificationService, type Notification } from "@/lib/notifications"
import { Leaf, ArrowLeft, Bell, Check, Trash2, Calendar, MessageSquare, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function NotificationsPage() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadNotifications()
    }
  }, [user])

  const loadNotifications = () => {
    if (!user) return

    setLoading(true)
    try {
      const userNotifications = notificationService.getNotificationsByUser(user.id)
      setNotifications(userNotifications)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = (notificationId: string) => {
    notificationService.markAsRead(notificationId)
    loadNotifications()
  }

  const handleMarkAllAsRead = () => {
    if (user) {
      notificationService.markAllAsRead(user.id)
      loadNotifications()
    }
  }

  const handleDeleteNotification = (notificationId: string) => {
    notificationService.deleteNotification(notificationId)
    loadNotifications()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffInDays === 0) {
      return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    } else if (diffInDays === 1) {
      return "Yesterday"
    } else if (diffInDays < 7) {
      return date.toLocaleDateString("en-US", { weekday: "long" })
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "appointment_reminder":
        return <Calendar className="h-5 w-5 text-blue-600" />
      case "pre_procedure":
        return <AlertCircle className="h-5 w-5 text-orange-600" />
      case "post_procedure":
        return <AlertCircle className="h-5 w-5 text-green-600" />
      case "feedback_request":
        return <MessageSquare className="h-5 w-5 text-purple-600" />
      default:
        return <Bell className="h-5 w-5 text-gray-600" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "appointment_reminder":
        return "Appointment"
      case "pre_procedure":
        return "Pre-Session"
      case "post_procedure":
        return "Post-Session"
      case "feedback_request":
        return "Feedback"
      default:
        return "General"
    }
  }

  const unreadNotifications = notifications.filter((n) => !n.isRead)
  const readNotifications = notifications.filter((n) => n.isRead)

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Leaf className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Please sign in to access notifications</p>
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
          <h2 className="text-3xl font-serif text-foreground mb-2">Notifications</h2>
          <p className="text-muted-foreground">Stay updated with your appointments, treatments, and wellness journey</p>
        </div>

        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
              {unreadNotifications.length > 0 && (
                <Badge className="ml-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {unreadNotifications.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-6">
            {/* Actions */}
            {unreadNotifications.length > 0 && (
              <div className="flex justify-end">
                <Button variant="outline" onClick={handleMarkAllAsRead}>
                  <Check className="h-4 w-4 mr-2" />
                  Mark All as Read
                </Button>
              </div>
            )}

            {loading ? (
              <Card>
                <CardContent className="flex items-center justify-center py-12">
                  <Bell className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
                  <p className="text-muted-foreground">Loading notifications...</p>
                </CardContent>
              </Card>
            ) : notifications.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Bell className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-muted-foreground mb-2">No notifications</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    You're all caught up! Notifications will appear here when you have updates.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Unread Notifications */}
                {unreadNotifications.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Unread ({unreadNotifications.length})</h3>
                    <div className="space-y-3">
                      {unreadNotifications.map((notification) => (
                        <Card key={notification.id} className="border-l-4 border-l-primary">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-4">
                              <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h4 className="font-medium text-foreground">{notification.title}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                      <Badge variant="secondary" className="text-xs">
                                        {getTypeLabel(notification.type)}
                                      </Badge>
                                      <span className="text-xs text-muted-foreground">
                                        {formatDate(notification.createdAt)}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="sm" onClick={() => handleMarkAsRead(notification.id)}>
                                      <Check className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleDeleteNotification(notification.id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                                <p className="text-sm text-muted-foreground">{notification.message}</p>
                                {notification.actionUrl && (
                                  <Link href={notification.actionUrl}>
                                    <Button variant="link" className="p-0 h-auto mt-2">
                                      View Details →
                                    </Button>
                                  </Link>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Read Notifications */}
                {readNotifications.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Earlier</h3>
                    <div className="space-y-3">
                      {readNotifications.map((notification) => (
                        <Card key={notification.id} className="opacity-75">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-4">
                              <div className="flex-shrink-0 mt-1 opacity-60">
                                {getNotificationIcon(notification.type)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h4 className="font-medium text-muted-foreground">{notification.title}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                      <Badge variant="outline" className="text-xs">
                                        {getTypeLabel(notification.type)}
                                      </Badge>
                                      <span className="text-xs text-muted-foreground">
                                        {formatDate(notification.createdAt)}
                                      </span>
                                    </div>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDeleteNotification(notification.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                                <p className="text-sm text-muted-foreground">{notification.message}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="preferences">
            <NotificationPreferencesComponent />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
