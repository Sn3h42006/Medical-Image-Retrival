"use client"

import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle, AlertTriangle, TrendingUp } from "lucide-react"
import type { ImageValidationResult } from "@/lib/image-validation"

interface ImageValidationWindowProps {
  validation: ImageValidationResult | null
  loading: boolean
}

export default function ImageValidationWindow({ validation, loading }: ImageValidationWindowProps) {
  if (!validation) return null

  const getStatusIcon = () => {
    switch (validation.status) {
      case "valid":
        return <CheckCircle className="w-6 h-6 text-green-500" />
      case "warning":
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />
      case "invalid":
        return <AlertCircle className="w-6 h-6 text-red-500" />
    }
  }

  const getStatusColor = () => {
    switch (validation.status) {
      case "valid":
        return "bg-green-50 border-green-200"
      case "warning":
        return "bg-yellow-50 border-yellow-200"
      case "invalid":
        return "bg-red-50 border-red-200"
    }
  }

  const getStatusText = () => {
    switch (validation.status) {
      case "valid":
        return "Image Valid - Ready for Analysis"
      case "warning":
        return "Image Quality Warning"
      case "invalid":
        return "Image Invalid - Cannot Process"
    }
  }

  const getStatusTextColor = () => {
    switch (validation.status) {
      case "valid":
        return "text-green-700"
      case "warning":
        return "text-yellow-700"
      case "invalid":
        return "text-red-700"
    }
  }

  return (
    <Card className={`p-6 border-2 ${getStatusColor()}`}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        {getStatusIcon()}
        <div>
          <h3 className={`font-semibold text-lg ${getStatusTextColor()}`}>{getStatusText()}</h3>
          <p className="text-sm text-muted-foreground">Image Analysis Report</p>
        </div>
      </div>

      {/* Quality Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Brightness</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${validation.quality.brightness * 100}%` }}
              />
            </div>
            <span className="text-sm font-semibold">{Math.round(validation.quality.brightness * 100)}%</span>
          </div>
        </div>

        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Contrast</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full"
                style={{ width: `${validation.quality.contrast * 100}%` }}
              />
            </div>
            <span className="text-sm font-semibold">{Math.round(validation.quality.contrast * 100)}%</span>
          </div>
        </div>

        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Sharpness</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className="bg-orange-500 h-2 rounded-full"
                style={{ width: `${validation.quality.sharpness * 100}%` }}
              />
            </div>
            <span className="text-sm font-semibold">{Math.round(validation.quality.sharpness * 100)}%</span>
          </div>
        </div>

        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Overall Score</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  validation.quality.overallScore >= 0.7
                    ? "bg-green-500"
                    : validation.quality.overallScore >= 0.5
                      ? "bg-yellow-500"
                      : "bg-red-500"
                }`}
                style={{ width: `${validation.quality.overallScore * 100}%` }}
              />
            </div>
            <span className="text-sm font-semibold">{Math.round(validation.quality.overallScore * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Image Metadata */}
      <div className="bg-white/50 rounded-lg p-3 mb-6">
        <p className="text-xs font-semibold text-foreground mb-2">Image Metadata</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          <div>
            <p className="text-muted-foreground">Resolution</p>
            <p className="font-semibold">
              {validation.metadata.width}×{validation.metadata.height}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">File Size</p>
            <p className="font-semibold">{Math.round(validation.metadata.fileSize)} KB</p>
          </div>
          <div>
            <p className="text-muted-foreground">Aspect Ratio</p>
            <p className="font-semibold">{(validation.metadata.width / validation.metadata.height).toFixed(2)}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Format</p>
            <p className="font-semibold">{validation.metadata.format}</p>
          </div>
        </div>
      </div>

      {/* Issues */}
      {validation.issues.length > 0 && (
        <div className="mb-6">
          <p className="text-xs font-semibold text-foreground mb-2">Issues Detected</p>
          <ul className="space-y-1">
            {validation.issues.map((issue, idx) => (
              <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendations */}
      {validation.recommendations.length > 0 && (
        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Recommendations
          </p>
          <ul className="space-y-1">
            {validation.recommendations.map((rec, idx) => (
              <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Status Message */}
      <div className="mt-4 pt-4 border-t border-current/10">
        {validation.status === "valid" && (
          <p className="text-sm text-green-700 font-medium">
            ✓ Image quality is excellent. Proceeding with similarity search...
          </p>
        )}
        {validation.status === "warning" && (
          <p className="text-sm text-yellow-700 font-medium">
            ⚠ Image quality is acceptable but could be improved. Results may be less accurate.
          </p>
        )}
        {validation.status === "invalid" && (
          <p className="text-sm text-red-700 font-medium">
            ✗ Image quality is too poor for reliable analysis. Please upload a different image.
          </p>
        )}
      </div>
    </Card>
  )
}
