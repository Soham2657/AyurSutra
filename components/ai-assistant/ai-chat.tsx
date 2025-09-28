"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Bot, User, Calendar, Clock, MapPin, ArrowLeft, Home } from "lucide-react"
import { LeafIcon } from "@/components/ui/leaf-icon"
import Link from "next/link"

interface Message {
  id: string
  content: string
  sender: "user" | "assistant"
  timestamp: Date
}

interface AppointmentRequest {
  type: string
  date?: string
  time?: string
  practitioner?: string
  treatment?: string
}

const predefinedResponses = {
  greeting: [
    "Hello! I'm your AyurSutra assistant. I can help you book appointments, check availability, and answer questions about our Panchakarma treatments.",
    "Welcome to AyurSutra! How can I assist you with your wellness journey today?",
    "Namaste! I'm here to help you with appointments and treatment information.",
  ],
  appointment: [
    "I'd be happy to help you book an appointment! What type of treatment are you interested in?",
    "Let me help you schedule your session. Which practitioner would you prefer?",
    "I can check availability for you. What date and time works best?",
  ],
  availability: [
    "Let me check our availability for you. We have slots available this week.",
    "Our practitioners are available Monday through Saturday, 9 AM to 6 PM.",
    "I can see several time slots available. Would you prefer morning or afternoon?",
  ],
  treatments: [
    "We offer various Panchakarma treatments including Abhyanga, Shirodhara, Udvartana, and Nasya.",
    "Our signature treatments focus on detoxification and rejuvenation through traditional Ayurvedic methods.",
    "Each treatment is customized based on your dosha and health goals.",
  ],
  confirmation: [
    "Perfect! I've noted your appointment request and will notify the practitioner.",
    "Your appointment request has been submitted. The practitioner will confirm shortly.",
    "Great! I've sent your booking details to the practitioner for confirmation.",
  ],
}

export function AiChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: predefinedResponses.greeting[0],
      sender: "assistant",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getResponse = (userMessage: string): { response: string; appointmentData?: AppointmentRequest } => {
    const message = userMessage.toLowerCase()

    // Check for appointment-related keywords
    if (message.includes("book") || message.includes("appointment") || message.includes("schedule")) {
      const appointmentData: AppointmentRequest = { type: "booking" }

      // Extract potential date/time information
      if (message.includes("tomorrow")) appointmentData.date = "tomorrow"
      if (message.includes("monday")) appointmentData.date = "monday"
      if (message.includes("tuesday")) appointmentData.date = "tuesday"
      if (message.includes("morning")) appointmentData.time = "morning"
      if (message.includes("afternoon")) appointmentData.time = "afternoon"
      if (message.includes("abhyanga")) appointmentData.treatment = "abhyanga"
      if (message.includes("shirodhara")) appointmentData.treatment = "shirodhara"

      return {
        response: predefinedResponses.appointment[Math.floor(Math.random() * predefinedResponses.appointment.length)],
        appointmentData,
      }
    }

    if (message.includes("available") || message.includes("availability") || message.includes("time")) {
      return {
        response: predefinedResponses.availability[Math.floor(Math.random() * predefinedResponses.availability.length)],
      }
    }

    if (message.includes("treatment") || message.includes("therapy") || message.includes("panchakarma")) {
      return {
        response: predefinedResponses.treatments[Math.floor(Math.random() * predefinedResponses.treatments.length)],
      }
    }

    if (message.includes("confirm") || message.includes("yes") || message.includes("book it")) {
      // Send notification to practitioner
      sendNotificationToPractitioner({
        type: "appointment_request",
        message: "New appointment request from patient",
        timestamp: new Date().toISOString(),
        patientName: "Current Patient",
        details: userMessage,
      })

      return {
        response: predefinedResponses.confirmation[Math.floor(Math.random() * predefinedResponses.confirmation.length)],
      }
    }

    if (message.includes("hello") || message.includes("hi") || message.includes("namaste")) {
      return { response: predefinedResponses.greeting[Math.floor(Math.random() * predefinedResponses.greeting.length)] }
    }

    // Default response
    return {
      response:
        "I can help you with booking appointments, checking availability, and information about our Panchakarma treatments. What would you like to know?",
    }
  }

  const sendNotificationToPractitioner = (notification: any) => {
    try {
      const existingNotifications = JSON.parse(localStorage.getItem("practitioner_notifications") || "[]")
      const newNotification = {
        id: Date.now().toString(),
        ...notification,
        read: false,
      }
      existingNotifications.unshift(newNotification)
      localStorage.setItem("practitioner_notifications", JSON.stringify(existingNotifications))
      console.log("[v0] Notification sent to practitioner:", newNotification)
    } catch (error) {
      console.error("[v0] Error sending notification:", error)
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input.trim(),
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(
      () => {
        const { response, appointmentData } = getResponse(input.trim())

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: response,
          sender: "assistant",
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, assistantMessage])
        setIsTyping(false)

        // If it's an appointment request, send notification
        if (appointmentData) {
          sendNotificationToPractitioner({
            type: "appointment_request",
            message: `New appointment request: ${appointmentData.treatment || "General consultation"}`,
            timestamp: new Date().toISOString(),
            patientName: "Current Patient",
            details: input.trim(),
            appointmentData,
          })
        }
      },
      1000 + Math.random() * 1000,
    ) // Random delay between 1-2 seconds
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm leaf-shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center">
              <LeafIcon size={24} className="mr-3 text-primary drop-shadow-sm" />
              <h1 className="text-xl font-serif text-primary font-bold">AyurSutra AI Assistant</h1>
            </div>
          </div>
          <Link href="/">
            <Button variant="outline" size="sm">
              <Home className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">AI Assistant</h2>
            <p className="text-muted-foreground text-lg">
              Get help with appointments, treatments, and wellness guidance
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
          </div>

          <Card className="h-[700px] flex flex-col bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-green-200 dark:border-green-800 leaf-shadow">
            <CardHeader className="pb-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-white/20 rounded-full">
                  <LeafIcon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span>AyurSutra AI Assistant</span>
                    <Bot className="h-5 w-5" />
                  </div>
                  <p className="text-sm text-green-100 font-normal mt-1">
                    Ask me about appointments, treatments, or wellness advice
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-100">Online</span>
                </div>
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea ref={scrollAreaRef} className="flex-1 p-6">
                <div className="space-y-6">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-4 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {message.sender === "assistant" && (
                        <Avatar className="h-10 w-10 bg-green-100 dark:bg-green-900 border-2 border-green-200 dark:border-green-700">
                          <AvatarFallback className="bg-green-600 text-white">
                            <LeafIcon className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                      )}

                      <div
                        className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-sm ${
                          message.sender === "user"
                            ? "bg-green-600 text-white ml-auto"
                            : "bg-white dark:bg-green-900 border border-green-200 dark:border-green-700"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p
                          className={`text-xs mt-2 opacity-70 ${
                            message.sender === "user" ? "text-green-100" : "text-muted-foreground"
                          }`}
                        >
                          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>

                      {message.sender === "user" && (
                        <Avatar className="h-10 w-10 bg-green-100 dark:bg-green-900 border-2 border-green-200 dark:border-green-700">
                          <AvatarFallback className="bg-green-600 text-white">
                            <User className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-4 justify-start">
                      <Avatar className="h-10 w-10 bg-green-100 dark:bg-green-900 border-2 border-green-200 dark:border-green-700">
                        <AvatarFallback className="bg-green-600 text-white">
                          <LeafIcon className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-white dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-2xl px-5 py-3 shadow-sm">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="p-6 border-t border-green-200 dark:border-green-800 bg-white/50 dark:bg-green-950/50">
                <div className="flex gap-3 mb-4">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about appointments, treatments, or availability..."
                    className="flex-1 border-green-300 dark:border-green-700 focus:border-green-500 dark:focus:border-green-500 bg-white dark:bg-green-950"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 shadow-sm"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setInput("I'd like to book an appointment")}
                    className="text-xs border-green-300 text-green-700 hover:bg-green-50 dark:hover:bg-green-900/50 bg-white dark:bg-green-950"
                  >
                    <Calendar className="h-3 w-3 mr-2" />
                    Book Appointment
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setInput("What treatments do you offer?")}
                    className="text-xs border-green-300 text-green-700 hover:bg-green-50 dark:hover:bg-green-900/50 bg-white dark:bg-green-950"
                  >
                    <MapPin className="h-3 w-3 mr-2" />
                    Treatments
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setInput("Check availability for tomorrow")}
                    className="text-xs border-green-300 text-green-700 hover:bg-green-50 dark:hover:bg-green-900/50 bg-white dark:bg-green-950"
                  >
                    <Clock className="h-3 w-3 mr-2" />
                    Availability
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
