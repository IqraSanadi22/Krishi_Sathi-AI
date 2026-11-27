import { Link, useLocation } from 'react-router-dom'
import { Leaf, Menu, X, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { Language } from '../types'
import { tr } from '../types/translations'

interface NavbarProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'hi', label: 'हिन्दी' },
]

export default function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLink = (to: string, label: string) => {
    const isActive = location.pathname === to
    return (
      <Link
        to={to}
        onClick={() => setMenuOpen(false)}
        className={`relative text-[14px] font-medium transition-all duration-200 px-3.5 py-1.5 rounded-full ${
          isActive
            ? 'text-emerald-950 font-semibold bg-emerald-500/10'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
        }`}
      >
        {label}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/60 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo with Apple-like micro-typography */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-apple-sm group-hover:scale-105 transition-transform duration-200">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 text-lg tracking-tight leading-none group-hover:text-emerald-800 transition-colors">
                {tr('appName', language)}
              </span>
              <span className="text-[11px] font-medium tracking-wide text-emerald-700 uppercase mt-1 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> AI Crop Care
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-full border border-slate-200/50">
            {navLink('/', tr('navHome', language))}
            {navLink('/detect', tr('navDetect', language))}
            {navLink('/about', tr('navAbout', language))}
          </nav>

          {/* Language Segmented Pill Control & Actions */}
          <div className="flex items-center gap-3">
            {/* Apple-style segmented pill */}
            <div
              className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200/60"
              role="group"
              aria-label={tr('selectLanguage', language)}
            >
              {languages.map(({ code, label }) => {
                const isSelected = language === code
                return (
                  <button
                    key={code}
                    onClick={() => onLanguageChange(code)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold tracking-tight transition-all duration-200 ${
                      isSelected
                        ? 'bg-white text-emerald-900 shadow-apple-sm scale-[1.02]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    aria-pressed={isSelected}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            {/* CTA in header */}
            <Link
              to="/detect"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 px-4 py-2 rounded-full transition-all duration-200 shadow-apple-sm hover:shadow-apple-md active:scale-95"
            >
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              <span>{tr('detectButton', language)}</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-2xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden py-4 flex flex-col gap-2 border-t border-slate-100 animate-slide-up">
            {navLink('/', tr('navHome', language))}
            {navLink('/detect', tr('navDetect', language))}
            {navLink('/about', tr('navAbout', language))}
          </nav>
        )}
      </div>
    </header>
  )
}
