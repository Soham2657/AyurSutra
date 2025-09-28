export interface Feedback {
  id: string
  appointmentId: string
  patientId: string
  patientName: string
  practitionerId: string
  therapyType: string
  sessionDate: string
  rating: number // 1-5 stars
  symptoms: string[]
  improvements: string[]
  sideEffects: string[]
  overallExperience: string
  energyLevel: number // 1-10
  sleepQuality: number // 1-10
  painLevel: number // 1-10
  stressLevel: number // 1-10
  additionalNotes: string
  createdAt: string
}

export interface FeedbackStats {
  averageRating: number
  totalFeedbacks: number
  improvementTrends: {
    energyLevel: number[]
    sleepQuality: number[]
    painLevel: number[]
    stressLevel: number[]
  }
  commonSymptoms: { symptom: string; count: number }[]
  commonImprovements: { improvement: string; count: number }[]
}

export const commonSymptoms = [
  "Fatigue",
  "Stress",
  "Insomnia",
  "Joint pain",
  "Headaches",
  "Digestive issues",
  "Muscle tension",
  "Anxiety",
  "Back pain",
  "Poor circulation",
]

export const commonImprovements = [
  "Better sleep",
  "Reduced stress",
  "Increased energy",
  "Pain relief",
  "Improved mood",
  "Better digestion",
  "Muscle relaxation",
  "Mental clarity",
  "Improved flexibility",
  "Better circulation",
]

export const commonSideEffects = [
  "Mild fatigue",
  "Temporary soreness",
  "Increased thirst",
  "Emotional release",
  "Temporary dizziness",
  "Skin sensitivity",
  "Mild nausea",
  "Temporary headache",
]

class FeedbackService {
  private storageKey = "ayursutra_feedback"

  getFeedbacks(): Feedback[] {
    if (typeof window === "undefined") return []

    try {
      const stored = localStorage.getItem(this.storageKey)
      return stored ? JSON.parse(stored) : this.getDefaultFeedbacks()
    } catch {
      return this.getDefaultFeedbacks()
    }
  }

  private getDefaultFeedbacks(): Feedback[] {
    const defaultFeedbacks: Feedback[] = [
      {
        id: "1",
        appointmentId: "completed1",
        patientId: "patient1",
        patientName: "Priya Sharma",
        practitionerId: "practitioner1",
        therapyType: "Abhyanga Massage",
        sessionDate: new Date(Date.now() - 86400000).toISOString().split("T")[0], // yesterday
        rating: 5,
        symptoms: ["Stress", "Muscle tension"],
        improvements: ["Better sleep", "Muscle relaxation"],
        sideEffects: [],
        overallExperience: "Excellent session! Feeling much more relaxed and energized.",
        energyLevel: 8,
        sleepQuality: 9,
        painLevel: 2,
        stressLevel: 3,
        additionalNotes: "The therapist was very professional and the environment was very calming.",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: "2",
        appointmentId: "completed2",
        patientId: "patient2",
        patientName: "Raj Patel",
        practitionerId: "practitioner1",
        therapyType: "Shirodhara",
        sessionDate: new Date(Date.now() - 3 * 86400000).toISOString().split("T")[0], // 3 days ago
        rating: 4,
        symptoms: ["Insomnia", "Anxiety"],
        improvements: ["Better sleep", "Reduced stress"],
        sideEffects: ["Mild fatigue"],
        overallExperience: "Good treatment, slight improvement in sleep quality.",
        energyLevel: 6,
        sleepQuality: 7,
        painLevel: 1,
        stressLevel: 4,
        additionalNotes: "Would like to continue with more sessions.",
        createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
      },
    ]

    this.saveFeedbacks(defaultFeedbacks)
    return defaultFeedbacks
  }

  saveFeedbacks(feedbacks: Feedback[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(this.storageKey, JSON.stringify(feedbacks))
  }

  submitFeedback(feedback: Omit<Feedback, "id" | "createdAt">): Feedback {
    const feedbacks = this.getFeedbacks()
    const newFeedback: Feedback = {
      ...feedback,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    feedbacks.push(newFeedback)
    this.saveFeedbacks(feedbacks)
    return newFeedback
  }

  getFeedbacksByPatient(patientId: string): Feedback[] {
    const feedbacks = this.getFeedbacks()
    return feedbacks
      .filter((feedback) => feedback.patientId === patientId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  getFeedbacksByPractitioner(practitionerId: string): Feedback[] {
    const feedbacks = this.getFeedbacks()
    return feedbacks
      .filter((feedback) => feedback.practitionerId === practitionerId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  getFeedbackStats(practitionerId?: string): FeedbackStats {
    const feedbacks = practitionerId ? this.getFeedbacksByPractitioner(practitionerId) : this.getFeedbacks()

    if (feedbacks.length === 0) {
      return {
        averageRating: 0,
        totalFeedbacks: 0,
        improvementTrends: {
          energyLevel: [],
          sleepQuality: [],
          painLevel: [],
          stressLevel: [],
        },
        commonSymptoms: [],
        commonImprovements: [],
      }
    }

    const averageRating = feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length

    // Get recent feedbacks for trends (last 10)
    const recentFeedbacks = feedbacks.slice(0, 10).reverse()

    const improvementTrends = {
      energyLevel: recentFeedbacks.map((f) => f.energyLevel),
      sleepQuality: recentFeedbacks.map((f) => f.sleepQuality),
      painLevel: recentFeedbacks.map((f) => f.painLevel),
      stressLevel: recentFeedbacks.map((f) => f.stressLevel),
    }

    // Count symptoms and improvements
    const symptomCounts: Record<string, number> = {}
    const improvementCounts: Record<string, number> = {}

    feedbacks.forEach((feedback) => {
      feedback.symptoms.forEach((symptom) => {
        symptomCounts[symptom] = (symptomCounts[symptom] || 0) + 1
      })
      feedback.improvements.forEach((improvement) => {
        improvementCounts[improvement] = (improvementCounts[improvement] || 0) + 1
      })
    })

    const commonSymptoms = Object.entries(symptomCounts)
      .map(([symptom, count]) => ({ symptom, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    const commonImprovements = Object.entries(improvementCounts)
      .map(([improvement, count]) => ({ improvement, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    return {
      averageRating,
      totalFeedbacks: feedbacks.length,
      improvementTrends,
      commonSymptoms,
      commonImprovements,
    }
  }

  getFeedbackByAppointment(appointmentId: string): Feedback | null {
    const feedbacks = this.getFeedbacks()
    return feedbacks.find((feedback) => feedback.appointmentId === appointmentId) || null
  }
}

export const feedbackService = new FeedbackService()
