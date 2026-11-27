import axios from 'axios'
import type { PredictResponse, RecommendationResponse, Language, Prediction } from '../types'

// In development Vite proxies /api → http://localhost:8000
// In production set VITE_API_BASE_URL to the backend URL
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 120_000,  // 2 min – model inference can be slow on first load
})

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await api.get('/health')
    return res.data?.status === 'ok'
  } catch {
    return false
  }
}

export async function predictDisease(imageFile: File): Promise<PredictResponse> {
  const formData = new FormData()
  formData.append('file', imageFile)

  const res = await api.post<PredictResponse>('/predict', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}

export async function getRecommendation(
  predictions: Prediction[],
  language: Language,
): Promise<RecommendationResponse> {
  const res = await api.post<RecommendationResponse>('/recommendations', {
    predictions,
    language,
  })
  return res.data
}
