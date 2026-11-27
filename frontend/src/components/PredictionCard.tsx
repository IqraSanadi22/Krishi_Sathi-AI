import type { Prediction, Language } from '../types'
import { tr } from '../types/translations'
import { AlertTriangle, Info, CheckCircle, Activity } from 'lucide-react'

interface PredictionCardProps {
  predictions: Prediction[]
  disclaimer: string
  language: Language
}

// Cleans up PlantVillage-style labels like "Tomato___Late_blight" → "Tomato: Late Blight"
function formatLabel(raw: string): { crop: string; condition: string } {
  const parts = raw.split('___')
  const crop = (parts[0] || 'Unknown').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  const condition = (parts[1] || 'Healthy').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return { crop, condition }
}

export default function PredictionCard({ predictions, disclaimer, language }: PredictionCardProps) {
  const topPred = predictions[0]
  const topScore = topPred?.score ?? 0
  const isLowConfidence = topScore < 0.5
  const isHealthy = topPred?.label.toLowerCase().includes('healthy')

  const topFormatted = topPred ? formatLabel(topPred.label) : { crop: 'Crop', condition: 'Unknown' }

  return (
    <div className="card overflow-hidden animate-slide-up border border-slate-200/80 shadow-apple-md">
      {/* Header with status pill */}
      <div className="p-6 sm:p-7 border-b border-slate-100 bg-gradient-to-b from-slate-50/80 to-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge-emerald">Vision Inference</span>
            <span className="text-xs text-slate-400 font-mono">neghani/resnet18</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-1.5">
            {tr('predResults', language)}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {isHealthy ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 text-xs font-bold">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Plant Appears Healthy</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-900 border border-amber-500/20 text-xs font-bold">
              <Activity className="w-4 h-4 text-amber-600" />
              <span>Pathogen Signature Detected</span>
            </div>
          )}
        </div>
      </div>

      {/* Low Confidence Advisory */}
      {isLowConfidence && (
        <div className="mx-6 mt-6 bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3 text-amber-950 text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">{tr('lowConfidence', language)}: </span>
            <span className="text-amber-900 leading-relaxed">{tr('confidenceNote', language)}</span>
          </div>
        </div>
      )}

      {/* Hero Prediction: #1 Most Likely Condition */}
      {topPred && (
        <div className="p-6 sm:p-7">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50/70 via-slate-50 to-white border border-emerald-500/20 shadow-apple-sm relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-[11px] font-bold tracking-wider uppercase text-emerald-700 bg-emerald-100/70 px-2.5 py-1 rounded-full">
                  Primary Classification (#1)
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mt-2">
                  {topFormatted.condition}
                </h3>
                <p className="text-sm font-semibold text-slate-500 mt-0.5">
                  Identified on: <span className="text-slate-800">{topFormatted.crop}</span>
                </p>
              </div>

              {/* Confidence ring / badge */}
              <div className="text-right">
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-700 tracking-tighter">
                  {(topScore * 100).toFixed(1)}%
                </div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Model Confidence
                </div>
              </div>
            </div>

            {/* Apple-style smooth Progress Bar */}
            <div className="w-full bg-slate-200/70 rounded-full h-3 overflow-hidden p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-1000 ease-out"
                style={{ width: `${Math.min(100, Math.max(5, topScore * 100))}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Runner-up Predictions */}
      {predictions.length > 1 && (
        <div className="px-6 sm:px-7 pb-6 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
            Secondary Diagnostic Possibilities
          </h4>
          <div className="grid sm:grid-cols-2 gap-3">
            {predictions.slice(1).map((pred, idx) => {
              const formatted = formatLabel(pred.label)
              const scorePct = (pred.score * 100).toFixed(1)
              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-400">#{idx + 2}</span>
                      <span className="text-sm font-semibold text-slate-800 truncate">
                        {formatted.condition}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 truncate block">
                      {formatted.crop}
                    </span>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-sm font-bold text-slate-700">{scorePct}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Transparency Disclaimer Footer */}
      <div className="px-6 sm:px-7 py-4 bg-slate-50 border-t border-slate-100 flex items-start gap-3">
        <Info className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-slate-500 leading-relaxed">
          {disclaimer}
        </p>
      </div>
    </div>
  )
}
