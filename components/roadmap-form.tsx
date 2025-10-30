"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export interface FormData {
  technicalSkill: string
  startingCapital: string
  timeCommitment: string
  businessExperience: string
  onlinePresence: string
  riskTolerance: string
  aiInterests: string
  timeline: string
}

interface RoadmapFormProps {
  onSubmit: (data: FormData) => void
  isLoading: boolean
}

export function RoadmapForm({ onSubmit, isLoading }: RoadmapFormProps) {
  const [formData, setFormData] = useState<FormData>({
    technicalSkill: "",
    startingCapital: "",
    timeCommitment: "",
    businessExperience: "",
    onlinePresence: "",
    riskTolerance: "",
    aiInterests: "",
    timeline: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>AI Automation Income Roadmap</CardTitle>
        <CardDescription>
          Tell us about yourself to receive a personalized roadmap to $10,000 monthly income through AI automation
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="technicalSkill">
              Technical Skill Level & Experience with AI Tools
            </Label>
            <Textarea
              id="technicalSkill"
              placeholder="e.g., Beginner with basic ChatGPT usage, or Intermediate with Python and API experience..."
              value={formData.technicalSkill}
              onChange={(e) => updateField("technicalSkill", e.target.value)}
              required
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="startingCapital">
              Available Starting Capital
            </Label>
            <Input
              id="startingCapital"
              placeholder="e.g., $500, $2,000, or minimal budget..."
              value={formData.startingCapital}
              onChange={(e) => updateField("startingCapital", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeCommitment">
              Time Commitment Available (Daily/Weekly)
            </Label>
            <Input
              id="timeCommitment"
              placeholder="e.g., 2 hours daily, 20 hours weekly..."
              value={formData.timeCommitment}
              onChange={(e) => updateField("timeCommitment", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="businessExperience">
              Existing Business Experience & Preferred Industries/Niches
            </Label>
            <Textarea
              id="businessExperience"
              placeholder="e.g., 5 years in marketing, interested in e-commerce and SaaS..."
              value={formData.businessExperience}
              onChange={(e) => updateField("businessExperience", e.target.value)}
              required
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="onlinePresence">
              Current Online Presence, Audience, or Professional Network
            </Label>
            <Textarea
              id="onlinePresence"
              placeholder="e.g., 5K Twitter followers, LinkedIn with 500+ connections, or starting from scratch..."
              value={formData.onlinePresence}
              onChange={(e) => updateField("onlinePresence", e.target.value)}
              required
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="riskTolerance">
              Risk Tolerance & Preferred Business Model Types
            </Label>
            <Textarea
              id="riskTolerance"
              placeholder="e.g., Low risk preferred, interested in service-based models initially..."
              value={formData.riskTolerance}
              onChange={(e) => updateField("riskTolerance", e.target.value)}
              required
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="aiInterests">
              Specific AI Automation Areas of Interest
            </Label>
            <Textarea
              id="aiInterests"
              placeholder="e.g., Content creation, workflow automation, chatbots, data analysis..."
              value={formData.aiInterests}
              onChange={(e) => updateField("aiInterests", e.target.value)}
              required
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeline">
              Timeline Goals for Reaching $10K Monthly Income
            </Label>
            <Input
              id="timeline"
              placeholder="e.g., 12 months, 2 years..."
              value={formData.timeline}
              onChange={(e) => updateField("timeline", e.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Your Roadmap...
              </>
            ) : (
              "Generate My AI Automation Roadmap"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
