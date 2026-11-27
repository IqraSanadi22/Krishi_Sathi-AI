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

// Interactive demo sample presets for instant 1-click testing
const sampleLeaves = [
  {
    name: 'Tomato Early Blight',
    crop: 'Tomato',
    emoji: '🍅',
    hue: '#438945',
    spotColor: '#4a2c11',
    spots: true,
  },
  {
    name: 'Potato Late Blight',
    crop: 'Potato',
    emoji: '🥔',
    hue: '#2f6930',
    spotColor: '#20160a',
    spots: true,
  },
  {
    name: 'Corn Common Rust',
    crop: 'Maize (Corn)',
    emoji: '🌽',
    hue: '#638c35',
    spotColor: '#b84a14',
    spots: true,
  },
  {
    name: 'Healthy Crop Leaf',
    crop: 'Tomato',
    emoji: '🌿',
    hue: '#258a36',
    spotColor: '#258a36',
    spots: false,
  },
]

// Generates an in-memory sample leaf image file for instant zero-friction testing
function createSampleLeafFile(sample: typeof sampleLeaves[0]): Promise<File> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    canvas.width = 320
    canvas.height = 320
    const ctx = canvas.getContext('2d')

    if (ctx) {
      // Natural soft background
      ctx.fillStyle = '#f1f5f9'
      ctx.fillRect(0, 0, 320, 320)

      // Draw leaf shape
      ctx.save()
      ctx.translate(160, 160)
      ctx.beginPath()
      ctx.moveTo(0, -110)
      ctx.bezierCurveTo(90, -70, 95, 60, 0, 115)
      ctx.bezierCurveTo(-95, 60, -90, -70, 0, -110)
      ctx.fillStyle = sample.hue
      ctx.fill()

      // Leaf main vein
      ctx.beginPath()
      ctx.moveTo(0, -100)
      ctx.lineTo(0, 100)
      ctx.strokeStyle = 'rgba(255,255,255,0.45)'
      ctx.lineWidth = 3
      ctx.stroke()

      // Secondary veins
      for (let y = -70; y <= 70; y += 30) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(45, y - 25)
        ctx.moveTo(0, y)
        ctx.lineTo(-45, y - 25)
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'
        ctx.lineWidth = 1.8
        ctx.stroke()
      }

      // Disease spots if applicable
      if (sample.spots) {
        ctx.fillStyle = sample.spotColor
        const spotCoords = [
          { x: 22, y: -25, r: 14 },
          { x: -30, y: 15, r: 18 },
          { x: 12, y: 40, r: 10 },
          { x: -18, y: -45, r: 12 },
        ]
        spotCoords.forEach(({ x, y, r }) => {
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
          // Halo around spot
          ctx.beginPath()
          ctx.arc(x, y, r + 4, 0, Math.PI * 2)
          ctx.strokeStyle = 'rgba(217, 119, 6, 0.5)'
          ctx.lineWidth = 2
          ctx.stroke()
        })
      }
      ctx.restore()
    }

    canvas.toBlob((blob) => {
      const file = new File(
        [blob || new Blob([])],
        `${sample.name.toLowerCase().replace(/\s+/g, '_')}.jpg`,
        { type: 'image/jpeg' },
      )
      resolve(file)
    }, 'image/jpeg', 0.92)
  })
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
    const file = await createSampleLeafFile(sample)
    const url = URL.createObjectURL(file)
    handleImageSelected(file, url)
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
