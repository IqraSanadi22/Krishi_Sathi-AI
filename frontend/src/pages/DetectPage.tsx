import { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Leaf, ArrowLeft, AlertTriangle } from 'lucide-react'
import type { Language, Prediction, RecommendationResponse } from '../types'
import { tr } from '../types/translations'
import ImageUpload from '../components/ImageUpload'
import PredictionCard from '../components/PredictionCard'
import RecommendationCard from '../components/RecommendationCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { predictDisease, getRecommendation } from '../hooks/useApi'

interface DetectPageProps {
  language: Language
}

export default function DetectPage({ language }: DetectPageProps) {
  const navigate = useNavigate()

  // Image state
  const [imageFile,    setImageFile]    = useState<File | null>(null)
  const [previewUrl,   setPreviewUrl]   = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  // Prediction state
  const [predictions,  setPredictions]  = useState<Prediction[] | null>(null)
  const [disclaimer,   setDisclaimer]   = useState<string | null>(null)
  const [isLoadingPred, setIsLoadingPred] = useState(false)
  const [predError,    setPredError]    = useState<string | null>(null)

  // Recommendation state
  const [recommendation,  setRecommendation]  = useState<RecommendationResponse | null>(null)
  const [isLoadingRec,    setIsLoadingRec]    = useState(false)
  const [recError,        setRecError]        = useState<string | null>(null)

  const handleImageSelected = useCallback((file: File, url: string) => {
    setImageFile(file)
    setPreviewUrl(url)
    // Reset downstream results when a new image is chosen
    setPredictions(null)
    setDisclaimer(null)
    setRecommendation(null)
    setPredError(null)
    setRecError(null)
  }, [])

  const handleImageRemoved = useCallback(() => {
    setImageFile(null)
    setPreviewUrl(null)
    setPredictions(null)
    setDisclaimer(null)
    setRecommendation(null)
    setPredError(null)
    setRecError(null)
  }, [])

  const handlePredict = async () => {
    if (!imageFile) return
    setIsLoadingPred(true)
    setPredError(null)
    setPredictions(null)
    setRecommendation(null)

    try {
      const result = await predictDisease(imageFile)
      setPredictions(result.predictions)
      setDisclaimer(result.disclaimer)
    } catch (err: unknown) {
      const msg = extractErrorMessage(err)
      setPredError(msg)
    } finally {
      setIsLoadingPred(false)
    }
  }

  const handleGetRecommendation = async () => {
    if (!predictions?.length) return
    setIsLoadingRec(true)
    setRecError(null)
    setRecommendation(null)

    try {
      const result = await getRecommendation(predictions, language)
      setRecommendation(result)
    } catch (err: unknown) {
      const msg = extractErrorMessage(err)
      setRecError(msg)
    } finally {
      setIsLoadingRec(false)
    }
  }

  const handleTryAnother = () => {
    handleImageRemoved()
  }

  const isBusy = isLoadingPred || isLoadingRec

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="text-gray-500 hover:text-green-700 transition-colors p-1 rounded-lg hover:bg-gray-100"
            aria-label={tr('backHome', language)}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900 leading-tight">{tr('uploadTitle', language)}</h1>
              <p className="text-xs text-gray-400">{tr('appName', language)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* ── Step 1: Image Upload ───────────────────────────────────────── */}
        <div className="card">
          <div className="p-5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 bg-green-600 text-white text-sm font-bold rounded-full
                               flex items-center justify-center">1</span>
              <h2 className="font-semibold text-gray-900">{tr('uploadTitle', language)}</h2>
            </div>
          </div>
          <div className="p-5">
            <ImageUpload
              language={language}
              onImageSelected={handleImageSelected}
              onImageRemoved={handleImageRemoved}
              previewUrl={previewUrl}
              disabled={isBusy}
            />
          </div>
        </div>

        {/* ── Analyse button ─────────────────────────────────────────────── */}
        {imageFile && !predictions && !isLoadingPred && (
          <button onClick={handlePredict} className="btn-primary w-full text-base flex items-center justify-center gap-2">
            <Leaf className="w-5 h-5" />
            {tr('uploadAnalyse', language)}
          </button>
        )}

        {/* ── Loading: Prediction ────────────────────────────────────────── */}
        {isLoadingPred && (
          <div className="card">
            <LoadingSpinner message={tr('predicting', language)} size="md" />
          </div>
        )}

        {/* ── Prediction error ───────────────────────────────────────────── */}
        {predError && (
          <div className="card p-5 bg-red-50 border border-red-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-800">{tr('predError', language)}</h3>
                <p className="text-red-700 text-sm mt-1">{predError}</p>
                <p className="text-red-600 text-xs mt-2">
                  Make sure the backend is running: <code className="bg-red-100 px-1 rounded">python main.py</code>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 2: Predictions ────────────────────────────────────────── */}
        {predictions && disclaimer && (
          <>
            <PredictionCard
              predictions={predictions}
              disclaimer={disclaimer}
              language={language}
            />

            {/* Get recommendation button */}
            {!recommendation && !isLoadingRec && (
              <button
                onClick={handleGetRecommendation}
                className="btn-primary w-full text-base flex items-center justify-center gap-2"
              >
                <Leaf className="w-5 h-5" />
                {tr('getGuidance', language)}
              </button>
            )}
          </>
        )}

        {/* ── Loading: Recommendation ────────────────────────────────────── */}
        {isLoadingRec && (
          <div className="card">
            <LoadingSpinner message={tr('loadingRec', language)} size="md" />
          </div>
        )}

        {/* ── Recommendation error ───────────────────────────────────────── */}
        {recError && (
          <div className="card p-5 bg-red-50 border border-red-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-800">{tr('recError', language)}</h3>
                <p className="text-red-700 text-sm mt-1">{recError}</p>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 3: Recommendation ─────────────────────────────────────── */}
        {recommendation && (
          <RecommendationCard recommendation={recommendation} language={language} />
        )}

        {/* ── Action buttons after results ───────────────────────────────── */}
        {(predictions || recommendation) && !isBusy && (
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={handleTryAnother} className="btn-secondary flex-1 flex items-center justify-center gap-2">
              {tr('tryAnother', language)}
            </button>
            <button onClick={() => navigate('/')} className="btn-secondary flex-1 flex items-center justify-center gap-2">
              {tr('backHome', language)}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Helpers ────────────────────────────────────────────────────────────────────
function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    // Axios errors expose response data
    const axiosErr = err as Error & { response?: { data?: { detail?: string } } }
    if (axiosErr.response?.data?.detail) return axiosErr.response.data.detail
    return err.message
  }
  return 'An unexpected error occurred. Please try again.'
}
