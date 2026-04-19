import type { DraftDocument } from '../types/draft'

export function draftToPngDataUrl(draft: DraftDocument, scale = 8): string {
  const canvas = document.createElement('canvas')
  canvas.width = draft.width * scale
  canvas.height = draft.height * scale

  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('Canvas 2D context unavailable')
  }

  for (let y = 0; y < draft.height; y += 1) {
    for (let x = 0; x < draft.width; x += 1) {
      const pixel = draft.pixels[y][x]

      if (pixel === 'transparent') {
        continue
      }

      context.fillStyle = pixel
      context.fillRect(x * scale, y * scale, scale, scale)
    }
  }

  return canvas.toDataURL('image/png')
}
