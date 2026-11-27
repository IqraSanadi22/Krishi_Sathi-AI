interface LoadingSpinnerProps {
  message?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function LoadingSpinner({ message, size = 'md' }: LoadingSpinnerProps) {
  const sizeClass = {
    sm: 'w-5 h-5 border-2',
    md: 'w-10 h-10 border-4',
    lg: 'w-16 h-16 border-4',
  }[size]

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10">
      <div
        className={`${sizeClass} rounded-full border-gray-200 spinner`}
        style={{ borderTopColor: '#16a34a' }}
        role="status"
        aria-label="Loading"
      />
      {message && (
        <p className="text-gray-500 text-sm font-medium animate-pulse">{message}</p>
      )}
    </div>
  )
}
