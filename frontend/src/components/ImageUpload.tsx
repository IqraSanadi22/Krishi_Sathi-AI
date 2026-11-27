import { useRef, useState, useCallback } from 'react'
import { Upload, Camera, X, CheckCircle2 } from 'lucide-react'
import type { Language } from '../types'
import { tr } from '../types/translations'

interface ImageUploadProps {
  language: Language
  onImageSelected: (file: File, previewUrl: string) => void
  onImageRemoved: () => void
  previewUrl: string | null
  disabled?: boolean
}

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB

export default function ImageUpload({
  language, onImageSelected, onImageRemoved, previewUrl, disabled,
}: ImageUploadProps) {
  const fileInputRef  = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [error, setError]  = useState<string | null>(null)

  const handleFile = useCallback((file: File) => {
    setError(null)
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Invalid file type. Please upload a JPEG, PNG, WebP, or GIF image.')
      return
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError('File is too large. Maximum allowed size is 10 MB.')
      return
    }
    const url = URL.createObjectURL(file)
    onImageSelected(file, url)
  }, [onImageSelected])

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    if (disabled) return
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  if (previewUrl) {
    return (
      <div className="relative group rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-950/5 shadow-apple-md">
        <div className="relative max-h-96 w-full flex items-center justify-center p-3 bg-gradient-to-b from-slate-900/5 to-slate-900/10">
          <img
            src={previewUrl}
            alt="Selected crop leaf"
            className="w-full max-h-84 object-contain rounded-2xl shadow-apple-sm transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </div>
        
        {/* Floating Apple-like control bar */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            onClick={onImageRemoved}
            disabled={disabled}
            className="bg-white/90 hover:bg-red-50 hover:text-red-600 text-slate-700 backdrop-blur-md rounded-full p-2.5 shadow-apple-md transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50"
            aria-label={tr('uploadRemove', language)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3.5 bg-white/95 backdrop-blur-md border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-semibold text-slate-800">Leaf Image Mounted & Validated</span>
          </div>
          <span className="text-[11px] font-medium text-slate-400">Ready for ResNet-18 Analysis</span>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div
        onDrop={onDrop}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        className={`
          relative border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300
          ${dragOver
            ? 'border-emerald-500 bg-emerald-50/60 shadow-glow scale-[1.005]'
            : 'border-slate-300/80 bg-slate-50/50 hover:border-emerald-500/60 hover:bg-white'}
          ${disabled ? 'opacity-40 cursor-not-allowed' : ''}
        `}
        onClick={() => !disabled && fileInputRef.current?.click()}
        role="group"
        aria-label={tr('uploadAreaLabel', language)}
      >
        <div className="flex flex-col items-center gap-4 max-w-sm mx-auto">
          {/* Visual Icon Halo */}
          <div className={`w-18 h-18 rounded-3xl flex items-center justify-center p-4 transition-all duration-300 shadow-apple-sm ${
            dragOver ? 'bg-emerald-600 text-white scale-110' : 'bg-white text-emerald-700 border border-slate-200/60'
          }`}>
            <Upload className="w-8 h-8" />
          </div>

          <div>
            <p className="text-slate-900 font-bold text-base tracking-tight">{tr('uploadDrag', language)}</p>
            <p className="text-slate-400 text-xs mt-1">{tr('uploadOr', language)}</p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2.5 justify-center w-full pt-1">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click() }}
              disabled={disabled}
              className="btn-primary text-xs sm:text-sm py-2.5 px-5 flex items-center gap-2"
            >
              <Upload className="w-4 h-4 text-emerald-200" />
              <span>{tr('uploadBrowse', language)}</span>
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); cameraInputRef.current?.click() }}
              disabled={disabled}
              className="btn-secondary text-xs sm:text-sm py-2.5 px-5 flex items-center gap-2"
            >
              <Camera className="w-4 h-4 text-slate-600" />
              <span>{tr('uploadCamera', language)}</span>
            </button>
          </div>

          <div className="pt-2 text-[11px] font-medium text-slate-400">
            {tr('uploadValidTypes', language)} · {tr('uploadMaxSize', language)}
          </div>
        </div>

        {/* Hidden inputs with exact ARIA labels */}
        <input
          ref={fileInputRef}
          type="file"
          aria-label={tr('uploadBrowse', language)}
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={onFileChange}
          disabled={disabled}
        />
        <input
          ref={cameraInputRef}
          type="file"
          aria-label={tr('uploadCamera', language)}
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={onFileChange}
          disabled={disabled}
        />
      </div>

      {error && (
        <div role="alert" className="mt-4 bg-red-500/10 border border-red-500/20 rounded-2xl px-4 py-3 text-red-800 text-sm flex items-start gap-2.5 animate-slide-up">
          <X className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
          <span className="font-medium">{error}</span>
        </div>
      )}
    </div>
  )
}
