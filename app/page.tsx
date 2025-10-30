"use client"

import { useState } from "react"
import { RoadmapForm, FormData } from "@/components/roadmap-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function Home() {
  const [roadmap, setRoadmap] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (data: FormData) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to generate roadmap")
      }

      setRoadmap(result.roadmap)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setRoadmap(null)
    setError(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {!roadmap ? (
          <>
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-slate-900 mb-2">
                AI Automation Income Roadmap Generator
              </h1>
              <p className="text-lg text-slate-600">
                Get your personalized path to $10,000 monthly income
              </p>
            </div>
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <strong>Error:</strong> {error}
              </div>
            )}
            <RoadmapForm onSubmit={handleSubmit} isLoading={isLoading} />
          </>
        ) : (
          <>
            <Button
              onClick={handleReset}
              variant="outline"
              className="mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Start New Roadmap
            </Button>
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Your Personalized AI Automation Roadmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-slate max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {roadmap}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </main>
  )
}
