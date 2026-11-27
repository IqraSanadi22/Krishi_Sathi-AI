import type { Language } from '../types'
import { tr } from '../types/translations'
import { Leaf, Heart } from 'lucide-react'

interface FooterProps {
  language: Language
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-apple-sm">
              <Leaf className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white text-base tracking-tight">{tr('appName', language)}</span>
              <p className="text-xs text-slate-500">Smart Crop Care, Better Farming</p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-end gap-1">
              <span>Built with care for Indian Farmers</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" />
            </p>
            <p className="text-[11px] text-slate-600 mt-1">
              {tr('footer', language)}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
