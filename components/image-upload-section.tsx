"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ImageUploadSectionProps {
  onSearch: (imageData: string) => void
  loading: boolean
  selectedModality: "xray" | "mri"
  onModalityChange: (modality: "xray" | "mri") => void
  queryImage: string | null
}

export default function ImageUploadSection({
  onSearch,
  loading,
  selectedModality,
  onModalityChange,
  queryImage,
}: ImageUploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const imageData = e.target?.result as string
      onSearch(imageData)
    }
    reader.readAsDataURL(file)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  return (
    <div className="space-y-6">
      {/* Modality Selection */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3">Imaging Modality</h3>
        <div className="grid grid-cols-2 gap-2">
          {(["xray", "mri"] as const).map((modality) => (
            <button
              key={modality}
              onClick={() => onModalityChange(modality)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedModality === modality
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {modality === "xray" && "X-Ray"}
              {modality === "mri" && "MRI"}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          {selectedModality === "xray"
            ? "Chest X-Ray imaging for lung and thoracic analysis"
            : "Brain MRI imaging for neurological assessment"}
        </p>
      </Card>

      {/* Upload Area */}
      <Card
        className={`p-8 border-2 border-dashed transition-all cursor-pointer ${
          dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          className="hidden"
        />

        <div className="text-center space-y-3">
          <div className="text-4xl">📷</div>
          <div>
            <p className="font-semibold text-foreground">Upload Query Image</p>
            <p className="text-sm text-muted-foreground">Drag and drop or click to select</p>
          </div>
          <p className="text-xs text-muted-foreground">Supports JPG, PNG, DICOM</p>
        </div>
      </Card>

      {/* Query Image Preview */}
      {queryImage && (
        <Card className="p-4 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Query Image</h3>
          <div className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden">
            <img src={queryImage || "/placeholder.svg"} alt="Query" className="w-full h-full object-cover" />
          </div>
          <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="w-full" disabled={loading}>
            {loading ? "Searching..." : "Change Image"}
          </Button>
        </Card>
      )}

      {/* Info Card */}
      <Card className="p-4 bg-primary/5 border-primary/20">
        <h4 className="text-sm font-semibold text-foreground mb-2">How it works</h4>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>✓ CNN extracts deep features</li>
          <li>✓ Computes similarity scores</li>
          <li>✓ Returns top-K matches</li>
          <li>✓ Displays metrics</li>
        </ul>
      </Card>
    </div>
  )
}
