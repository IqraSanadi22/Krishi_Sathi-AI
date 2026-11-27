import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import type { RecommendationResponse, Language } from '../types'
import { tr } from '../types/translations'
import { Sparkles, ShieldAlert, Volume2, VolumeX, Copy, Check, PhoneCall, BookOpen } from 'lucide-react'

interface RecommendationCardProps {
  recommendation: RecommendationResponse
  language: Language
}

export default function RecommendationCard({ recommendation, language }: RecommendationCardProps) {
  const isGemini = recommendation.source === 'gemini'
  const [isPlaying, setIsPlaying] = useState(false)
  const [copied, setCopied] = useState(false)

  // Stop any ongoing speech when unmounting or switching recommendation
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [recommendation])

  // Clean Markdown to plain text for speech synthesis
  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported on this browser.')
      return
    }

    if (isPlaying) {
      window.speechSynthesis.cancel()
      setIsPlaying(false)
      return
    }

    // Strip markdown formatting characters for natural speech
    const plainText = recommendation.recommendation
      .replace(/[*#_`>]/g, '')
      .replace(/\[.*?\]/g, '')
      .trim()

    const utterance = new SpeechSynthesisUtterance(plainText)
    
    // Set appropriate voice language code
    if (language === 'kn') {
      utterance.lang = 'kn-IN'
    } else if (language === 'hi') {
      utterance.lang = 'hi-IN'
    } else {
      utterance.lang = 'en-IN'
    }

    utterance.rate = 0.95
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)

    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
    setIsPlaying(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(recommendation.recommendation)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
    }
  }

  return (
    <div className="card overflow-hidden border border-slate-200/80 shadow-apple-lg animate-slide-up">
      {/* Header with Intelligence Source and Utility Actions */}
      <div className="p-6 sm:p-7 border-b border-slate-100 bg-gradient-to-r from-emerald-50/80 via-white to-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge-emerald">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>{isGemini ? tr('recSourceGemini', language) : tr('recSourceFallback', language)}</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-1.5 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-700" />
            <span>{tr('guidanceTitle', language)}</span>
          </h2>
        </div>

        {/* Audio Listen & Copy Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSpeech}
            className={`btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 transition-all ${
              isPlaying ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : ''
            }`}
            title="Listen to advisory"
          >
            {isPlaying ? (
              <>
                <VolumeX className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span>{tr('audioStop', language)}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-slate-600" />
                <span>{tr('audioListen', language)}</span>
              </>
            )}
          </button>

          <button
            onClick={handleCopy}
            className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5"
            title="Copy advisory text"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>{tr('copied', language)}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-600" />
                <span>{tr('copyAdvisory', language)}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Advisory Content formatted with clean Markdown */}
      <div className="p-6 sm:p-8 bg-white">
        <div className="markdown-body max-w-none text-slate-700">
          <ReactMarkdown>{recommendation.recommendation}</ReactMarkdown>
        </div>
      </div>

      {/* Kisan Helpline Action Bar */}
      <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-700 flex items-center justify-center flex-shrink-0">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {tr('freeHelpline', language)}
            </div>
            <div className="text-sm font-bold text-slate-800">
              {tr('helplineNumber', language)} (Toll-Free Agricultural Assistance)
            </div>
          </div>
        </div>

        <a
          href="tel:18001801551"
          className="btn-secondary text-xs py-2 px-4 flex items-center gap-1.5"
        >
          <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
          <span>Call Kisan Centre</span>
        </a>
      </div>

      {/* Expert Caution Banner */}
      <div className="px-6 py-4 bg-red-500/5 border-t border-red-500/15 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-red-900 font-medium leading-relaxed">
          {tr('expertWarning', language)}
        </p>
      </div>
    </div>
  )
}
