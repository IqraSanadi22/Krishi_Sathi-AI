import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import DetectPage from './DetectPage'

vi.mock('../hooks/useApi', () => ({
  predictDisease: vi.fn(),
  getRecommendation: vi.fn(),
}))

describe('DetectPage image preview lifecycle', () => {
  let revokeObjectURL: ReturnType<typeof vi.fn>

  beforeEach(() => {
    let nextPreview = 1
    revokeObjectURL = vi.fn()
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn(() => `blob:preview-${nextPreview++}`),
      revokeObjectURL,
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('revokes replaced preview URLs and the final URL on unmount', () => {
    const { unmount } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DetectPage language="en" />
      </MemoryRouter>,
    )
    const input = screen.getByLabelText('Browse Files')

    fireEvent.change(input, {
      target: { files: [new File(['first image'], 'first.jpg', { type: 'image/jpeg' })] },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Remove Image' }))

    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview-1')

    fireEvent.change(screen.getByLabelText('Browse Files'), {
      target: { files: [new File(['second image'], 'second.jpg', { type: 'image/jpeg' })] },
    })

    expect(screen.getByAltText('Selected crop leaf')).toHaveAttribute('src', 'blob:preview-2')

    unmount()

    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview-2')
  })
})
