"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { ArrowLeft, MapPin, Phone, Clock, Star, Users, Calendar } from "lucide-react"
import Link from "next/link"

interface Center {
  id: string
  name: string
  address: string
  phone: string
  email: string
  hours: string
  rating: number
  totalReviews: number
  specialties: string[]
  practitioners: number
  availableSlots: number
  image: string
}

const centers: Center[] = [
  {
    id: "1",
    name: "AyurSutra Main Center",
    address: "123 Wellness Street, Ayurveda District, Mumbai 400001",
    phone: "+91 98765 43210",
    email: "main@ayursutra.com",
    hours: "Mon-Sat: 8:00 AM - 8:00 PM, Sun: 9:00 AM - 6:00 PM",
    rating: 4.8,
    totalReviews: 245,
    specialties: ["Panchakarma", "Abhyanga", "Shirodhara", "Ayurvedic Consultation"],
    practitioners: 8,
    availableSlots: 12,
    image: "/ayurvedic-wellness-center-exterior.jpg",
  },
  {
    id: "2",
    name: "AyurSutra Heritage Center",
    address: "456 Traditional Lane, Old City, Delhi 110001",
    phone: "+91 98765 43211",
    email: "heritage@ayursutra.com",
    hours: "Mon-Sat: 7:00 AM - 9:00 PM, Sun: 8:00 AM - 7:00 PM",
    rating: 4.9,
    totalReviews: 189,
    specialties: ["Traditional Panchakarma", "Marma Therapy", "Herbal Treatments", "Yoga Therapy"],
    practitioners: 12,
    availableSlots: 8,
    image: "/traditional-ayurvedic-center-with-heritage-archite.jpg",
  },
  {
    id: "3",
    name: "AyurSutra Coastal Retreat",
    address: "789 Beachside Road, Coastal Area, Goa 403001",
    phone: "+91 98765 43212",
    email: "coastal@ayursutra.com",
    hours: "Daily: 6:00 AM - 10:00 PM",
    rating: 4.7,
    totalReviews: 156,
    specialties: ["Detox Programs", "Stress Relief", "Beach Yoga", "Meditation Retreats"],
    practitioners: 6,
    availableSlots: 15,
    image: "/coastal-ayurvedic-retreat-center-near-beach.jpg",
  },
]

export default function CentersPage() {
  const { user } = useAuth()
  const [selectedCenter, setSelectedCenter] = useState<string | null>(null)

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <LeafIcon className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Please sign in to view centers</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm leaf-shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center">
              <LeafIcon size={24} className="mr-3 text-primary drop-shadow-sm" />
              <h1 className="text-xl font-serif text-primary font-bold">AyurSutra</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-2 font-bold">Our Centers</h2>
          <p className="text-muted-foreground text-lg">Choose from our premium Ayurvedic wellness centers</p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {centers.map((center) => (
            <Card
              key={center.id}
              className={`leaf-shadow hover:shadow-lg transition-all duration-300 cursor-pointer ${
                selectedCenter === center.id ? "ring-2 ring-primary border-primary" : "border-primary/10"
              }`}
              onClick={() => setSelectedCenter(selectedCenter === center.id ? null : center.id)}
            >
              <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                <img
                  src={center.image || "/placeholder.svg"}
                  alt={center.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-primary text-lg">{center.name}</CardTitle>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{center.rating}</span>
                    <span className="text-xs text-muted-foreground">({center.totalReviews})</span>
                  </div>
                </div>
                <CardDescription className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm">{center.address}</span>
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Contact Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{center.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{center.hours}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 py-3 border-y">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-lg font-bold text-primary">{center.practitioners}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Practitioners</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Calendar className="h-4 w-4 text-accent" />
                      <span className="text-lg font-bold text-accent">{center.availableSlots}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Available Slots</p>
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <p className="text-sm font-medium mb-2">Specialties:</p>
                  <div className="flex flex-wrap gap-1">
                    {center.specialties.slice(0, 3).map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                    {center.specialties.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{center.specialties.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Link href={`/schedule?center=${center.id}`} className="flex-1">
                    <Button className="w-full bg-primary hover:bg-primary/90">Book Appointment</Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3 bg-transparent"
                    onClick={(e) => {
                      e.stopPropagation()
                      console.log("[v0] View details for center:", center.id)
                    }}
                  >
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Center Details */}
        {selectedCenter && (
          <div className="mt-8">
            {(() => {
              const center = centers.find((c) => c.id === selectedCenter)
              if (!center) return null

              return (
                <Card className="leaf-shadow border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-primary text-xl">{center.name} - Complete Details</CardTitle>
                    <CardDescription>Everything you need to know about this center</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* All Specialties */}
                      <div>
                        <h4 className="font-semibold mb-3">All Specialties</h4>
                        <div className="flex flex-wrap gap-2">
                          {center.specialties.map((specialty) => (
                            <Badge key={specialty} variant="secondary">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Contact Details */}
                      <div>
                        <h4 className="font-semibold mb-3">Contact Information</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{center.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="h-4 w-4 text-muted-foreground">@</span>
                            <span>{center.email}</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                            <span>{center.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>{center.hours}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Link href={`/schedule?center=${center.id}`} className="flex-1">
                        <Button className="w-full bg-primary hover:bg-primary/90">
                          Book Appointment at This Center
                        </Button>
                      </Link>
                      <Button variant="outline" onClick={() => setSelectedCenter(null)}>
                        Close Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })()}
          </div>
        )}
      </main>
    </div>
  )
}
