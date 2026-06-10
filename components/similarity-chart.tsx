"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface Result {
  id: string
  similarity: number
  diagnosis: string
}

interface SimilarityChartProps {
  results: Result[]
}

export default function SimilarityChart({ results }: SimilarityChartProps) {
  const chartData = results.map((result, index) => ({
    rank: `#${index + 1}`,
    similarity: Math.round(result.similarity * 100),
    diagnosis: result.diagnosis,
  }))

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Similarity Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="rank" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-card)",
              border: `1px solid var(--color-border)`,
              borderRadius: "var(--radius)",
            }}
            formatter={(value) => `${value}%`}
            labelFormatter={(label) => `${label}`}
          />
          <Bar dataKey="similarity" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
