import { Link } from 'react-router-dom'
import { Leaf, Upload, Cpu, MessageSquare, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, PhoneCall } from 'lucide-react'
import type { Language } from '../types'
import { tr } from '../types/translations'

interface HomePageProps {
  language: Language
}

const supportedCrops = [
  { name: 'Tomato', kan: 'ಟೊಮ್ಯಾಟೊ', hin: 'टमाटर', emoji: '🍅', diseases: 'Late Blight, Early Blight, Bacterial Spot' },
  { name: 'Potato', kan: 'ಆಲೂಗಡ್ಡೆ', hin: 'आलू', emoji: '🥔', diseases: 'Early Blight, Late Blight' },
  { name: 'Maize (Corn)', kan: 'ಮೆಕ್ಕೆಜೋಳ', hin: 'मक्का', emoji: '🌽', diseases: 'Common Rust, Gray Leaf Spot, Blight' },
  { name: 'Apple', kan: 'ಸೇಬು', hin: 'सेब', emoji: '🍎', diseases: 'Apple Scab, Black Rot, Cedar Rust' },
  { name: 'Grape', kan: 'ದ್ರಾಕ್ಷಿ', hin: 'अंगूर', emoji: '🍇', diseases: 'Black Rot, Esca, Leaf Blight' },
  { name: 'Bell Pepper', kan: 'ದಪ್ಪ ಮೆಣಸಿನಕಾಯಿ', hin: 'शिमला मिर्च', emoji: '🫑', diseases: 'Bacterial Spot' },
]

export default function HomePage({ language }: HomePageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#FBFBFD]">
      {/* ── Apple-Grade Hero Section ─────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-32">
        {/* Subtle radial ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-emerald-100/50 via-emerald-50/20 to-transparent blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-apple-sm animate-fade-in">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Next-Gen Agricultural Intelligence</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-950 tracking-tight leading-[1.08] mb-6 animate-slide-up">
              {tr('appName', language)}
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl font-normal text-emerald-800/90 mb-6 tracking-tight">
              {tr('tagline', language)}
            </p>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
              {tr('homeIntro', language)}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <Link
                to="/detect"
                className="btn-primary text-base sm:text-lg px-8 py-4 w-full sm:w-auto shadow-apple-md hover:shadow-glow group"
              >
                <Leaf className="w-5 h-5 text-emerald-300" />
                <span>{tr('detectButton', language)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#how-it-works"
                className="btn-secondary text-base px-6 py-4 w-full sm:w-auto"
              >
                {tr('howItWorks', language)}
              </a>
            </div>

            {/* Trust Indicators / Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto text-left">
              {[
                { label: 'Classification Accuracy', value: '38+ Classes', sub: 'PlantVillage ResNet-18' },
                { label: 'Multilingual Voice & Text', value: '3 Languages', sub: 'ಕನ್ನಡ · हिन्दी · English' },
                { label: 'Inference Velocity', value: '< 3 Seconds', sub: 'Optimized Neural Engine' },
                { label: 'Farmer Safety Rule', value: 'Zero Fake Rx', sub: 'Strict KVK/ICAR Validation' },
              ].map((stat, i) => (
                <div key={i} className="card p-4 sm:p-5 border border-slate-200/70 bg-white/70 backdrop-blur-md">
                  <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{stat.value}</div>
                  <div className="text-xs font-semibold text-emerald-700 mt-1">{stat.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Official Advisory Banner ─────────────────────────────────────── */}
      <section className="bg-amber-500/10 border-y border-amber-500/20 py-3.5 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-amber-950">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{tr('expertWarning', language)}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 font-bold text-amber-800 bg-white/80 px-3 py-1 rounded-full border border-amber-300/50">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Kisan Helpline: 1800-180-1551</span>
          </div>
        </div>
      </section>

      {/* ── How It Works (Clean 3-Step Timeline) ─────────────────────────── */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-white border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="section-title mb-4">{tr('howItWorks', language)}</h2>
            <p className="section-subtitle">
              Designed from the ground up for simplicity in the field. No complex setup or login required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Upload,
                step: '01',
                title: tr('howStep1', language),
                desc: 'Take a clear photograph of the affected leaf surface or upload an existing image from your phone.',
                accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
              },
              {
                icon: Cpu,
                step: '02',
                title: tr('howStep2', language),
                desc: 'Deep learning vision model scans leaf contours, discoloration patterns, and fungal pustules.',
                accent: 'bg-blue-50 text-blue-700 border-blue-200',
              },
              {
                icon: MessageSquare,
                step: '03',
                title: tr('howStep3', language),
                desc: 'Receive reliable disease management guidelines, symptom checks, and prevention methods in Kannada, Hindi, or English.',
                accent: 'bg-purple-50 text-purple-700 border-purple-200',
              },
            ].map(({ icon: Icon, step, title, desc, accent }) => (
              <div key={step} className="card-hover p-8 relative flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-apple-sm ${accent}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-extrabold text-slate-200 tracking-tighter">{step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">{title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Supported Crops Grid ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-[#FBFBFD] border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="badge-emerald mb-3">Botanical Knowledge Core</span>
            <h2 className="section-title mb-4">Supported Crops & Pathogens</h2>
            <p className="section-subtitle">
              Calibrated on agricultural datasets covering major staple and cash crops across Indian farming regions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {supportedCrops.map((crop) => (
              <div key={crop.name} className="card p-6 flex flex-col justify-between hover:border-emerald-300 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="text-3xl p-3 bg-slate-50 rounded-2xl border border-slate-200/60">
                    {crop.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg leading-snug">
                      {crop.name}
                      {language !== 'en' && (
                        <span className="text-xs font-medium text-slate-400">
                          {' '}({language === 'kn' ? crop.kan : crop.hin})
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-emerald-700 font-medium mt-1">Identifies: {crop.diseases}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/detect"
              className="btn-primary"
            >
              <Leaf className="w-4 h-4 text-emerald-300" />
              <span>Test with Your Crop Photo</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Benefits for Farmers ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="section-title mb-4">{tr('benefits', language)}</h2>
            <p className="section-subtitle">
              Built to remove the dependency on commercial sellers who might push unnecessary pesticide purchases.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              tr('benefit1', language),
              tr('benefit2', language),
              tr('benefit3', language),
              tr('benefit4', language),
            ].map((benefit, i) => (
              <div key={i} className="card p-6 flex items-start gap-4 hover:shadow-apple-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-800 font-medium leading-relaxed">{benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
