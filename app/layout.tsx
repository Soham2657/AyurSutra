import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/hooks/use-auth"
import { NotificationTriggers } from "@/components/notifications/notification-triggers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "🌿 AyurSutra - Panchakarma Patient Management",
  description: "Comprehensive Panchakarma therapy management system for patients and practitioners",
  generator: "v0.app",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23059669'><path d='M12 2C12 2 20 6 20 14C20 18.4183 16.4183 22 12 22C7.58172 22 4 18.4183 4 14C4 6 12 2 12 2Z'/></svg>",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} nature-gradient min-h-screen`}>
        <AuthProvider>
          {children}
          <NotificationTriggers />
        </AuthProvider>
      </body>
    </html>
  )
}
