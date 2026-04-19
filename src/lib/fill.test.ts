import { describe, expect, it } from 'vitest'
import { createBlankDraft, paintPixel, erasePixel, pickPixel } from './draft'
import { fillPixels } from './fill'

describe('editor algorithms', () => {
  it('paints, erases, and picks pixel colors', () => {
    const base = createBlankDraft(4, 4)
    const painted = paintPixel(base, 1, 1, '#ff0000')
    const erased = erasePixel(painted, 1, 1)

    expect(painted.pixels[1][1]).toBe('#ff0000')
    expect(pickPixel(painted, 1, 1)).toBe('#ff0000')
    expect(erased.pixels[1][1]).toBe('transparent')
  })

  it('fills a contiguous region only', () => {
    const base = createBlankDraft(3, 3)
    const withBarrier = paintPixel(
      paintPixel(paintPixel(base, 1, 0, '#000000'), 1, 1, '#000000'),
      1,
      2,
      '#000000',
    )
    const filled = fillPixels(withBarrier, 0, 0, '#00ff00')

    expect(filled.pixels[0][0]).toBe('#00ff00')
    expect(filled.pixels[0][1]).toBe('#000000')
    expect(filled.pixels[0][2]).toBe('transparent')
  })
})
