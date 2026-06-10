"use client"

import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface Metrics {
  avgSimilarity: number
  topSimilarity: number
  minSimilarity: number
  processingTime: number
  featuresExtracted: number
  databaseSize: number
  mAP: number
  recall: number
  precision: number
  similarityRange?: {
    min: number
    max: number
    avg: number
  }
}

interface AnalyticsDashboardProps {
  metrics: Metrics | null
}

export default function AnalyticsDashboard({ metrics }: AnalyticsDashboardProps) {
  if (!metrics) return null

  // Performance metrics data
  const performanceData = [
    { name: "mAP", value: (metrics.mAP * 100).toFixed(1), icon: "📊", color: "var(--color-chart-1)" },
    { name: "Recall", value: (metrics.recall * 100).toFixed(1), icon: "🔍", color: "var(--color-chart-2)" },
    { name: "Precision", value: (metrics.precision * 100).toFixed(1), icon: "✓", color: "var(--color-chart-3)" },
  ]

  // Similarity distribution data
  const similarityData = [
    { name: "Top Match", value: (metrics.topSimilarity * 100).toFixed(1), fill: "var(--color-chart-1)" },
    { name: "Avg Similarity", value: (metrics.avgSimilarity * 100).toFixed(1), fill: "var(--color-chart-2)" },
    { name: "Min Match", value: (metrics.minSimilarity * 100).toFixed(1), fill: "var(--color-chart-3)" },
  ]

  // Performance timeline data (simulated)
  const timelineData = [
    { time: "0ms", similarity: metrics.topSimilarity * 100 },
    { time: "25ms", similarity: ((metrics.topSimilarity + metrics.avgSimilarity) / 2) * 100 },
    { time: "50ms", similarity: metrics.avgSimilarity * 100 },
    { time: "75ms", similarity: ((metrics.avgSimilarity + metrics.minSimilarity) / 2) * 100 },
    { time: `${metrics.processingTime}ms`, similarity: metrics.minSimilarity * 100 },
  ]

  // Metric cards
  const metricCards = [
    {
      label: "Avg Similarity",
      value: `${(metrics.avgSimilarity * 100).toFixed(1)}%`,
      icon: "📊",
      description: "Average match score",
    },
    {
      label: "Top Match",
      value: `${(metrics.topSimilarity * 100).toFixed(1)}%`,
      icon: "🎯",
      description: "Best match score",
    },
    {
      label: "Processing Time",
      value: `${metrics.processingTime}ms`,
      icon: "⚡",
      description: "Query execution time",
    },
    {
      label: "mAP Score",
      value: metrics.mAP.toFixed(3),
      icon: "📈",
      description: "Mean average precision",
    },
    {
      label: "Recall@10",
      value: `${(metrics.recall * 100).toFixed(1)}%`,
      icon: "🔍",
      description: "Recall at top 10",
    },
    {
      label: "Precision@10",
      value: `${(metrics.precision * 100).toFixed(1)}%`,
      icon: "✓",
      description: "Precision at top 10",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Main Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {metricCards.map((metric) => (
          <Card key={metric.label} className="p-4 hover:shadow-md transition-shadow">
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <span className="text-2xl">{metric.icon}</span>
              </div>
              <p className="text-xs text-muted-foreground">{metric.label}</p>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Metrics Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Ranking Metrics</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: `1px solid var(--color-border)`,
                  borderRadius: "var(--radius)",
                }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="value" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Similarity Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Similarity Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={similarityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {similarityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: `1px solid var(--color-border)`,
                  borderRadius: "var(--radius)",
                }}
                formatter={(value) => `${value}%`}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Performance Timeline */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Search Performance Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
            <YAxis
              stroke="var(--color-muted-foreground)"
              label={{ value: "Similarity %", angle: -90, position: "insideLeft" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: `1px solid var(--color-border)`,
                borderRadius: "var(--radius)",
              }}
              formatter={(value) => `${value.toFixed(1)}%`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="similarity"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{ fill: "var(--color-primary)", r: 4 }}
              activeDot={{ r: 6 }}
              name="Similarity Score"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Database & System Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">System Information</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Database Size</span>
              <span className="font-semibold text-foreground">{metrics.databaseSize.toLocaleString()} images</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Features Extracted</span>
              <span className="font-semibold text-foreground">{metrics.featuresExtracted} dimensions</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Processing Time</span>
              <span className="font-semibold text-foreground">{metrics.processingTime}ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Throughput</span>
              <span className="font-semibold text-foreground">
                {((metrics.databaseSize / metrics.processingTime) * 1000).toFixed(0)} img/s
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Quality Metrics</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Mean Avg Precision</span>
              <span className="font-semibold text-foreground">{metrics.mAP.toFixed(3)}</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Recall@10</span>
              <span className="font-semibold text-foreground">{(metrics.recall * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Precision@10</span>
              <span className="font-semibold text-foreground">{(metrics.precision * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Avg Similarity</span>
              <span className="font-semibold text-foreground">{(metrics.avgSimilarity * 100).toFixed(1)}%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Performance Summary */}
      <Card className="p-6 bg-primary/5 border-primary/20">
        <h3 className="text-lg font-semibold text-foreground mb-3">Performance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground mb-1">Search Quality</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-muted rounded-full h-2">
                <div className="bg-primary h-full rounded-full" style={{ width: `${metrics.mAP * 100}%` }} />
              </div>
              <span className="font-semibold text-foreground">{(metrics.mAP * 100).toFixed(0)}%</span>
            </div>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Retrieval Accuracy</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-muted rounded-full h-2">
                <div className="bg-accent h-full rounded-full" style={{ width: `${metrics.precision * 100}%` }} />
              </div>
              <span className="font-semibold text-foreground">{(metrics.precision * 100).toFixed(0)}%</span>
            </div>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Match Coverage</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-muted rounded-full h-2">
                <div className="bg-chart-4 h-full rounded-full" style={{ width: `${metrics.recall * 100}%` }} />
              </div>
              <span className="font-semibold text-foreground">{(metrics.recall * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
