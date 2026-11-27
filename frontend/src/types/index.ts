// Shared TypeScript types used throughout the application

export type Language = 'en' | 'kn' | 'hi'

export interface Prediction {
  label: string
  score: number
}

export interface PredictResponse {
  predictions: Prediction[]
  model_id: string
  disclaimer: string
}

export interface RecommendationResponse {
  recommendation: string
  language: Language
  source: 'gemini' | 'fallback'
}

export interface AppState {
  language: Language
  imageFile: File | null
  imagePreviewUrl: string | null
  predictions: Prediction[] | null
  disclaimer: string | null
  recommendation: RecommendationResponse | null
  isLoadingPredict: boolean
  isLoadingRec: boolean
  predictError: string | null
  recError: string | null
}
