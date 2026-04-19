import { describe, expect, it } from 'vitest'
import { clearApproximateBackground } from './background'

describe('clearApproximateBackground', () => {
  it('removes pixels that match the corner background color', () => {
    const source = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray([
        240, 240, 240, 255,
        240, 240, 240, 255,
        240, 240, 240, 255,
        50, 80, 200, 255,
      ]),
    } as ImageData

    const result = clearApproximateBackground(source)

    expect(result.data[3]).toBe(0)
    expect(result.data[7]).toBe(0)
    expect(result.data[11]).toBe(0)
    expect(result.data[15]).toBe(255)
  })
})
