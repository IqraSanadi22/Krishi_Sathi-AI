import { Link } from 'react-router-dom'
import { Leaf, Upload, Cpu, MessageSquare, CheckCircle2, ArrowRight, Shield } from 'lucide-react'
import type { Language } from '../types'
import { tr } from '../types/translations'

interface HomePageProps {
  language: Language
}

export default function HomePage({ language }: HomePageProps) {
  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white">
        {/* Decorative background blobs */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-900 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm
                            text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Leaf className="w-4 h-4" />
              <span>AI-Powered Crop Disease Detection</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
              {tr('appName', language)}
            </h1>
            <p className="text-xl sm:text-2xl font-light text-green-100 mb-6">
              {tr('tagline', language)}
            </p>
            <p className="text-green-100 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              {tr('homeIntro', language)}
            </p>

            <Link
              to="/detect"
              className="inline-flex items-center gap-2 bg-white text-green-700 hover:bg-green-50
                         font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all
                         text-base sm:text-lg group"
            >
              <Leaf className="w-5 h-5" />
              {tr('detectButton', language)}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 30C1200 60 960 0 720 30C480 60 240 0 0 30L0 60Z" fill="#f9fafb"/>
          </svg>
        </div>
      </section>

      {/* ── Disclaimer banner ────────────────────────────────────────────── */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          <Shield className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <p className="text-amber-800 text-sm">
            <strong>Important:</strong> KrishiSathi AI provides AI-generated possibilities, not guaranteed diagnoses.
            Always consult a certified agricultural expert for confirmed identification and treatment.
          </p>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="section-title text-center mb-3">{tr('howItWorks', language)}</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            Three simple steps to get disease identification and management guidance for your crops.
          </p>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { icon: Upload, step: '1', text: tr('howStep1', language), colour: 'bg-green-100 text-green-700' },
              { icon: Cpu,    step: '2', text: tr('howStep2', language), colour: 'bg-blue-100 text-blue-700'  },
              { icon: MessageSquare, step: '3', text: tr('howStep3', language), colour: 'bg-purple-100 text-purple-700' },
            ].map(({ icon: Icon, step, text, colour }) => (
              <div key={step} className="card p-6 flex flex-col items-center text-center group hover:shadow-md transition-shadow">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${colour}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div className="w-8 h-8 bg-green-600 text-white rounded-full text-sm font-bold
                                flex items-center justify-center mb-3">
                  {step}
                </div>
                <p className="text-gray-700 font-medium">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="section-title text-center mb-3">{tr('benefits', language)}</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            Designed with Indian farmers in mind — accessible, multilingual, and practical.
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              tr('benefit1', language),
              tr('benefit2', language),
              tr('benefit3', language),
              tr('benefit4', language),
            ].map((benefit, i) => (
              <div key={i} className="flex items-start gap-3 p-5 card hover:shadow-md transition-shadow">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 font-medium">{benefit}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/detect" className="btn-primary inline-flex items-center gap-2 text-base">
              <Leaf className="w-5 h-5" />
              {tr('detectButton', language)}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Supported crops callout ──────────────────────────────────────── */}
      <section className="bg-green-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h3 className="text-xl font-bold mb-3">Covers Major Indian Crops</h3>
          <p className="text-green-200 text-sm mb-6 max-w-lg mx-auto">
            Knowledge base includes Tomato, Potato, Maize (Corn), Apple, Grape, and more.
            New crops and diseases can be added by agricultural experts.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['🍅 Tomato', '🥔 Potato', '🌽 Maize', '🍎 Apple', '🍇 Grape'].map((crop) => (
              <span key={crop} className="bg-green-700 text-green-100 px-4 py-2 rounded-full text-sm font-medium">
                {crop}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
