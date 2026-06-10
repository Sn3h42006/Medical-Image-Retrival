"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import ResultCard from "@/components/result-card"
import SimilarityChart from "@/components/similarity-chart"
import ResultsFilter, { type FilterOptions } from "@/components/results-filter"

interface Result {
  id: string
  image: string
  similarity: number
  modality: string
  diagnosis: string
  confidence: number
}

interface ResultsGalleryProps {
  results: Result[]
  loading: boolean
  queryImage: string | null
}

type SortOption = "similarity" | "confidence" | "diagnosis"

export default function ResultsGallery({ results, loading, queryImage }: ResultsGalleryProps) {
  const [sortBy, setSortBy] = useState<SortOption>("similarity")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filters, setFilters] = useState<FilterOptions>({
    minSimilarity: 0,
    minConfidence: 0,
    selectedDiagnoses: new Set(),
  })

  const filteredResults = useMemo(() => {
    return results.filter((result) => {
      if (result.similarity < filters.minSimilarity) return false
      if (result.confidence < filters.minConfidence) return false
      if (filters.selectedDiagnoses.size > 0 && !filters.selectedDiagnoses.has(result.diagnosis)) {
        return false
      }
      return true
    })
  }, [results, filters])

  const sortedResults = [...filteredResults].sort((a, b) => {
    switch (sortBy) {
      case "confidence":
        return b.confidence - a.confidence
      case "diagnosis":
        return a.diagnosis.localeCompare(b.diagnosis)
      case "similarity":
      default:
        return b.similarity - a.similarity
    }
  })

  const uniqueDiagnoses = Array.from(new Set(results.map((r) => r.diagnosis)))

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-foreground">Similar Cases Found</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {filteredResults.length} of {results.length} results
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Sort Options */}
            <div className="flex gap-2">
              {(["similarity", "confidence", "diagnosis"] as const).map((option) => (
                <Button
                  key={option}
                  variant={sortBy === option ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy(option)}
                  className="text-xs"
                >
                  {option === "similarity" && "Similarity"}
                  {option === "confidence" && "Confidence"}
                  {option === "diagnosis" && "Diagnosis"}
                </Button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="text-xs"
              >
                Grid
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="text-xs"
              >
                List
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Content with Filter Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Sidebar */}
        <div className="lg:col-span-1">
          <ResultsFilter diagnoses={uniqueDiagnoses} onFilterChange={setFilters} />
        </div>

        {/* Results Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Similarity Distribution Chart */}
          {filteredResults.length > 0 && <SimilarityChart results={filteredResults} />}

          {/* Results Display */}
          {loading ? (
            <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"} gap-4`}>
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className={viewMode === "grid" ? "aspect-square rounded-lg" : "h-24 rounded-lg"} />
              ))}
            </div>
          ) : sortedResults.length > 0 ? (
            <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"} gap-4`}>
              {sortedResults.map((result, index) => (
                <ResultCard key={result.id} result={result} rank={index + 1} viewMode={viewMode} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center border-dashed">
              <p className="text-muted-foreground">
                {results.length > 0 ? "No results match your filters. Try adjusting them." : "No results found."}
              </p>
            </Card>
          )}

          {/* Results Summary */}
          {filteredResults.length > 0 && (
            <Card className="p-4 bg-muted/50">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Avg Similarity</p>
                  <p className="text-lg font-bold text-foreground">
                    {(
                      (filteredResults.reduce((sum, r) => sum + r.similarity, 0) / filteredResults.length) *
                      100
                    ).toFixed(1)}
                    %
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Top Match</p>
                  <p className="text-lg font-bold text-foreground">
                    {(filteredResults[0]?.similarity * 100).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Avg Confidence</p>
                  <p className="text-lg font-bold text-foreground">
                    {(
                      (filteredResults.reduce((sum, r) => sum + r.confidence, 0) / filteredResults.length) *
                      100
                    ).toFixed(0)}
                    %
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Results</p>
                  <p className="text-lg font-bold text-foreground">{filteredResults.length}</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
