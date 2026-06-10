"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Result {
  id: string
  image: string
  similarity: number
  modality: string
  diagnosis: string
  confidence: number
}

interface ResultCardProps {
  result: Result
  rank: number
  viewMode: "grid" | "list"
}

export default function ResultCard({ result, rank, viewMode }: ResultCardProps) {
  const similarityPercent = (result.similarity * 100).toFixed(1)
  const confidencePercent = (result.confidence * 100).toFixed(0)

  if (viewMode === "list") {
    return (
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="flex gap-4">
          {/* Thumbnail */}
          <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            <img
              src={result.image || "/placeholder.svg"}
              alt={`Result ${rank}`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    #{rank}
                  </Badge>
                  <Badge className="text-xs">{result.modality}</Badge>
                </div>
                <p className="font-semibold text-foreground mt-1 line-clamp-1">{result.diagnosis}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold text-primary">{similarityPercent}%</p>
                <p className="text-xs text-muted-foreground">similarity</p>
              </div>
            </div>

            {/* Metrics */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-muted-foreground">Similarity</span>
                  <span className="font-medium text-foreground">{similarityPercent}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div
                    className="bg-primary h-full rounded-full transition-all"
                    style={{ width: `${result.similarity * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-muted-foreground">Confidence</span>
                  <span className="font-medium text-foreground">{confidencePercent}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div
                    className="bg-accent h-full rounded-full transition-all"
                    style={{ width: `${result.confidence * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  // Grid view
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all">
      <div className="aspect-square bg-muted relative overflow-hidden">
        <img
          src={result.image || "/placeholder.svg"}
          alt={`Result ${rank}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />

        {/* Rank Badge */}
        <div className="absolute top-2 left-2">
          <Badge className="text-xs font-bold">#{rank}</Badge>
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-white">Similarity</span>
                <span className="text-lg font-bold text-primary">{similarityPercent}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-primary h-full rounded-full transition-all"
                  style={{ width: `${result.similarity * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-white">Confidence</span>
                <span className="text-lg font-bold text-accent">{confidencePercent}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-accent h-full rounded-full transition-all"
                  style={{ width: `${result.confidence * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {result.modality}
          </Badge>
          <span className="text-xs font-medium text-muted-foreground">ID: {result.id}</span>
        </div>
        <p className="text-sm font-medium text-foreground line-clamp-2">{result.diagnosis}</p>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Confidence</span>
          <span className="font-semibold text-foreground">{confidencePercent}%</span>
        </div>
      </div>
    </Card>
  )
}
