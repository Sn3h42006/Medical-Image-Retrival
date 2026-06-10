// Image validation and quality assessment utilities

export interface ImageValidationResult {
  isValid: boolean
  status: "valid" | "invalid" | "warning"
  issues: string[]
  quality: {
    brightness: number
    contrast: number
    sharpness: number
    overallScore: number
  }
  metadata: {
    width: number
    height: number
    format: string
    fileSize: number
  }
  recommendations: string[]
}

export async function validateImage(imageData: string): Promise<ImageValidationResult> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext("2d")

      if (!ctx) {
        resolve({
          isValid: false,
          status: "invalid",
          issues: ["Failed to process image"],
          quality: { brightness: 0, contrast: 0, sharpness: 0, overallScore: 0 },
          metadata: { width: 0, height: 0, format: "unknown", fileSize: 0 },
          recommendations: ["Please try uploading a different image"],
        })
        return
      }

      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, img.width, img.height)
      const data = imageData.data

      // Calculate image quality metrics
      const quality = calculateImageQuality(data, img.width, img.height)
      const issues: string[] = []
      const recommendations: string[] = []

      // Validate dimensions
      if (img.width < 64 || img.height < 64) {
        issues.push("Image resolution too low (minimum 64x64 pixels)")
        recommendations.push("Use a higher resolution image")
      }

      if (img.width > 4096 || img.height > 4096) {
        issues.push("Image resolution too high (maximum 4096x4096 pixels)")
        recommendations.push("Resize the image to a smaller resolution")
      }

      // Validate aspect ratio (medical images should be roughly square or rectangular)
      const aspectRatio = img.width / img.height
      if (aspectRatio < 0.5 || aspectRatio > 2) {
        issues.push("Unusual aspect ratio detected")
        recommendations.push("Ensure the image is a proper medical scan")
      }

      // Check brightness
      if (quality.brightness < 0.2) {
        issues.push("Image is too dark")
        recommendations.push("Use a brighter or better-lit image")
      } else if (quality.brightness > 0.95) {
        issues.push("Image is too bright or overexposed")
        recommendations.push("Use an image with better exposure")
      }

      // Check contrast
      if (quality.contrast < 0.1) {
        issues.push("Low contrast detected")
        recommendations.push("Use an image with better contrast")
      }

      // Check sharpness
      if (quality.sharpness < 0.15) {
        issues.push("Image appears blurry or out of focus")
        recommendations.push("Use a clearer, sharper image")
      }

      // Determine overall status
      let status: "valid" | "invalid" | "warning" = "valid"
      if (issues.length > 2 || quality.overallScore < 0.4) {
        status = "invalid"
      } else if (issues.length > 0 || quality.overallScore < 0.6) {
        status = "warning"
      }

      const fileSize = imageData.length / 1024 // Approximate size in KB

      resolve({
        isValid: status !== "invalid",
        status,
        issues,
        quality,
        metadata: {
          width: img.width,
          height: img.height,
          format: "image",
          fileSize,
        },
        recommendations,
      })
    }

    img.onerror = () => {
      resolve({
        isValid: false,
        status: "invalid",
        issues: ["Failed to load image - file may be corrupted"],
        quality: { brightness: 0, contrast: 0, sharpness: 0, overallScore: 0 },
        metadata: { width: 0, height: 0, format: "unknown", fileSize: 0 },
        recommendations: ["Try uploading a different image file"],
      })
    }

    img.src = imageData
  })
}

function calculateImageQuality(
  data: Uint8ClampedArray,
  width: number,
  height: number,
): { brightness: number; contrast: number; sharpness: number; overallScore: number } {
  let brightness = 0
  let contrast = 0
  let sharpness = 0

  // Calculate brightness (average pixel value)
  let sum = 0
  for (let i = 0; i < data.length; i += 4) {
    const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114
    sum += gray
  }
  brightness = sum / (data.length / 4) / 255

  // Calculate contrast (standard deviation)
  let variance = 0
  const mean = brightness * 255
  for (let i = 0; i < data.length; i += 4) {
    const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114
    variance += Math.pow(gray - mean, 2)
  }
  contrast = Math.sqrt(variance / (data.length / 4)) / 255

  // Calculate sharpness (edge detection using Laplacian)
  let edgeSum = 0
  let edgeCount = 0
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = (y * width + x) * 4
      const center = data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114

      const neighbors = [
        data[(y - 1) * width + x] * 0.299 +
          data[(y - 1) * width + x + 1] * 0.587 +
          data[(y - 1) * width + x + 2] * 0.114,
        data[(y + 1) * width + x] * 0.299 +
          data[(y + 1) * width + x + 1] * 0.587 +
          data[(y + 1) * width + x + 2] * 0.114,
        data[y * width + (x - 1)] * 0.299 +
          data[y * width + (x - 1) + 1] * 0.587 +
          data[y * width + (x - 1) + 2] * 0.114,
        data[y * width + (x + 1)] * 0.299 +
          data[y * width + (x + 1) + 1] * 0.587 +
          data[y * width + (x + 1) + 2] * 0.114,
      ]

      const laplacian = Math.abs(4 * center - neighbors.reduce((a, b) => a + b, 0))
      edgeSum += laplacian
      edgeCount++
    }
  }
  sharpness = Math.min(1, edgeSum / edgeCount / 255)

  // Calculate overall quality score
  const overallScore = (brightness * 0.3 + contrast * 0.4 + sharpness * 0.3) * 0.8 + 0.2

  return {
    brightness: Math.min(1, Math.max(0, brightness)),
    contrast: Math.min(1, Math.max(0, contrast)),
    sharpness: Math.min(1, Math.max(0, sharpness)),
    overallScore: Math.min(1, Math.max(0, overallScore)),
  }
}
