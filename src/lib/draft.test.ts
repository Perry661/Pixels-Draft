import { describe, expect, it } from 'vitest'
import { createBlankDraft, resizeDraft } from './draft'

describe('draft helpers', () => {
  it('creates a transparent blank draft for the requested size', () => {
    const draft = createBlankDraft(32, 32)

    expect(draft.width).toBe(32)
    expect(draft.height).toBe(32)
    expect(draft.pixels[0][0]).toBe('transparent')
    expect(draft.source).toBe('blank')
  })

  it('resizes into a new transparent grid', () => {
    const draft = resizeDraft(createBlankDraft(16, 16), 64, 64)

    expect(draft.width).toBe(64)
    expect(draft.height).toBe(64)
    expect(draft.pixels[63][63]).toBe('transparent')
  })
})
