"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/use-auth"
import { notificationService, type Notification } from "@/lib/notifications"
import { Bell, Check, X, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

export function NotificationBell() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (user) {
      loadNotifications()
      // Set up polling for new notifications
      const interval = setInterval(loadNotifications, 30000) // Check every 30 seconds
      return () => clearInterval(interval)
    }
  }, [user])

  const loadNotifications = () => {
    if (!user) return

    const userNotifications = notificationService.getNotificationsByUser(user.id)
    setNotifications(userNotifications.slice(0, 5)) // Show only recent 5
    setUnreadCount(notificationService.getUnreadCount(user.id))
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

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "appointment_reminder":
        return "📅"
      case "pre_procedure":
        return "📋"
      case "post_procedure":
        return "💡"
      case "feedback_request":
        return "⭐"
      default:
        return "🔔"
    }
  }

  if (!user) return null

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative hover:bg-primary/10 hover:text-primary transition-colors">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent text-accent-foreground animate-pulse">
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 border-primary/20 leaf-shadow">
        <div className="flex items-center justify-between p-4">
          <DropdownMenuLabel className="p-0 font-semibold text-primary">Notifications</DropdownMenuLabel>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMarkAllAsRead}
                className="hover:bg-primary/10 hover:text-primary"
              >
                <Check className="h-4 w-4" />
              </Button>
            )}
            <Link href="/notifications">
              <Button variant="ghost" size="sm" className="hover:bg-accent/10 hover:text-accent">
                <Settings className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
        <DropdownMenuSeparator className="bg-primary/10" />

        {notifications.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            <Bell className="h-8 w-8 mx-auto mb-2 opacity-50 text-primary/30" />
            <p className="text-sm">No notifications</p>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className={cn(
                  "flex items-start gap-3 p-4 cursor-pointer hover:bg-primary/5 transition-colors",
                  !notification.isRead && "bg-accent/10 border-l-2 border-l-accent",
                )}
                onClick={() => {
                  if (!notification.isRead) {
                    handleMarkAsRead(notification.id)
                  }
                  if (notification.actionUrl) {
                    setIsOpen(false)
                  }
                }}
              >
                <div className="flex-shrink-0 text-lg">{getNotificationIcon(notification.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <h4
                      className={cn(
                        "text-sm font-medium truncate",
                        notification.isImportant && "text-primary font-semibold",
                      )}
                    >
                      {notification.title}
                    </h4>
                    <div className="flex items-center gap-1 ml-2">
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatTimeAgo(notification.createdAt)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteNotification(notification.id)
                        }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{notification.message}</p>
                  {!notification.isRead && <div className="w-2 h-2 bg-accent rounded-full mt-2 animate-pulse" />}
                </div>
              </DropdownMenuItem>
            ))}
          </div>
        )}

        <DropdownMenuSeparator className="bg-primary/10" />
        <div className="p-2">
          <Link href="/notifications">
            <Button variant="ghost" className="w-full text-sm hover:bg-primary/10 hover:text-primary">
              View All Notifications
            </Button>
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
