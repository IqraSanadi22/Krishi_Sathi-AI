import { Link, useLocation } from 'react-router-dom'
import { Leaf, Menu, X } from 'lucide-react'
import { useState } from 'react'
import type { Language } from '../types'
import { tr } from '../types/translations'

interface NavbarProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

export default function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLink = (to: string, label: string) => (
    <Link
      to={to}
      onClick={() => setMenuOpen(false)}
      className={`text-sm font-medium transition-colors hover:text-green-600 ${
        location.pathname === to ? 'text-green-700 font-semibold' : 'text-gray-600'
      }`}
    >
      {label}
    </Link>
  )

  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center group-hover:bg-green-700 transition-colors">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg leading-tight">
              {tr('appName', language)}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLink('/', tr('navHome', language))}
            {navLink('/detect', tr('navDetect', language))}
            {navLink('/about', tr('navAbout', language))}
          </nav>

          {/* Language selector + mobile toggle */}
          <div className="flex items-center gap-3">
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-700
                         focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
              aria-label={tr('selectLanguage', language)}
            >
              <option value="en">{tr('langEn', language)}</option>
              <option value="kn">{tr('langKn', language)}</option>
              <option value="hi">{tr('langHi', language)}</option>
            </select>

            <button
              className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3 border-t border-gray-100 pt-3">
            {navLink('/', tr('navHome', language))}
            {navLink('/detect', tr('navDetect', language))}
            {navLink('/about', tr('navAbout', language))}
          </nav>
        )}
      </div>
    </header>
  )
}
