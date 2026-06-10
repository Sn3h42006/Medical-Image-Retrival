export interface FeatureVector {
  id: string
  features: number[]
  metadata?: Record<string, any>
}

export interface SimilarityResult {
  id: string
  similarity: number
  distance: number
  rank: number
}

/**
 * Normalize feature vector to unit length
 */
export function normalizeFeatures(features: number[]): number[] {
  const norm = Math.sqrt(features.reduce((sum, f) => sum + f * f, 0))
  return norm > 0 ? features.map((f) => f / norm) : features
}

/**
 * Compute cosine similarity between two feature vectors
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  let dotProduct = 0
  let normA = 0
  let normB = 0

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i]
    normA += a[i] * a[i]
    normB += b[i] * b[i]
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB)
  return denominator > 0 ? dotProduct / denominator : 0
}

/**
 * Compute Euclidean distance between two feature vectors
 */
export function euclideanDistance(a: number[], b: number[]): number {
  let sum = 0
  for (let i = 0; i < a.length; i++) {
    const diff = a[i] - b[i]
    sum += diff * diff
  }
  return Math.sqrt(sum)
}

/**
 * Compute Manhattan distance between two feature vectors
 */
export function manhattanDistance(a: number[], b: number[]): number {
  let sum = 0
  for (let i = 0; i < a.length; i++) {
    sum += Math.abs(a[i] - b[i])
  }
  return sum
}

/**
 * Search for similar items in a database
 */
export function searchSimilar(
  queryFeatures: number[],
  database: FeatureVector[],
  topK = 10,
  metric: "cosine" | "euclidean" | "manhattan" = "cosine",
): SimilarityResult[] {
  const results = database.map((item) => {
    let similarity: number
    let distance: number

    if (metric === "cosine") {
      similarity = cosineSimilarity(queryFeatures, item.features)
      distance = 1 - similarity
    } else if (metric === "euclidean") {
      distance = euclideanDistance(queryFeatures, item.features)
      similarity = 1 / (1 + distance)
    } else {
      distance = manhattanDistance(queryFeatures, item.features)
      similarity = 1 / (1 + distance)
    }

    return {
      id: item.id,
      similarity,
      distance,
      rank: 0,
    }
  })

  // Sort by similarity (descending) and assign ranks
  results.sort((a, b) => b.similarity - a.similarity)
  results.forEach((result, index) => {
    result.rank = index + 1
  })

  return results.slice(0, topK)
}

/**
 * Compute average precision for ranking results
 */
export function computeAveragePrecision(results: SimilarityResult[], relevantIds: Set<string>): number {
  let sumPrecision = 0
  let relevantCount = 0

  for (let i = 0; i < results.length; i++) {
    if (relevantIds.has(results[i].id)) {
      relevantCount++
      sumPrecision += relevantCount / (i + 1)
    }
  }

  return relevantCount > 0 ? sumPrecision / relevantCount : 0
}

/**
 * Compute recall at K
 */
export function computeRecallAtK(results: SimilarityResult[], relevantIds: Set<string>, k: number): number {
  const topK = results.slice(0, k)
  const relevantInTopK = topK.filter((r) => relevantIds.has(r.id)).length
  return relevantIds.size > 0 ? relevantInTopK / relevantIds.size : 0
}

/**
 * Compute precision at K
 */
export function computePrecisionAtK(results: SimilarityResult[], relevantIds: Set<string>, k: number): number {
  const topK = results.slice(0, k)
  const relevantInTopK = topK.filter((r) => relevantIds.has(r.id)).length
  return k > 0 ? relevantInTopK / k : 0
}
