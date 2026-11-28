import { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Leaf, ArrowLeft, AlertTriangle, Sparkles, CheckCircle2, RotateCcw } from 'lucide-react'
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

// Interactive demo sample presets using real PlantVillage leaf photographs
const sampleLeaves = [
  {
    name: 'Tomato Early Blight',
    crop: 'Tomato',
    emoji: '🍅',
    path: '/samples/tomato_early_blight.jpg',
    filename: 'tomato_early_blight.jpg',
  },
  {
    name: 'Potato Late Blight',
    crop: 'Potato',
    emoji: '🥔',
    path: '/samples/potato_late_blight.jpg',
    filename: 'potato_late_blight.jpg',
  },
  {
    name: 'Corn Common Rust',
    crop: 'Maize (Corn)',
    emoji: '🌽',
    path: '/samples/corn_common_rust.jpg',
    filename: 'corn_common_rust.jpg',
  },
  {
    name: 'Healthy Crop Leaf',
    crop: 'Tomato',
    emoji: '🌿',
    path: '/samples/tomato_healthy.jpg',
    filename: 'tomato_healthy.jpg',
  },
]

// Loads a real sample leaf image from public/samples/ for instant zero-friction testing
async function loadSampleLeafFile(sample: typeof sampleLeaves[0]): Promise<File> {
  const response = await fetch(sample.path)
  if (!response.ok) {
    throw new Error(`Could not load sample image (${sample.filename})`)
  }
  const blob = await response.blob()
  return new File([blob], sample.filename, { type: blob.type || 'image/jpeg' })
}

export default function DetectPage({ language }: DetectPageProps) {
  const navigate = useNavigate()

  // Image state
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  // Prediction state
  const [predictions, setPredictions] = useState<Prediction[] | null>(null)
  const [disclaimer, setDisclaimer] = useState<string | null>(null)
  const [isLoadingPred, setIsLoadingPred] = useState(false)
  const [predError, setPredError] = useState<string | null>(null)

  // Recommendation state
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null)
  const [isLoadingRec, setIsLoadingRec] = useState(false)
  const [recError, setRecError] = useState<string | null>(null)

  const handleImageSelected = useCallback((file: File, url: string) => {
    setImageFile(file)
    setPreviewUrl(url)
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

  const handleSelectSample = async (sample: typeof sampleLeaves[0]) => {
    try {
      const file = await loadSampleLeafFile(sample)
      const url = URL.createObjectURL(file)
      handleImageSelected(file, url)
    } catch (err: unknown) {
      setPredError(extractErrorMessage(err))
    }
  }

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
    <div className="min-h-screen bg-[#FBFBFD] pb-24">
      {/* Sleek Sub-Navbar Header */}
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/60 sticky top-16 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label={tr('backHome', language)}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-bold text-slate-900 text-base sm:text-lg tracking-tight leading-tight">
                {tr('uploadTitle', language)}
              </h1>
              <p className="text-xs text-slate-400">ResNet-18 Vision Model · Gemini Advisory</p>
            </div>
          </div>

          {/* Step Pill Indicators */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
            <span className={`px-3 py-1 rounded-full transition-colors ${
              imageFile ? 'bg-emerald-500/10 text-emerald-800 border border-emerald-500/20' : 'bg-slate-100 text-slate-600'
            }`}>
              1. Photo
            </span>
            <span className="text-slate-300">→</span>
            <span className={`px-3 py-1 rounded-full transition-colors ${
              predictions ? 'bg-emerald-500/10 text-emerald-800 border border-emerald-500/20' : 'bg-slate-100 text-slate-600'
            }`}>
              2. Diagnosis
            </span>
            <span className="text-slate-300">→</span>
            <span className={`px-3 py-1 rounded-full transition-colors ${
              recommendation ? 'bg-emerald-500/10 text-emerald-800 border border-emerald-500/20' : 'bg-slate-100 text-slate-600'
            }`}>
              3. Advisory
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 space-y-6">

        {/* ── STEP 1: Leaf Photo Input Card ──────────────────────────────── */}
        <div className="card p-6 sm:p-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shadow-apple-sm">
                1
              </span>
              <h2 className="font-bold text-slate-900 text-lg tracking-tight">
                {tr('uploadTitle', language)}
              </h2>
            </div>
            {previewUrl && (
              <button
                onClick={handleTryAnother}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replace</span>
              </button>
            )}
          </div>

          <ImageUpload
            language={language}
            onImageSelected={handleImageSelected}
            onImageRemoved={handleImageRemoved}
            previewUrl={previewUrl}
            disabled={isBusy}
          />

          {/* Quick 1-Click Sample Leaf Presets (Game changer for zero-friction demo) */}
          {!previewUrl && (
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>{tr('sampleDemoTitle', language)}</span>
              </div>
              <p className="text-xs text-slate-400 mb-3.5">
                {tr('sampleDemoDesc', language)}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {sampleLeaves.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    disabled={isBusy}
                    className="p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/60 hover:border-emerald-300 text-left transition-all duration-200 group active:scale-95 disabled:opacity-50"
                  >
                    <span className="text-xl block mb-1 group-hover:scale-110 transition-transform">
                      {sample.emoji}
                    </span>
                    <span className="text-xs font-bold text-slate-800 block truncate group-hover:text-emerald-900">
                      {sample.name}
                    </span>
                    <span className="text-[10px] text-slate-400 block truncate">
                      {sample.crop}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Action Trigger: Run Prediction ─────────────────────────────── */}
        {imageFile && !predictions && !isLoadingPred && (
          <button
            onClick={handlePredict}
            className="btn-primary w-full text-base py-4 shadow-apple-lg hover:shadow-glow group animate-fade-in"
          >
            <Leaf className="w-5 h-5 text-emerald-300 group-hover:rotate-12 transition-transform" />
            <span>{tr('uploadAnalyse', language)}</span>
          </button>
        )}

        {/* ── Loading: Prediction ────────────────────────────────────────── */}
        {isLoadingPred && (
          <div className="card p-8 text-center animate-fade-in">
            <LoadingSpinner message={tr('predicting', language)} size="md" />
            <p className="text-xs text-slate-400 mt-2">Connecting to ResNet-18 neural pipeline…</p>
          </div>
        )}

        {/* ── Error: Prediction ──────────────────────────────────────────── */}
        {predError && (
          <div className="card p-6 bg-red-500/10 border border-red-500/25 animate-slide-up">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-red-900">{tr('predError', language)}</h3>
                <p className="text-red-800 text-sm mt-1 leading-relaxed">{predError}</p>
                <p className="text-xs text-red-600 mt-2">
                  Verify the backend service is reachable: <code className="bg-red-100/80 px-1.5 py-0.5 rounded font-mono text-xs">python main.py</code>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 2: Predictions Results ────────────────────────────────── */}
        {predictions && disclaimer && (
          <div className="space-y-6 animate-fade-in">
            <PredictionCard
              predictions={predictions}
              disclaimer={disclaimer}
              language={language}
            />

            {/* Next Action: Synthesize Guidance */}
            {!recommendation && !isLoadingRec && (
              <button
                onClick={handleGetRecommendation}
                className="btn-primary w-full text-base py-4 shadow-apple-lg hover:shadow-glow group"
              >
                <Sparkles className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform" />
                <span>{tr('getGuidance', language)}</span>
              </button>
            )}
          </div>
        )}

        {/* ── Loading: Recommendation ────────────────────────────────────── */}
        {isLoadingRec && (
          <div className="card p-8 text-center animate-fade-in">
            <LoadingSpinner message={tr('loadingRec', language)} size="md" />
            <p className="text-xs text-slate-400 mt-2">Synthesizing verified agricultural measures…</p>
          </div>
        )}

        {/* ── Error: Recommendation ───────────────────────────────────────── */}
        {recError && (
          <div className="card p-6 bg-red-500/10 border border-red-500/25 animate-slide-up">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-red-900">{tr('recError', language)}</h3>
                <p className="text-red-800 text-sm mt-1 leading-relaxed">{recError}</p>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 3: Agronomic Advisory ─────────────────────────────────── */}
        {recommendation && (
          <RecommendationCard recommendation={recommendation} language={language} />
        )}

        {/* ── Final Action Bar ───────────────────────────────────────────── */}
        {(predictions || recommendation) && !isBusy && (
          <div className="flex flex-col sm:flex-row gap-3 pt-4 animate-fade-in">
            <button
              onClick={handleTryAnother}
              className="btn-secondary flex-1 py-3.5 flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-slate-600" />
              <span>{tr('tryAnother', language)}</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="btn-secondary flex-1 py-3.5 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{tr('backHome', language)}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    const axiosErr = err as Error & { response?: { data?: { detail?: string } } }
    if (axiosErr.response?.data?.detail) return axiosErr.response.data.detail
    return err.message
  }
  return 'An unexpected error occurred. Please try again.'
}
