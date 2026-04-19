import type { DraftDocument } from '../types/draft'
import { cloneDraft } from './draft'

export function fillPixels(draft: DraftDocument, startX: number, startY: number, nextColor: string): DraftDocument {
  const target = draft.pixels[startY][startX]

  if (target === nextColor) {
    return draft
  }

  const next = cloneDraft(draft)
  const queue: Array<[number, number]> = [[startX, startY]]

  while (queue.length > 0) {
    const [x, y] = queue.shift()!

    if (x < 0 || y < 0 || x >= draft.width || y >= draft.height) {
      continue
    }

    if (next.pixels[y][x] !== target) {
      continue
    }

    next.pixels[y][x] = nextColor
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
  }

  next.updatedAt = new Date().toISOString()
  return next
}
