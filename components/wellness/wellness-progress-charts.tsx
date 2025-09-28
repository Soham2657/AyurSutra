"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Heart, Moon, Zap, Activity } from "lucide-react"

// Demo data for wellness progress
const wellnessData = [
  { date: "Week 1", energy: 6, sleep: 5, mood: 6, stress: 7, overall: 6 },
  { date: "Week 2", energy: 7, sleep: 6, mood: 7, stress: 6, overall: 6.5 },
  { date: "Week 3", energy: 8, sleep: 7, mood: 8, stress: 5, overall: 7 },
  { date: "Week 4", energy: 8.5, sleep: 8, mood: 8.5, stress: 4, overall: 7.25 },
  { date: "Week 5", energy: 9, sleep: 8.5, mood: 9, stress: 3, overall: 7.5 },
  { date: "Week 6", energy: 9.2, sleep: 9, mood: 9.2, stress: 2.5, overall: 8 },
]

const symptomData = [
  { symptom: "Fatigue", before: 8, after: 3, improvement: 62 },
  { symptom: "Insomnia", before: 7, after: 2, improvement: 71 },
  { symptom: "Anxiety", before: 6, after: 2, improvement: 67 },
  { symptom: "Digestive Issues", before: 9, after: 3, improvement: 67 },
  { symptom: "Joint Pain", before: 5, after: 1, improvement: 80 },
]

const doshaBalanceData = [
  { name: "Vata", value: 35, color: "#10b981" },
  { name: "Pitta", value: 40, color: "#059669" },
  { name: "Kapha", value: 25, color: "#047857" },
]

const treatmentProgressData = [
  { treatment: "Abhyanga", sessions: 12, completed: 8, effectiveness: 85 },
  { treatment: "Shirodhara", sessions: 8, completed: 6, effectiveness: 92 },
  { treatment: "Panchakarma", sessions: 21, completed: 15, effectiveness: 88 },
  { treatment: "Yoga Therapy", sessions: 24, completed: 20, effectiveness: 78 },
]

export function WellnessProgressCharts() {
  return (
    <div className="space-y-6">
      {/* Overall Progress Chart */}
      <Card className="leaf-shadow border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center text-primary">
            <TrendingUp className="h-5 w-5 mr-2" />
            Overall Wellness Progress
          </CardTitle>
          <CardDescription>Your wellness journey over the past 6 weeks</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={wellnessData}>
              <defs>
                <linearGradient id="wellnessGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis domain={[0, 10]} stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#f9fafb",
                  border: "1px solid #10b981",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Area type="monotone" dataKey="overall" stroke="#10b981" strokeWidth={3} fill="url(#wellnessGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Multi-metric Progress */}
      <Card className="leaf-shadow border-accent/20">
        <CardHeader>
          <CardTitle className="flex items-center text-accent">
            <Activity className="h-5 w-5 mr-2" />
            Detailed Wellness Metrics
          </CardTitle>
          <CardDescription>Track multiple aspects of your health</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={wellnessData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis domain={[0, 10]} stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#f9fafb",
                  border: "1px solid #059669",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} name="Energy Level" />
              <Line type="monotone" dataKey="sleep" stroke="#059669" strokeWidth={2} name="Sleep Quality" />
              <Line type="monotone" dataKey="mood" stroke="#047857" strokeWidth={2} name="Mood" />
              <Line type="monotone" dataKey="stress" stroke="#dc2626" strokeWidth={2} name="Stress Level" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Symptom Improvement */}
        <Card className="leaf-shadow border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Heart className="h-5 w-5 mr-2" />
              Symptom Improvement
            </CardTitle>
            <CardDescription>Before vs After treatment comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={symptomData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" domain={[0, 10]} stroke="#6b7280" />
                <YAxis dataKey="symptom" type="category" width={100} stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #10b981",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="before" fill="#ef4444" name="Before Treatment" />
                <Bar dataKey="after" fill="#10b981" name="After Treatment" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Dosha Balance */}
        <Card className="leaf-shadow border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center text-accent">
              <Moon className="h-5 w-5 mr-2" />
              Dosha Balance
            </CardTitle>
            <CardDescription>Current constitutional balance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={doshaBalanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {doshaBalanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    border: "1px solid #059669",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Treatment Progress */}
      <Card className="leaf-shadow border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center text-primary">
            <Zap className="h-5 w-5 mr-2" />
            Treatment Progress
          </CardTitle>
          <CardDescription>Progress across different therapy types</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {treatmentProgressData.map((treatment, index) => (
              <div key={treatment.treatment} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-foreground">{treatment.treatment}</span>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>
                      {treatment.completed}/{treatment.sessions} sessions
                    </span>
                    <span className="text-primary font-medium">{treatment.effectiveness}% effective</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(treatment.completed / treatment.sessions) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
