"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle2, AlertCircle, Info } from "lucide-react"

export default function SystemInfo() {
  const requirements = [
    {
      category: "Dataset Requirements",
      items: [
        { label: "Sample Images", value: "8 medical images (X-Ray, MRI)", status: "ready" },
        { label: "Image Format", value: "JPEG, PNG, DICOM", status: "ready" },
        { label: "Resolution", value: "Min 256x256, Recommended 512x512+", status: "ready" },
        { label: "Modalities", value: "X-Ray, MRI, CT (expandable)", status: "ready" },
      ],
    },
    {
      category: "Model Specifications",
      items: [
        { label: "Feature Dimension", value: "512-dimensional embeddings", status: "ready" },
        { label: "Processing", value: "Real-time inference (< 2 seconds)", status: "ready" },
        { label: "Architecture", value: "CNN-based feature extraction", status: "ready" },
        { label: "Optimization", value: "Hardware acceleration ready", status: "info" },
      ],
    },
    {
      category: "Database & Storage",
      items: [
        { label: "Current Storage", value: "In-Memory (512 images)", status: "ready" },
        { label: "Scalability", value: "Supports 10K+ images via vector DB", status: "info" },
        { label: "Query Speed", value: "< 500ms for similarity search", status: "ready" },
        { label: "Indexing", value: "FAISS, Hnswlib compatible", status: "info" },
      ],
    },
    {
      category: "Evaluation Metrics",
      items: [
        { label: "mAP (Mean Avg Precision)", value: "Mean Average Precision@K", status: "ready" },
        { label: "Precision@K", value: "Accuracy of top-K results", status: "ready" },
        { label: "Recall@K", value: "Coverage of relevant images", status: "ready" },
        { label: "Cross-Modality", value: "X-Ray ↔ MRI retrieval supported", status: "info" },
      ],
    },
    {
      category: "Deployment Options",
      items: [
        { label: "Web Interface", value: "Next.js 16 + React 19", status: "ready" },
        { label: "Cloud Deployment", value: "Vercel (serverless)", status: "ready" },
        { label: "Local Deployment", value: "Docker ready, Node.js backend", status: "info" },
        { label: "API", value: "RESTful API endpoints", status: "ready" },
      ],
    },
    {
      category: "System Capabilities",
      items: [
        { label: "Image Validation", value: "Quality checks & warnings", status: "ready" },
        { label: "Batch Processing", value: "Multiple image uploads", status: "info" },
        { label: "Analytics", value: "Real-time performance metrics", status: "ready" },
        { label: "Export Results", value: "CSV/JSON result export", status: "info" },
      ],
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "ready":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />
      case "info":
        return <Info className="w-4 h-4 text-blue-600" />
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ready":
        return "bg-green-50 border-green-200 hover:bg-green-100"
      case "info":
        return "bg-blue-50 border-blue-200 hover:bg-blue-100"
      case "warning":
        return "bg-yellow-50 border-yellow-200 hover:bg-yellow-100"
      default:
        return "bg-muted border-border"
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {requirements.map((section, idx) => (
          <Card key={idx} className="p-4">
            <h3 className="font-semibold text-foreground mb-4 text-sm">{section.category}</h3>
            <div className="space-y-3">
              {section.items.map((item, itemIdx) => (
                <div
                  key={itemIdx}
                  className={`p-3 rounded-lg border transition-all ${getStatusColor(item.status)}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-xs font-medium text-foreground/80">{item.label}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.value}</p>
                    </div>
                    {getStatusIcon(item.status)}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Technical Stack */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <span className="text-lg">🛠️</span> Technical Stack
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Frontend", tech: "Next.js 16" },
            { name: "UI Framework", tech: "React 19 + shadcn/ui" },
            { name: "Styling", tech: "Tailwind CSS v4" },
            { name: "Charts", tech: "Recharts" },
            { name: "Image Processing", tech: "Canvas API" },
            { name: "Backend", tech: "Node.js + Route Handlers" },
            { name: "Vector Search", tech: "Cosine Similarity" },
            { name: "Validation", tech: "Client-side + Server-side" },
          ].map((item, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-background border border-border">
              <p className="text-xs font-semibold text-muted-foreground uppercase">{item.name}</p>
              <p className="text-sm font-medium text-foreground mt-1">{item.tech}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Feature Comparison */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <span className="text-lg">📊</span> MVP vs Production Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-green-700 mb-3">MVP (Current)</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Single image upload & search",
                "Top-8 similar case retrieval",
                "X-Ray and MRI modality support",
                "Real-time similarity scoring",
                "Basic analytics dashboard",
                "Image quality validation",
                "Results filtering",
              ].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-700 mb-3">Production Features</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Batch image processing",
                "Vector database (Supabase/Upstash)",
                "10K+ image scalability",
                "Advanced metrics tracking",
                "Cross-modality retrieval",
                "Result export (CSV/JSON)",
                "User authentication & roles",
                "Performance monitoring",
              ].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}
