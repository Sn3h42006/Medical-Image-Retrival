"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export interface FilterOptions {
  minSimilarity: number
  minConfidence: number
  selectedDiagnoses: Set<string>
}

interface ResultsFilterProps {
  diagnoses: string[]
  onFilterChange: (filters: FilterOptions) => void
}

export default function ResultsFilter({ diagnoses, onFilterChange }: ResultsFilterProps) {
  const [minSimilarity, setMinSimilarity] = useState(0)
  const [minConfidence, setMinConfidence] = useState(0)
  const [selectedDiagnoses, setSelectedDiagnoses] = useState<Set<string>>(new Set())

  const handleSimilarityChange = (value: number[]) => {
    const newValue = value[0]
    setMinSimilarity(newValue)
    onFilterChange({
      minSimilarity: newValue,
      minConfidence,
      selectedDiagnoses,
    })
  }

  const handleConfidenceChange = (value: number[]) => {
    const newValue = value[0]
    setMinConfidence(newValue)
    onFilterChange({
      minSimilarity,
      minConfidence: newValue,
      selectedDiagnoses,
    })
  }

  const handleDiagnosisToggle = (diagnosis: string) => {
    const newSelected = new Set(selectedDiagnoses)
    if (newSelected.has(diagnosis)) {
      newSelected.delete(diagnosis)
    } else {
      newSelected.add(diagnosis)
    }
    setSelectedDiagnoses(newSelected)
    onFilterChange({
      minSimilarity,
      minConfidence,
      selectedDiagnoses: newSelected,
    })
  }

  const handleReset = () => {
    setMinSimilarity(0)
    setMinConfidence(0)
    setSelectedDiagnoses(new Set())
    onFilterChange({
      minSimilarity: 0,
      minConfidence: 0,
      selectedDiagnoses: new Set(),
    })
  }

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Filters</h3>
        <Button variant="ghost" size="sm" onClick={handleReset} className="text-xs">
          Reset
        </Button>
      </div>

      {/* Similarity Threshold */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Min Similarity</Label>
          <span className="text-sm font-semibold text-primary">{(minSimilarity * 100).toFixed(0)}%</span>
        </div>
        <Slider
          value={[minSimilarity]}
          onValueChange={handleSimilarityChange}
          min={0}
          max={1}
          step={0.05}
          className="w-full"
        />
      </div>

      {/* Confidence Threshold */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Min Confidence</Label>
          <span className="text-sm font-semibold text-accent">{(minConfidence * 100).toFixed(0)}%</span>
        </div>
        <Slider
          value={[minConfidence]}
          onValueChange={handleConfidenceChange}
          min={0}
          max={1}
          step={0.05}
          className="w-full"
        />
      </div>

      {/* Diagnosis Filter */}
      {diagnoses.length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Diagnoses</Label>
          <div className="space-y-2">
            {diagnoses.map((diagnosis) => (
              <div key={diagnosis} className="flex items-center space-x-2">
                <Checkbox
                  id={diagnosis}
                  checked={selectedDiagnoses.has(diagnosis)}
                  onCheckedChange={() => handleDiagnosisToggle(diagnosis)}
                />
                <Label htmlFor={diagnosis} className="text-sm cursor-pointer font-normal">
                  {diagnosis}
                </Label>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
