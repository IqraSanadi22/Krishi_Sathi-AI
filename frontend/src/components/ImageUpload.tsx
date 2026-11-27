import { useRef, useState, useCallback } from 'react'
import { Upload, Camera, X, ImageIcon } from 'lucide-react'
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
    // Reset input so the same file can be re-selected
    e.target.value = ''
  }

  if (previewUrl) {
    return (
      <div className="relative group rounded-2xl overflow-hidden border-2 border-green-200 shadow-sm">
        <img
          src={previewUrl}
          alt="Selected crop leaf"
          className="w-full max-h-80 object-contain bg-gray-50"
        />
        <button
          onClick={onImageRemoved}
          disabled={disabled}
          className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5
                     shadow-lg transition-colors disabled:opacity-50"
          aria-label={tr('uploadRemove', language)}
        >
          <X className="w-4 h-4" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent
                        p-3 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-white" />
          <span className="text-white text-sm font-medium">Image ready for analysis</span>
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
          relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all
          ${dragOver
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 bg-gray-50 hover:border-green-400 hover:bg-green-50/50'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onClick={() => !disabled && fileInputRef.current?.click()}
        role="group"
        aria-label={tr('uploadAreaLabel', language)}
      >
        <div className="flex flex-col items-center gap-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors
            ${dragOver ? 'bg-green-200' : 'bg-green-100'}`}>
            <Upload className={`w-7 h-7 ${dragOver ? 'text-green-700' : 'text-green-600'}`} />
          </div>
          <div>
            <p className="text-gray-700 font-medium">{tr('uploadDrag', language)}</p>
            <p className="text-gray-400 text-sm mt-1">{tr('uploadOr', language)}</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click() }}
              disabled={disabled}
              className="btn-primary text-sm py-2 px-5 flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              {tr('uploadBrowse', language)}
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); cameraInputRef.current?.click() }}
              disabled={disabled}
              className="btn-secondary text-sm py-2 px-5 flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              {tr('uploadCamera', language)}
            </button>
          </div>
          <p className="text-xs text-gray-400">{tr('uploadValidTypes', language)} · {tr('uploadMaxSize', language)}</p>
        </div>

        {/* Hidden file inputs */}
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
        <div role="alert" className="mt-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-sm flex items-start gap-2">
          <X className="w-4 h-4 mt-0.5 flex-shrink-0" />
          {error}
        </div>
      )}
    </div>
  )
}
