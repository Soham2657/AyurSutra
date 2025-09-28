"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Users, Calendar } from "lucide-react"

interface Center {
  id: string
  name: string
  address: string
  rating: number
  totalReviews: number
  practitioners: number
  availableSlots: number
  specialties: string[]
}

interface CenterSelectorProps {
  centers: Center[]
  selectedCenter: string | null
  onCenterSelect: (centerId: string) => void
}

export function CenterSelector({ centers, selectedCenter, onCenterSelect }: CenterSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Select a Center</h3>
        <p className="text-sm text-muted-foreground">Choose your preferred location for the appointment</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {centers.map((center) => (
          <Card
            key={center.id}
            className={`cursor-pointer transition-all duration-200 ${
              selectedCenter === center.id
                ? "ring-2 ring-primary border-primary bg-primary/5"
                : "hover:shadow-md border-border"
            }`}
            onClick={() => onCenterSelect(center.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{center.name}</CardTitle>
                  <CardDescription className="flex items-start gap-1 mt-1">
                    <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0" />
                    <span className="text-xs">{center.address}</span>
                  </CardDescription>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium">{center.rating}</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>{center.practitioners} practitioners</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{center.availableSlots} slots available</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {center.specialties.slice(0, 2).map((specialty) => (
                  <Badge key={specialty} variant="secondary" className="text-xs px-2 py-0">
                    {specialty}
                  </Badge>
                ))}
                {center.specialties.length > 2 && (
                  <Badge variant="outline" className="text-xs px-2 py-0">
                    +{center.specialties.length - 2}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
