"use client"

import { Button } from "@/components/ui/button"

interface PersonalizedRecommendationsProps {
  onBack: () => void
}

export function PersonalizedRecommendations({ onBack }: PersonalizedRecommendationsProps) {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Button 
        variant="ghost"
        onClick={onBack}
        className="flex items-center gap-2 text-green-700"
      >
        ← Back to Dashboard
      </Button>
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-green-800">
          🌿 Personalized Ayurvedic Recommendations
        </h1>
        <p className="text-lg text-gray-600">
          Your personalized wellness recommendations based on Ayurvedic principles.
        </p>
      </div>
      
      <div className="grid gap-4">
        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-xl font-semibold text-green-800 mb-2">🍽️ Dietary Recommendations</h3>
          <p className="text-gray-600">Eat warm, cooked foods and avoid cold drinks to balance your dosha.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-xl font-semibold text-green-800 mb-2">🧘 Daily Practices</h3>
          <p className="text-gray-600">Practice meditation and gentle yoga for mind-body balance.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-xl font-semibold text-green-800 mb-2">🌿 Herbal Support</h3>
          <p className="text-gray-600">Consider ashwagandha or triphala based on your constitution.</p>
        </div>
      </div>
    </div>
  )
}