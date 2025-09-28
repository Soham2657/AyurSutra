"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { notificationService, type NotificationData } from "@/lib/notification-service"
import { Bell, Check, Trash2, Calendar, Star, Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

export function NotificationCenter() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<NotificationData[]>([])
  const [filter, setFilter] = useState<"all" | "unread">("all")

  useEffect(() => {
    if (user) {
      loadNotifications()
    }
  }, [user])

  const loadNotifications = () => {
    if (!user) return
    const userNotifications = notificationService.getUserNotifications(user.id)
    setNotifications(userNotifications)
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

  const handleDelete = (notificationId: string) => {
    notificationService.deleteNotification(notificationId)
    loadNotifications()
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "appointment_reminder":
      case "appointment_confirmed":
      case "appointment_cancelled":
        return <Calendar className="h-4 w-4 text-primary" />
      case "feedback_request":
      case "feedback_received":
        return <Star className="h-4 w-4 text-accent" />
      case "wellness_update":
        return <Heart className="h-4 w-4 text-green-600" />
      default:
        return <Bell className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "appointment_reminder":
      case "appointment_confirmed":
        return "border-l-primary bg-primary/5"
      case "feedback_request":
      case "feedback_received":
        return "border-l-accent bg-accent/5"
      case "wellness_update":
        return "border-l-green-500 bg-green-50 dark:bg-green-950"
      case "appointment_cancelled":
        return "border-l-destructive bg-destructive/5"
      default:
        return "border-l-muted-foreground bg-muted/5"
    }
  }

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const filteredNotifications = notifications.filter((n) => filter === "all" || (filter === "unread" && !n.read))

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Notification Center</h3>
          <p className="text-sm text-muted-foreground">Stay updated with your appointments and wellness journey</p>
        </div>
        {unreadCount > 0 && (
          <Button onClick={handleMarkAllAsRead} variant="outline" size="sm">
            <Check className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
        )}
      </div>

      <Tabs value={filter} onValueChange={(value) => setFilter(value as "all" | "unread")}>
        <TabsList>
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            All ({notifications.length})
          </TabsTrigger>
          <TabsTrigger value="unread" className="flex items-center gap-2">
            <Badge className="ml-1 h-5 w-5 flex items-center justify-center p-0 text-xs">{unreadCount}</Badge>
            Unread
          </TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium text-muted-foreground mb-2">
                    {filter === "unread" ? "No unread notifications" : "No notifications yet"}
                  </h3>
                  <p className="text-sm text-muted-foreground text-center">
                    {filter === "unread"
                      ? "All caught up! Check back later for updates."
                      : "Notifications about appointments and wellness updates will appear here."}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={cn(
                    "transition-all duration-200 border-l-4",
                    getNotificationColor(notification.type),
                    !notification.read && "shadow-md",
                  )}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mt-1">
                          <h4 className={cn("font-medium text-sm", !notification.read && "font-semibold")}>
                            {notification.title}
                          </h4>
                          {!notification.read && <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />}
                        </div>

                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{notification.message}</p>

                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-muted-foreground">{formatTimeAgo(notification.timestamp)}</span>

                          <div className="flex items-center gap-1">
                            {notification.actionUrl && (
                              <Link href={notification.actionUrl}>
                                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                                  View
                                </Button>
                              </Link>
                            )}

                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleMarkAsRead(notification.id)}
                                className="h-7 px-2 text-xs hover:bg-primary/10"
                              >
                                <Check className="h-3 w-3" />
                              </Button>
                            )}

                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(notification.id)}
                              className="h-7 px-2 text-xs hover:bg-destructive/10 hover:text-destructive"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
