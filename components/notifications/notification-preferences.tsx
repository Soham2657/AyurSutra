"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/hooks/use-auth"
import { notificationService, type NotificationPreferences } from "@/lib/notifications"
import { Save, Bell } from "lucide-react"

export function NotificationPreferencesComponent() {
  const { user } = useAuth()
  const [preferences, setPreferences] = useState<NotificationPreferences | null>(null)
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (user) {
      const userPreferences = notificationService.getPreferences(user.id)
      setPreferences(userPreferences)
    }
  }, [user])

  const handleSave = async () => {
    if (!preferences || !user) return

    setLoading(true)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500))
      notificationService.savePreferences(preferences)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setLoading(false)
    }
  }

  const updatePreference = <K extends keyof NotificationPreferences>(key: K, value: NotificationPreferences[K]) => {
    if (preferences) {
      setPreferences({ ...preferences, [key]: value })
    }
  }

  if (!user || !preferences) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Bell className="h-12 w-12 text-muted-foreground animate-pulse" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
        <CardDescription>
          Customize how and when you receive notifications about your appointments and treatments
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Notification Types */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Notification Types</h3>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Appointment Reminders</Label>
              <p className="text-sm text-muted-foreground">Get notified about upcoming appointments</p>
            </div>
            <Switch
              checked={preferences.appointmentReminders}
              onCheckedChange={(checked) => updatePreference("appointmentReminders", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Pre-Procedure Alerts</Label>
              <p className="text-sm text-muted-foreground">Preparation instructions before your sessions</p>
            </div>
            <Switch
              checked={preferences.preProcedureAlerts}
              onCheckedChange={(checked) => updatePreference("preProcedureAlerts", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Post-Procedure Alerts</Label>
              <p className="text-sm text-muted-foreground">Care instructions after your sessions</p>
            </div>
            <Switch
              checked={preferences.postProcedureAlerts}
              onCheckedChange={(checked) => updatePreference("postProcedureAlerts", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Feedback Requests</Label>
              <p className="text-sm text-muted-foreground">Reminders to share your session experience</p>
            </div>
            <Switch
              checked={preferences.feedbackRequests}
              onCheckedChange={(checked) => updatePreference("feedbackRequests", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">General Updates</Label>
              <p className="text-sm text-muted-foreground">News and updates about AyurSutra services</p>
            </div>
            <Switch
              checked={preferences.generalUpdates}
              onCheckedChange={(checked) => updatePreference("generalUpdates", checked)}
            />
          </div>
        </div>

        {/* Timing Preferences */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Timing Preferences</h3>

          <div className="space-y-2">
            <Label>Appointment Reminder Timing</Label>
            <Select
              value={preferences.reminderHours.toString()}
              onValueChange={(value) => updatePreference("reminderHours", Number.parseInt(value))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 hour before</SelectItem>
                <SelectItem value="2">2 hours before</SelectItem>
                <SelectItem value="4">4 hours before</SelectItem>
                <SelectItem value="12">12 hours before</SelectItem>
                <SelectItem value="24">24 hours before</SelectItem>
                <SelectItem value="48">48 hours before</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Delivery Methods */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Delivery Methods</h3>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">In-App Notifications</Label>
              <p className="text-sm text-muted-foreground">Show notifications within the AyurSutra app</p>
            </div>
            <Switch
              checked={preferences.inAppNotifications}
              onCheckedChange={(checked) => updatePreference("inAppNotifications", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Send notifications to your email address (Coming Soon)</p>
            </div>
            <Switch
              checked={preferences.emailNotifications}
              onCheckedChange={(checked) => updatePreference("emailNotifications", checked)}
              disabled
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4">
          <Button onClick={handleSave} disabled={loading}>
            {loading ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving...
              </>
            ) : saved ? (
              <>
                <Save className="mr-2 h-4 w-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Preferences
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
