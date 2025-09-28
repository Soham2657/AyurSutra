"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { LeafIcon } from "@/components/ui/leaf-icon"
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

interface Question {
  id: string
  category: "physical" | "mental" | "behavioral"
  question: string
  options: {
    value: "vata" | "pitta" | "kapha"
    text: string
  }[]
}

const constitutionQuestions: Question[] = [
  {
    id: "body-frame",
    category: "physical",
    question: "How would you describe your body frame?",
    options: [
      { value: "vata", text: "Thin, light, small-boned" },
      { value: "pitta", text: "Medium build, moderate weight" },
      { value: "kapha", text: "Large frame, heavy, well-built" },
    ],
  },
  {
    id: "skin-type",
    category: "physical",
    question: "What is your skin type?",
    options: [
      { value: "vata", text: "Dry, rough, cool to touch" },
      { value: "pitta", text: "Warm, oily, prone to rashes" },
      { value: "kapha", text: "Thick, moist, cool, smooth" },
    ],
  },
  {
    id: "hair-type",
    category: "physical",
    question: "How would you describe your hair?",
    options: [
      { value: "vata", text: "Dry, brittle, thin" },
      { value: "pitta", text: "Fine, oily, early graying/balding" },
      { value: "kapha", text: "Thick, lustrous, wavy" },
    ],
  },
  {
    id: "appetite",
    category: "physical",
    question: "How is your appetite?",
    options: [
      { value: "vata", text: "Variable, sometimes forget to eat" },
      { value: "pitta", text: "Strong, get irritable when hungry" },
      { value: "kapha", text: "Steady, can skip meals easily" },
    ],
  },
  {
    id: "digestion",
    category: "physical",
    question: "How is your digestion?",
    options: [
      { value: "vata", text: "Irregular, gas, bloating" },
      { value: "pitta", text: "Strong, quick, sometimes acidic" },
      { value: "kapha", text: "Slow but steady, heavy feeling" },
    ],
  },
  {
    id: "sleep",
    category: "behavioral",
    question: "How do you sleep?",
    options: [
      { value: "vata", text: "Light sleeper, restless, wake easily" },
      { value: "pitta", text: "Moderate sleep, wake refreshed" },
      { value: "kapha", text: "Deep sleeper, need lots of sleep" },
    ],
  },
  {
    id: "energy",
    category: "behavioral",
    question: "How is your energy level?",
    options: [
      { value: "vata", text: "Comes in bursts, then fatigue" },
      { value: "pitta", text: "Moderate, steady throughout day" },
      { value: "kapha", text: "Steady, good endurance" },
    ],
  },
  {
    id: "stress-response",
    category: "mental",
    question: "How do you respond to stress?",
    options: [
      { value: "vata", text: "Worry, anxiety, scattered thoughts" },
      { value: "pitta", text: "Anger, irritability, criticism" },
      { value: "kapha", text: "Withdrawal, depression, attachment" },
    ],
  },
  {
    id: "learning-style",
    category: "mental",
    question: "How do you learn best?",
    options: [
      { value: "vata", text: "Quick to learn, quick to forget" },
      { value: "pitta", text: "Focused learner, good retention" },
      { value: "kapha", text: "Slow to learn, excellent memory" },
    ],
  },
  {
    id: "decision-making",
    category: "mental",
    question: "How do you make decisions?",
    options: [
      { value: "vata", text: "Quickly but change mind often" },
      { value: "pitta", text: "Decisive, confident, goal-oriented" },
      { value: "kapha", text: "Slow, deliberate, stick to decisions" },
    ],
  },
]

export function ConstitutionAssessment() {
  const { updateProfile } = useAuth()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, "vata" | "pitta" | "kapha">>({})
  const [isComplete, setIsComplete] = useState(false)
  const [results, setResults] = useState<{ vata: number; pitta: number; kapha: number } | null>(null)
  const [loading, setLoading] = useState(false)

  const handleAnswer = (questionId: string, answer: "vata" | "pitta" | "kapha") => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }

  const handleNext = () => {
    if (currentQuestion < constitutionQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateResults()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateResults = () => {
    const scores = { vata: 0, pitta: 0, kapha: 0 }

    Object.values(answers).forEach((answer) => {
      scores[answer]++
    })

    setResults(scores)
    setIsComplete(true)
  }

  const getDominantDosha = () => {
    if (!results) return "vata"

    const maxScore = Math.max(results.vata, results.pitta, results.kapha)
    if (results.vata === maxScore) return "vata"
    if (results.pitta === maxScore) return "pitta"
    return "kapha"
  }

  const getDoshaDescription = (dosha: string) => {
    const descriptions = {
      vata: {
        title: "Vata Constitution",
        description:
          "You are creative, energetic, and adaptable. Focus on grounding practices, warm foods, and regular routines.",
        characteristics: [
          "Creative and imaginative",
          "Quick thinking",
          "Energetic in bursts",
          "Sensitive to cold",
          "Variable appetite",
        ],
      },
      pitta: {
        title: "Pitta Constitution",
        description:
          "You are focused, determined, and intelligent. Balance with cooling foods, moderate exercise, and stress management.",
        characteristics: [
          "Natural leader",
          "Sharp intellect",
          "Strong digestion",
          "Competitive nature",
          "Sensitive to heat",
        ],
      },
      kapha: {
        title: "Kapha Constitution",
        description:
          "You are calm, stable, and nurturing. Energize with stimulating activities, light foods, and regular movement.",
        characteristics: [
          "Calm and steady",
          "Strong endurance",
          "Loyal and caring",
          "Slow but thorough",
          "Good long-term memory",
        ],
      },
    }

    return descriptions[dosha as keyof typeof descriptions]
  }

  const progress = ((currentQuestion + 1) / constitutionQuestions.length) * 100

  const handleSaveResults = async () => {
    if (!results) return

    setLoading(true)
    try {
      const dominantDosha = getDominantDosha()
      await updateProfile({
        constitutionType: dominantDosha,
        constitutionScores: results,
      })
    } catch (error) {
      console.error("Failed to save constitution results:", error)
    } finally {
      setLoading(false)
    }
  }

  if (isComplete && results) {
    const dominantDosha = getDominantDosha()
    const doshaInfo = getDoshaDescription(dominantDosha)

    return (
      <div className="min-h-screen ayurveda-gradient flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl leaf-shadow">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center mb-4">
              <CheckCircle size={48} className="text-primary" />
            </div>
            <CardTitle className="text-2xl font-serif">Your Constitution Results</CardTitle>
            <CardDescription>Based on traditional Ayurvedic assessment</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="text-center">
              <h3 className="text-3xl font-serif font-bold text-primary mb-2">{doshaInfo.title}</h3>
              <p className="text-muted-foreground text-lg text-balance">{doshaInfo.description}</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Your Dosha Scores:</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Vata</span>
                    <span>
                      {results.vata}/{constitutionQuestions.length}
                    </span>
                  </div>
                  <Progress value={(results.vata / constitutionQuestions.length) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Pitta</span>
                    <span>
                      {results.pitta}/{constitutionQuestions.length}
                    </span>
                  </div>
                  <Progress value={(results.pitta / constitutionQuestions.length) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Kapha</span>
                    <span>
                      {results.kapha}/{constitutionQuestions.length}
                    </span>
                  </div>
                  <Progress value={(results.kapha / constitutionQuestions.length) * 100} className="h-2" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-lg">Key Characteristics:</h4>
              <ul className="space-y-1">
                {doshaInfo.characteristics.map((char, index) => (
                  <li key={index} className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                    {char}
                  </li>
                ))}
              </ul>
            </div>

            <Button onClick={handleSaveResults} className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
              {loading ? "Saving..." : "Continue to Your Personalized Dashboard"}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const question = constitutionQuestions[currentQuestion]
  const currentAnswer = answers[question.id]

  return (
    <div className="min-h-screen ayurveda-gradient flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl leaf-shadow">
        <CardHeader className="pb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <LeafIcon size={24} className="mr-3 text-primary" />
              <CardTitle className="text-xl font-serif text-primary">Constitution Assessment</CardTitle>
            </div>
            <span className="text-sm text-muted-foreground">
              {currentQuestion + 1} of {constitutionQuestions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2 mb-4" />
          <CardTitle className="text-xl font-serif">{question.question}</CardTitle>
          <CardDescription>Choose the option that best describes you</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <RadioGroup
            value={currentAnswer || ""}
            onValueChange={(value) => handleAnswer(question.id, value as "vata" | "pitta" | "kapha")}
          >
            {question.options.map((option, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <RadioGroupItem value={option.value} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                  {option.text}
                </Label>
              </div>
            ))}
          </RadioGroup>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Button onClick={handleNext} disabled={!currentAnswer} className="bg-primary hover:bg-primary/90">
              {currentQuestion < constitutionQuestions.length - 1 ? (
                <>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              ) : (
                "Complete Assessment"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
