"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, Zap, Database, Brain, Settings, BarChart3, Shield } from "lucide-react"

export default function SystemOverview() {
  const features = [
    {
      icon: Brain,
      title: "CNN Feature Extraction",
      description: "Deep neural network-based feature extraction for medical images",
      details: ["512-dimensional embeddings", "Real-time processing", "Multi-scale features"],
    },
    {
      icon: Database,
      title: "Similarity Search Engine",
      description: "Fast cosine similarity matching across image database",
      details: ["< 500ms search time", "Top-K retrieval", "Multiple distance metrics"],
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Real-time metrics tracking and visualization",
      details: ["mAP, Precision, Recall", "Similarity distribution", "Processing timeline"],
    },
    {
      icon: Shield,
      title: "Image Validation",
      description: "Quality checks and diagnostic recommendations",
      details: ["Brightness/contrast analysis", "Resolution validation", "Anomaly detection"],
    },
    {
      icon: Settings,
      title: "Flexible Configuration",
      description: "Customizable system parameters and deployment options",
      details: ["Model selection", "Storage backend choice", "Metric focus"],
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Optimized for speed and accuracy in medical imaging",
      details: ["GPU acceleration ready", "Batch processing", "Serverless deployment"],
    },
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 p-8">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-foreground mb-3">
            Medical Image Retrieval System
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            A comprehensive Content-Based Image Retrieval (CBIR) framework powered by deep learning for medical image diagnostics
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm font-medium text-primary">CNN-Based Feature Extraction</p>
            </div>
            <div className="px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm font-medium text-primary">Multi-Modality Support</p>
            </div>
            <div className="px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm font-medium text-primary">Real-Time Analytics</p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features Grid */}
      <div>
        <h3 className="text-2xl font-semibold text-foreground mb-6">Core Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card key={idx} className="p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                    <ul className="space-y-1">
                      {feature.details.map((detail, detailIdx) => (
                        <li key={detailIdx} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* System Architecture */}
      <div>
        <h3 className="text-2xl font-semibold text-foreground mb-6">System Architecture</h3>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Input Layer",
              steps: ["Upload medical image", "Format validation", "Modality selection"],
              color: "from-blue-50 to-blue-100/50",
              border: "border-blue-200",
            },
            {
              title: "Processing Layer",
              steps: ["Image quality check", "Feature extraction (CNN)", "Normalization"],
              color: "from-purple-50 to-purple-100/50",
              border: "border-purple-200",
            },
            {
              title: "Retrieval Layer",
              steps: ["Similarity computation", "Top-K ranking", "Result filtering"],
              color: "from-pink-50 to-pink-100/50",
              border: "border-pink-200",
            },
            {
              title: "Output Layer",
              steps: ["Results gallery", "Metrics display", "Analytics dashboard"],
              color: "from-green-50 to-green-100/50",
              border: "border-green-200",
            },
          ].map((stage, idx) => (
            <div key={idx} className={`bg-gradient-to-br ${stage.color} border-2 ${stage.border} rounded-lg p-4`}>
              <h4 className="font-semibold text-foreground mb-4">{stage.title}</h4>
              <div className="space-y-3">
                {stage.steps.map((step, stepIdx) => (
                  <div key={stepIdx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white border-2 border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {stepIdx + 1}
                    </div>
                    <p className="text-sm text-foreground/80">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Imaging Modalities */}
      <div>
        <h3 className="text-2xl font-semibold text-foreground mb-6">Supported Imaging Modalities</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: "X-Ray Imaging",
              capabilities: ["Chest X-Rays", "Extremity Imaging", "Trauma imaging", "Quality 256-512px"],
              modelSupport: "ResNet-50 optimized",
            },
            {
              name: "MRI Imaging",
              capabilities: ["Brain scans", "Spine imaging", "Joint imaging", "High-res 512px+"],
              modelSupport: "DenseNet-121 optimized",
            },
            {
              name: "CT/Other Modalities",
              capabilities: ["Cross-sectional", "3D volumes", "Multi-slice", "Expandable support"],
              modelSupport: "Custom backends available",
            },
          ].map((modality, idx) => (
            <Card key={idx} className="p-5">
              <h4 className="font-semibold text-foreground mb-3">{modality.name}</h4>
              <ul className="space-y-2 mb-4">
                {modality.capabilities.map((cap, capIdx) => (
                  <li key={capIdx} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {cap}
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-border">
                <p className="text-xs font-medium text-primary">{modality.modelSupport}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Evaluation Metrics Details */}
      <Card className="p-6 bg-gradient-to-br from-amber-50/50 to-transparent border-amber-200/50">
        <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-amber-600" />
          Evaluation Metrics Framework
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-foreground mb-3">Ranking Metrics</h4>
            <div className="space-y-3">
              {[
                {
                  name: "Mean Average Precision (mAP)",
                  desc: "Overall ranking quality across all queries",
                },
                { name: "Precision@K", desc: "Accuracy of top-K retrieved results" },
                { name: "Recall@K", desc: "Coverage of relevant images in top-K" },
                { name: "F1-Score", desc: "Harmonic mean of precision and recall" },
              ].map((metric, idx) => (
                <div key={idx} className="p-3 bg-white rounded-lg border border-amber-100">
                  <p className="font-medium text-sm text-foreground">{metric.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{metric.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-3">Performance Indicators</h4>
            <div className="space-y-3">
              {[
                { name: "Search Latency", value: "< 500ms for 512 images" },
                { name: "Feature Dimension", value: "512-dimensional embeddings" },
                { name: "Database Capacity", value: "Scalable to 10K+ images" },
                { name: "Cross-Modal Support", value: "X-Ray ↔ MRI retrieval" },
              ].map((indicator, idx) => (
                <div key={idx} className="p-3 bg-white rounded-lg border border-amber-100">
                  <p className="font-medium text-sm text-foreground">{indicator.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{indicator.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
