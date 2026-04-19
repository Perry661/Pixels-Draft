import { describe, expect, it } from 'vitest'
import { pixelateImageData } from './pixelate'

describe('pixelateImageData', () => {
  it('reduces source image data to the requested pixel dimensions', () => {
    const source = {
      width: 4,
      height: 4,
      data: new Uint8ClampedArray(4 * 4 * 4),
    } as ImageData

    source.data.set([
      255, 0, 0, 255, 255, 0, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255,
      255, 0, 0, 255, 255, 0, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255,
      0, 0, 255, 255, 0, 0, 255, 255, 255, 255, 0, 255, 255, 255, 0, 255,
      0, 0, 255, 255, 0, 0, 255, 255, 255, 255, 0, 255, 255, 255, 0, 255,
    ])

    const result = pixelateImageData(source, 2, 2)
    expect(result.width).toBe(2)
    expect(result.height).toBe(2)
  })
})
