import { afterEach, describe, expect, it, vi } from 'vitest'
import { createBlankDraft, paintPixel } from './draft'
import { draftToPngDataUrl } from './export'

describe('export helper', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('exports a PNG data url without filling transparent pixels', () => {
    const fillRect = vi.fn()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      fillStyle: '',
      fillRect,
    } as unknown as CanvasRenderingContext2D)
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,mock')

    const draft = paintPixel(createBlankDraft(2, 2), 0, 0, '#ff0000')
    const output = draftToPngDataUrl(draft, 8)

    expect(fillRect).toHaveBeenCalledWith(0, 0, 8, 8)
    expect(output.startsWith('data:image/png;base64,')).toBe(true)
  })
})
