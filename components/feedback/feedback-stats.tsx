"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { FeedbackStats } from "@/lib/feedback"
import { Star, TrendingUp, Users, BarChart3 } from "lucide-react"

interface FeedbackStatsProps {
  stats: FeedbackStats
}

export function FeedbackStatsComponent({ stats }: FeedbackStatsProps) {
  const formatRating = (rating: number) => {
    return rating.toFixed(1)
  }

  const getAverageChange = (values: number[]) => {
    if (values.length < 2) return 0
    const first = values[0]
    const last = values[values.length - 1]
    return ((last - first) / first) * 100
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Overall Rating */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-2xl font-bold">{formatRating(stats.averageRating)}</p>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        star <= Math.round(stats.averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <Star className="h-8 w-8 text-primary" />
          </div>
        </CardContent>
      </Card>

      {/* Total Feedbacks */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Feedbacks</p>
              <p className="text-2xl font-bold">{stats.totalFeedbacks}</p>
            </div>
            <Users className="h-8 w-8 text-primary" />
          </div>
        </CardContent>
      </Card>

      {/* Energy Level Trend */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Energy Trend</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-2xl font-bold">
                  {stats.improvementTrends.energyLevel.length > 0
                    ? stats.improvementTrends.energyLevel[stats.improvementTrends.energyLevel.length - 1]
                    : 0}
                </p>
                <div className="flex items-center text-sm">
                  {getAverageChange(stats.improvementTrends.energyLevel) > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
                  )}
                  <span
                    className={`ml-1 ${
                      getAverageChange(stats.improvementTrends.energyLevel) > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {Math.abs(getAverageChange(stats.improvementTrends.energyLevel)).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
            <BarChart3 className="h-8 w-8 text-primary" />
          </div>
        </CardContent>
      </Card>

      {/* Sleep Quality Trend */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Sleep Trend</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-2xl font-bold">
                  {stats.improvementTrends.sleepQuality.length > 0
                    ? stats.improvementTrends.sleepQuality[stats.improvementTrends.sleepQuality.length - 1]
                    : 0}
                </p>
                <div className="flex items-center text-sm">
                  {getAverageChange(stats.improvementTrends.sleepQuality) > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
                  )}
                  <span
                    className={`ml-1 ${
                      getAverageChange(stats.improvementTrends.sleepQuality) > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {Math.abs(getAverageChange(stats.improvementTrends.sleepQuality)).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
            <BarChart3 className="h-8 w-8 text-primary" />
          </div>
        </CardContent>
      </Card>

      {/* Common Symptoms */}
      {stats.commonSymptoms.length > 0 && (
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Most Common Symptoms</CardTitle>
            <CardDescription>Symptoms frequently addressed in sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.commonSymptoms.slice(0, 5).map((item, index) => (
                <div key={item.symptom} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.symptom}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{
                          width: `${(item.count / stats.commonSymptoms[0].count) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-8">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Common Improvements */}
      {stats.commonImprovements.length > 0 && (
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Most Common Improvements</CardTitle>
            <CardDescription>Benefits frequently reported by patients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.commonImprovements.slice(0, 5).map((item, index) => (
                <div key={item.improvement} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.improvement}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${(item.count / stats.commonImprovements[0].count) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-8">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
