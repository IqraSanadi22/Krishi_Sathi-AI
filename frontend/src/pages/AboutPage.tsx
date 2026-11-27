import { Leaf, Database, Shield, Globe } from 'lucide-react'
import type { Language } from '../types'
import { tr } from '../types/translations'

interface AboutPageProps {
  language: Language
}

export default function AboutPage({ language }: AboutPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Title */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
          <Leaf className="w-4 h-4" />
          <span className="text-sm font-semibold">About the Project</span>
        </div>
        <h1 className="section-title mb-3">{tr('appName', language)}</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">{tr('tagline', language)}</p>
      </div>

      {/* Mission */}
      <div className="card p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          KrishiSathi AI was built to help Indian farmers identify crop diseases and access reliable
          agricultural guidance in their own language — without requiring internet connectivity to
          distant laboratories or expensive consultants. We combine a pretrained image-classification
          model with a curated agricultural knowledge base and the Gemini AI to deliver
          farmer-friendly explanations in English, Kannada, and Hindi.
        </p>
      </div>

      {/* Important limitations */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
        <h2 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5" /> Important Limitations
        </h2>
        <ul className="space-y-3 text-amber-800">
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-2 h-2 bg-amber-500 rounded-full flex-shrink-0" />
            The image-classification model was trained on the <strong>PlantVillage dataset</strong>,
            which contains controlled, laboratory-quality leaf images. Performance on real farm
            photographs varies and may be lower.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-2 h-2 bg-amber-500 rounded-full flex-shrink-0" />
            Model scores are <strong>relative confidence values between disease classes</strong>,
            not absolute probabilities. A high score does not guarantee the presence of a disease.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-2 h-2 bg-amber-500 rounded-full flex-shrink-0" />
            KrishiSathi AI does <strong>not provide pesticide names, dosages, or application rates</strong>.
            Always consult a certified agricultural expert or Krishi Vigyan Kendra (KVK) before
            applying any chemical treatment.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-2 h-2 bg-amber-500 rounded-full flex-shrink-0" />
            Guidance is generated for educational purposes only. It is <strong>not a substitute
            for professional agricultural advice</strong>.
          </li>
        </ul>
      </div>

      {/* Technology stack */}
      <div className="card p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Database className="w-5 h-5 text-green-600" /> Technology Stack
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: 'Frontend', items: ['React 18 + TypeScript', 'Vite', 'Tailwind CSS', 'React Router'] },
            { title: 'Backend', items: ['Python + FastAPI', 'Uvicorn ASGI server', 'Transformers (Hugging Face)', 'Google Gemini API'] },
            { title: 'AI Model', items: ['neghani/plantvillage-resnet18', 'ResNet-18 architecture', 'PlantVillage dataset', 'Apache 2.0 license'] },
            { title: 'Knowledge Base', items: ['Curated disease data', 'ICAR + PlantVillage sources', 'Editable Python module', 'Expert-reviewable format'] },
          ].map(({ title, items }) => (
            <div key={title} className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Language support */}
      <div className="card p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5 text-green-600" /> Language Support
        </h2>
        <div className="flex flex-wrap gap-4">
          {[
            { code: 'en', name: 'English', script: 'Latin' },
            { code: 'kn', name: 'ಕನ್ನಡ', script: 'Kannada' },
            { code: 'hi', name: 'हिन्दी', script: 'Devanagari' },
          ].map(({ code, name, script }) => (
            <div key={code} className="flex items-center gap-3 bg-green-50 rounded-xl px-5 py-3">
              <span className="text-2xl font-bold text-green-700">{name}</span>
              <div className="text-xs text-gray-500">
                <div className="font-medium text-gray-700">{name}</div>
                <div>{script} script</div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Translation is powered by Google Gemini AI. If the Gemini API is not configured,
          the system clearly displays an English fallback and explains that translation is unavailable.
        </p>
      </div>
    </div>
  )
}
