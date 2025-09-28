import { AiChat } from "@/components/ai-assistant/ai-chat"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LeafIcon } from "@/components/ui/leaf-icon"

export default function AiAssistantPage() {
  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-green-600 rounded-full">
            <LeafIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-green-800 dark:text-green-200">AI Assistant</h1>
        </div>
        <p className="text-muted-foreground">
          Chat with our AI assistant to book appointments, get treatment information, and receive personalized wellness
          guidance.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <AiChat />
        </div>

        <div className="space-y-4">
          <Card className="border-green-200 dark:border-green-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-green-800 dark:text-green-200">What I Can Help With</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-sm">Appointment Booking</p>
                  <p className="text-xs text-muted-foreground">Schedule sessions with practitioners</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-sm">Treatment Information</p>
                  <p className="text-xs text-muted-foreground">Learn about Panchakarma therapies</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-sm">Availability Check</p>
                  <p className="text-xs text-muted-foreground">Find open time slots</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-medium text-sm">Practitioner Notifications</p>
                  <p className="text-xs text-muted-foreground">Send requests directly to staff</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 dark:border-green-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-green-800 dark:text-green-200">Quick Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">• Use natural language to describe what you need</p>
              <p className="text-sm text-muted-foreground">• Mention specific treatments or practitioners</p>
              <p className="text-sm text-muted-foreground">• Include preferred dates and times</p>
              <p className="text-sm text-muted-foreground">• Ask about treatment benefits and preparation</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
