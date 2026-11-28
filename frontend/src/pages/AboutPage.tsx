import { Database, Shield, Globe, Award, Sparkles } from 'lucide-react'
import type { Language } from '../types'
import { tr } from '../types/translations'

interface AboutPageProps {
  language: Language
}

export default function AboutPage({ language }: AboutPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-12 bg-[#FBFBFD]">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-xs font-semibold tracking-wide uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Architecture & Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight mb-3">
          {tr('appName', language)}
        </h1>
        <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
          {tr('tagline', language)}
        </p>
      </div>

      {/* Mission */}
      <div className="card p-8 sm:p-10 border border-slate-200/80 shadow-apple-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Our Mission & Approach</h2>
        </div>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          KrishiSathi AI is built to give Indian smallholder farmers direct access to verified agricultural intelligence.
          By combining local computer-vision classification (ResNet-18) with the reasoning capabilities of Google Gemini
          and curated ICAR (Indian Council of Agricultural Research) data, farmers can diagnose crop stress in their own language
          without relying solely on commercial pesticide vendors who may promote inappropriate treatments.
        </p>
      </div>

      {/* Critical agronomic caveats */}
      <div className="card p-8 sm:p-10 bg-amber-500/5 border border-amber-500/25 shadow-apple-sm">
        <h2 className="text-xl font-bold text-amber-950 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-600" /> Essential Agronomic Guardrails
        </h2>
        <ul className="space-y-3.5 text-amber-900 text-sm">
          <li className="flex items-start gap-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
            <span>
              The neural model was trained on the <strong>PlantVillage dataset</strong> (controlled conditions). 
              Natural lighting, motion blur, and overlapping leaves in outdoor farm plots can influence confidence.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
            <span>
              Model scores represent <strong>relative model confidence scores between disease classes</strong>,
              not clinical biological certainty (and may not sum to 100%).
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
            <span>
              <strong>Zero Commercial Chemical Prescriptions:</strong> To prevent soil degradation and groundwater contamination, 
              KrishiSathi AI never prescribes chemical dosages or brand names autonomously.
            </span>
          </li>
        </ul>
      </div>

      {/* Technology Stack Grid */}
      <div className="card p-8 sm:p-10 border border-slate-200/80 shadow-apple-md">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2.5">
          <Database className="w-5 h-5 text-emerald-600" /> Engineering Specifications
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              title: 'Frontend Client',
              items: ['React 18 + TypeScript', 'Vite Bundler (Sub-3s HMR)', 'Tailwind CSS Custom Design System', 'Responsive Canvas Previews'],
            },
            {
              title: 'Backend Runtime',
              items: ['FastAPI (Asynchronous ASGI)', 'Uvicorn Server', 'Hugging Face Transformers Pipeline', 'Universal Cross-Origin Isolation'],
            },
            {
              title: 'Deep Learning Core',
              items: ['ResNet-18 Vision Model', 'neghani/plantvillage-resnet18', 'Apache 2.0 Open Source License', 'CPU & CUDA Acceleration Support'],
            },
            {
              title: 'Reasoning & Translation',
              items: ['Google Gemini API Engine', 'Strict Prompt Safety Filters', 'Offline ICAR Fallback Engine', 'Kannada & Hindi Phonetic Adapters'],
            },
          ].map(({ title, items }) => (
            <div key={title} className="bg-slate-50 rounded-2xl p-5 border border-slate-200/60">
              <h3 className="font-bold text-slate-800 text-sm mb-3">{title}</h3>
              <ul className="space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="text-xs text-slate-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Multilingual Commitment */}
      <div className="card p-8 sm:p-10 border border-slate-200/80 shadow-apple-md">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2.5">
          <Globe className="w-5 h-5 text-emerald-600" /> Vernacular Accessibility
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { code: 'en', name: 'English', script: 'Latin Script' },
            { code: 'kn', name: 'ಕನ್ನಡ', script: 'Kannada Script' },
            { code: 'hi', name: 'हिन्दी', script: 'Devanagari Script' },
          ].map(({ code, name, script }) => (
            <div key={code} className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-center">
              <div className="text-2xl font-extrabold text-emerald-800 mb-1">{name}</div>
              <div className="text-[11px] text-slate-500">{script}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
