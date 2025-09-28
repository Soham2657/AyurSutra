import { PractitionerNotifications } from "@/components/notifications/practitioner-notifications"
import { LeafIcon } from "@/components/ui/leaf-icon"

export default function PractitionerNotificationsPage() {
  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-green-600 rounded-full">
            <LeafIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-green-800 dark:text-green-200">Practitioner Dashboard</h1>
        </div>
        <p className="text-muted-foreground">Manage appointment requests and patient notifications in real-time.</p>
      </div>

      <PractitionerNotifications />
    </div>
  )
}
