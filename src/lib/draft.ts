import { BASE_PALETTE, DEFAULT_COLOR, TRANSPARENT_PIXEL } from '../constants'
import type { DraftDocument, DraftSource } from '../types/draft'

export function createBlankDraft(width: number, height: number, source: DraftSource = 'blank'): DraftDocument {
  return {
    version: 1,
    width,
    height,
    pixels: Array.from({ length: height }, () => Array.from({ length: width }, () => TRANSPARENT_PIXEL)),
    palette: [...BASE_PALETTE],
    activeColor: DEFAULT_COLOR,
    updatedAt: new Date().toISOString(),
    source,
  }
}

export function cloneDraft(draft: DraftDocument): DraftDocument {
  return {
    ...draft,
    palette: [...draft.palette],
    pixels: draft.pixels.map((row) => [...row]),
  }
}

export function resizeDraft(draft: DraftDocument, width: number, height: number): DraftDocument {
  return createBlankDraft(width, height, draft.source)
}

export function setPixel(draft: DraftDocument, x: number, y: number, value: string): DraftDocument {
  const pixels = draft.pixels.map((row) => [...row])
  pixels[y][x] = value

  return {
    ...draft,
    pixels,
    updatedAt: new Date().toISOString(),
  }
}

export function paintPixel(draft: DraftDocument, x: number, y: number, value: string): DraftDocument {
  return setPixel(draft, x, y, value)
}

export function erasePixel(draft: DraftDocument, x: number, y: number): DraftDocument {
  return setPixel(draft, x, y, TRANSPARENT_PIXEL)
}

export function pickPixel(draft: DraftDocument, x: number, y: number): string {
  return draft.pixels[y][x]
}
