import type { Prediction, Language } from '../types'
import { tr } from '../types/translations'
import { AlertTriangle, Info } from 'lucide-react'

interface PredictionCardProps {
  predictions: Prediction[]
  disclaimer: string
  language: Language
}

// Maps prediction rank to badge colour
const rankColours = [
  'bg-green-600 text-white',
  'bg-green-100 text-green-800',
  'bg-gray-100 text-gray-600',
]

// Cleans up PlantVillage-style labels like "Tomato___Late_blight" → "Tomato: Late Blight"
function formatLabel(raw: string): string {
  return raw
    .replace(/___/g, ': ')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function PredictionCard({ predictions, disclaimer, language }: PredictionCardProps) {
  const topScore = predictions[0]?.score ?? 0
  const isLowConfidence = topScore < 0.5

  return (
    <div className="card">
      <div className="p-5 border-b border-gray-100 bg-green-50">
        <h2 className="font-bold text-gray-900 text-lg">{tr('predResults', language)}</h2>
        <p className="text-xs text-gray-500 mt-1">
          Scores show relative model confidence between classes — not guaranteed diagnostic probabilities.
        </p>
      </div>

      {isLowConfidence && (
        <div className="mx-5 mt-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3
                        flex items-start gap-2 text-amber-800 text-sm">
          <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <div>
            <span className="font-semibold">{tr('lowConfidence', language)}: </span>
            {tr('confidenceNote', language)}
          </div>
        </div>
      )}

      <div className="p-5 space-y-4">
        {predictions.map((pred, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${rankColours[idx]}`}>
                  #{idx + 1}
                </span>
                <span className="text-sm font-medium text-gray-800">{formatLabel(pred.label)}</span>
              </div>
              <span className="text-sm font-semibold text-green-700 whitespace-nowrap">
                {(pred.score * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-700 ${
                  idx === 0 ? 'bg-green-500' : idx === 1 ? 'bg-green-300' : 'bg-gray-300'
                }`}
                style={{ width: `${(pred.score * 100).toFixed(1)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mx-5 mb-5 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3
                      flex items-start gap-2 text-blue-800 text-xs">
        <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
        <span>{disclaimer}</span>
      </div>
    </div>
  )
}
