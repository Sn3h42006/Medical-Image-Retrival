"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"

interface SystemConfig {
  dataset: string
  modelArchitecture: string
  deployment: string
  featureStorage: string
  evaluationFocus: string[]
  scope: string
}

interface SystemConfigProps {
  onConfigChange?: (config: SystemConfig) => void
}

export default function SystemConfig({ onConfigChange }: SystemConfigProps) {
  const [expanded, setExpanded] = useState(false)
  const [config, setConfig] = useState<SystemConfig>({
    dataset: "chexpert",
    modelArchitecture: "resnet50",
    deployment: "vercel-web",
    featureStorage: "memory",
    evaluationFocus: ["map", "precision"],
    scope: "mvp",
  })

  const handleConfigChange = (key: keyof SystemConfig, value: any) => {
    const newConfig = { ...config, [key]: value }
    setConfig(newConfig)
    onConfigChange?.(newConfig)
  }

  const configInfo = {
    dataset: [
      { value: "chexpert", label: "ChexPert", description: "Chest X-ray dataset (224,316 images)" },
      { value: "imagenet-medical", label: "ImageNet Medical", description: "Multi-modality medical images" },
      { value: "demo-sample", label: "Demo Sample", description: "Small demo dataset (8 images)" },
      { value: "custom", label: "Custom Dataset", description: "Upload your own medical images" },
    ],
    modelArchitecture: [
      { value: "resnet50", label: "ResNet-50", description: "Transfer learning from ImageNet" },
      { value: "densenet121", label: "DenseNet-121", description: "Efficient feature extraction" },
      { value: "vgg16", label: "VGG-16", description: "Deep convolutional features" },
      { value: "medical-pretrained", label: "Medical Pre-trained", description: "Medical-specific CNN" },
    ],
    deployment: [
      { value: "vercel-web", label: "Vercel (Web)", description: "Cloud-based, real-time inference" },
      { value: "local", label: "Local Server", description: "Self-hosted, full control" },
      { value: "hybrid", label: "Hybrid", description: "Local storage + cloud inference" },
    ],
    featureStorage: [
      { value: "memory", label: "In-Memory", description: "Fast access, limited scale" },
      { value: "supabase", label: "Supabase Vector DB", description: "Scalable PostgreSQL with vectors" },
      { value: "upstash", label: "Upstash Redis", description: "Serverless vector search" },
      { value: "file-based", label: "File-Based Index", description: "JSON/HDF5 feature index" },
    ],
    scope: [
      { value: "mvp", label: "MVP (Proof of Concept)", description: "Quick prototype, limited features" },
      { value: "production", label: "Production Ready", description: "Full features, optimization, monitoring" },
    ],
  }

  return (
    <Card className="border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
      <div className="p-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between hover:opacity-80 transition-opacity"
        >
          <div className="text-left">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <span className="text-xl">⚙️</span> System Configuration
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Current Setup: {configInfo.dataset.find((d) => d.value === config.dataset)?.label} •{" "}
              {configInfo.modelArchitecture.find((m) => m.value === config.modelArchitecture)?.label}
            </p>
          </div>
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {expanded && (
          <div className="mt-6 space-y-6 pt-6 border-t border-border">
            {/* Dataset Selection */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-3 block">1. Dataset & Data Source</label>
              <div className="grid grid-cols-1 gap-2">
                {configInfo.dataset.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleConfigChange("dataset", option.value)}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${
                      config.dataset === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium text-foreground">{option.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Model Architecture */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-3 block">2. Model Architecture</label>
              <div className="grid grid-cols-1 gap-2">
                {configInfo.modelArchitecture.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleConfigChange("modelArchitecture", option.value)}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${
                      config.modelArchitecture === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium text-foreground">{option.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Deployment */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-3 block">3. Deployment & Interface</label>
              <div className="grid grid-cols-1 gap-2">
                {configInfo.deployment.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleConfigChange("deployment", option.value)}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${
                      config.deployment === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium text-foreground">{option.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Storage */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-3 block">4. Feature Storage & Retrieval</label>
              <div className="grid grid-cols-1 gap-2">
                {configInfo.featureStorage.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleConfigChange("featureStorage", option.value)}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${
                      config.featureStorage === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium text-foreground">{option.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Evaluation Metrics */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-3 block">5. Evaluation Metrics Focus</label>
              <div className="grid grid-cols-2 gap-2">
                {["map", "precision", "recall", "f1-score"].map((metric) => (
                  <button
                    key={metric}
                    onClick={() => {
                      const updated = config.evaluationFocus.includes(metric)
                        ? config.evaluationFocus.filter((m) => m !== metric)
                        : [...config.evaluationFocus, metric]
                      handleConfigChange("evaluationFocus", updated)
                    }}
                    className={`p-3 rounded-lg border-2 transition-all text-sm font-medium capitalize ${
                      config.evaluationFocus.includes(metric)
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background hover:border-primary/50 text-muted-foreground"
                    }`}
                  >
                    {metric === "map" ? "mAP" : metric === "f1-score" ? "F1-Score" : metric}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Mean Average Precision (mAP), Precision@K, Recall@K, and F1-Score metrics will be tracked
              </p>
            </div>

            {/* Project Scope */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-3 block">6. Project Scope</label>
              <div className="grid grid-cols-1 gap-2">
                {configInfo.scope.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleConfigChange("scope", option.value)}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${
                      config.scope === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium text-foreground">{option.label}</div>
                    <div className="text-xs text-muted-foreground mt-1">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <h4 className="font-semibold text-sm text-foreground mb-3">Configuration Summary</h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-muted-foreground">Dataset:</span>
                  <p className="font-medium text-foreground">
                    {configInfo.dataset.find((d) => d.value === config.dataset)?.label}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Model:</span>
                  <p className="font-medium text-foreground">
                    {configInfo.modelArchitecture.find((m) => m.value === config.modelArchitecture)?.label}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Deployment:</span>
                  <p className="font-medium text-foreground">
                    {configInfo.deployment.find((d) => d.value === config.deployment)?.label}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Storage:</span>
                  <p className="font-medium text-foreground">
                    {configInfo.featureStorage.find((s) => s.value === config.featureStorage)?.label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
