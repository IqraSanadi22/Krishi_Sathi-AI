import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ImageUpload from './ImageUpload'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('ImageUpload', () => {
  it('exposes a named upload group and named keyboard-operable controls', () => {
    render(
      <ImageUpload
        language="en"
        onImageSelected={vi.fn()}
        onImageRemoved={vi.fn()}
        previewUrl={null}
      />,
    )

    expect(screen.getByRole('group', { name: 'Image upload area' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Browse Files' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Take Photo' })).toBeEnabled()
    expect(screen.getByLabelText('Browse Files')).toBeInTheDocument()
  })

  it('disables browse and camera inputs while an upload is in progress', () => {
    render(
      <ImageUpload
        language="en"
        onImageSelected={vi.fn()}
        onImageRemoved={vi.fn()}
        previewUrl={null}
        disabled
      />,
    )

    expect(screen.getByRole('button', { name: 'Browse Files' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Take Photo' })).toBeDisabled()
    expect(screen.getByLabelText('Browse Files')).toBeDisabled()
    expect(screen.getByLabelText('Take Photo')).toBeDisabled()
  })

  it('announces unsupported file types accessibly', () => {
    render(
      <ImageUpload
        language="en"
        onImageSelected={vi.fn()}
        onImageRemoved={vi.fn()}
        previewUrl={null}
      />,
    )
    const input = screen.getByLabelText('Browse Files')
    const file = new File(['not an image'], 'notes.txt', { type: 'text/plain' })

    fireEvent.change(input, { target: { files: [file] } })

    expect(screen.getByRole('alert')).toHaveTextContent('JPEG, PNG, WebP, or GIF')
  })
})
