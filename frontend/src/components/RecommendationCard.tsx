import ReactMarkdown from 'react-markdown'
import type { RecommendationResponse, Language } from '../types'
import { tr } from '../types/translations'
import { Sparkles, AlertCircle, ShieldAlert } from 'lucide-react'

interface RecommendationCardProps {
  recommendation: RecommendationResponse
  language: Language
}

export default function RecommendationCard({ recommendation, language }: RecommendationCardProps) {
  const isGemini  = recommendation.source === 'gemini'

  return (
    <div className="card">
      {/* Header */}
      <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-bold text-gray-900 text-lg">{tr('guidanceTitle', language)}</h2>
            <p className="text-xs text-gray-500 mt-1">
              {tr('recSource', language)}:{' '}
              <span className={`font-medium ${isGemini ? 'text-blue-700' : 'text-amber-700'}`}>
                {isGemini ? tr('recSourceGemini', language) : tr('recSourceFallback', language)}
              </span>
            </p>
          </div>
          {isGemini
            ? <Sparkles className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
            : <AlertCircle className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />}
        </div>
      </div>

      {/* Recommendation body */}
      <div className="p-5">
        <div className="markdown-body prose prose-sm max-w-none">
          <ReactMarkdown>{recommendation.recommendation}</ReactMarkdown>
        </div>
      </div>

      {/* Expert warning banner */}
      <div className="mx-5 mb-5 bg-red-50 border border-red-200 rounded-xl px-4 py-3
                      flex items-start gap-2">
        <ShieldAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-red-800 font-medium">
          {tr('expertWarning', language)}
        </p>
      </div>
    </div>
  )
}
