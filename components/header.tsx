"use client"

import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

export default function Header() {
  const systemStatus = {
    model: "ResNet-50 + DenseNet-121",
    database: "In-Memory (512 images)",
    latency: "< 500ms",
    features: ["X-Ray", "MRI", "Real-time Analytics"],
  }

  return (
    <header className="border-b border-border bg-gradient-to-r from-card/50 to-card/30 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <span className="text-2xl">🏥</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">MedImage CBIR</h1>
                <p className="text-sm text-muted-foreground">
                  Deep Learning-Based Content-Based Image Retrieval for Medical Diagnostics
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 justify-end">
              {systemStatus.features.map((feature) => (
                <Badge key={feature} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  {feature}
                </Badge>
              ))}
            </div>

            <div className="text-right space-y-1 text-xs">
              <div className="flex items-center gap-2 justify-end">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-muted-foreground">
                  Model: <span className="font-medium text-foreground">{systemStatus.model}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 justify-end">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-muted-foreground">
                  Database: <span className="font-medium text-foreground">{systemStatus.database}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 justify-end">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-muted-foreground">
                  Search Time: <span className="font-medium text-foreground">{systemStatus.latency}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
