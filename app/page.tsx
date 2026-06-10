"use client"

import { useState } from "react"
import Header from "@/components/header"
import ImageUploadSection from "@/components/image-upload-section"
import ResultsGallery from "@/components/results-gallery"
import AnalyticsDashboard from "@/components/analytics-dashboard"
import ImageValidationWindow from "@/components/image-validation-window"
import SystemConfig from "@/components/system-config"
import SystemInfo from "@/components/system-info"
import SystemOverview from "@/components/system-overview"
import SystemSpecs from "@/components/system-specs"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { validateImage } from "@/lib/image-validation"
import type { ImageValidationResult } from "@/lib/image-validation"

export default function Home() {
  const [queryImage, setQueryImage] = useState<string | null>(null)
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedModality, setSelectedModality] = useState<"xray" | "mri">("xray")
  const [metrics, setMetrics] = useState<any>(null)
  const [validation, setValidation] = useState<ImageValidationResult | null>(null)
  const [activeTab, setActiveTab] = useState("search")

  const handleSearch = async (imageData: string) => {
    setLoading(true)
    setQueryImage(imageData)
    setResults([])
    setMetrics(null)

    try {
      const validationResult = await validateImage(imageData)
      setValidation(validationResult)

      // Only proceed with search if image is valid or has warning
      if (!validationResult.isValid) {
        setLoading(false)
        return
      }

      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageData,
          modality: selectedModality,
        }),
      })

      const data = await response.json()
      setResults(data.results || [])
      setMetrics(data.metrics || {})
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="search">Search Images</TabsTrigger>
            <TabsTrigger value="overview">System Overview</TabsTrigger>
            <TabsTrigger value="specs">Requirements</TabsTrigger>
            <TabsTrigger value="config">Configuration</TabsTrigger>
            <TabsTrigger value="info">System Info</TabsTrigger>
          </TabsList>

          {/* Search Tab */}
          <TabsContent value="search" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Upload & Query */}
              <div className="lg:col-span-1">
                <ImageUploadSection
                  onSearch={handleSearch}
                  loading={loading}
                  selectedModality={selectedModality}
                  onModalityChange={setSelectedModality}
                  queryImage={queryImage}
                />
              </div>

              {/* Right Column - Results & Analytics */}
              <div className="lg:col-span-2 space-y-6">
                {validation && <ImageValidationWindow validation={validation} loading={loading} />}

                {results.length > 0 && (
                  <>
                    <ResultsGallery results={results} loading={loading} queryImage={queryImage} />
                    <AnalyticsDashboard metrics={metrics} />
                  </>
                )}

                {!loading && results.length === 0 && queryImage && validation?.isValid && (
                  <Card className="p-8 text-center border-dashed">
                    <p className="text-muted-foreground">No results found. Try uploading a different image.</p>
                  </Card>
                )}

                {!queryImage && (
                  <Card className="p-12 text-center border-dashed">
                    <div className="space-y-3">
                      <p className="text-lg font-semibold text-foreground">Ready to Search</p>
                      <p className="text-muted-foreground">Upload a medical image to find similar cases in the database</p>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* System Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <SystemOverview />
          </TabsContent>

          {/* Requirements Tab */}
          <TabsContent value="specs" className="space-y-6">
            <SystemSpecs />
          </TabsContent>

          {/* Configuration Tab */}
          <TabsContent value="config" className="space-y-6">
            <SystemConfig />
          </TabsContent>

          {/* System Info Tab */}
          <TabsContent value="info" className="space-y-6">
            <SystemInfo />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
