import type { Language } from '../types'
import { tr } from '../types/translations'
import { Leaf } from 'lucide-react'

interface FooterProps {
  language: Language
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-green-900 text-green-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">{tr('appName', language)}</span>
          </div>
          <p className="text-sm text-green-300 text-center">{tr('footer', language)}</p>
          <div className="text-xs text-green-400 text-center md:text-right max-w-xs">
            For agricultural guidance only. Always consult a certified expert.
          </div>
        </div>
      </div>
    </footer>
  )
}
