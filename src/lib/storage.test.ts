import { beforeEach, describe, expect, it } from 'vitest'
import { createBlankDraft } from './draft'
import { loadDraft, saveDraft } from './storage'

describe('storage helpers', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('saves and loads the latest draft', () => {
    const draft = createBlankDraft(16, 16)
    draft.pixels[0][0] = '#ff0000'

    saveDraft(draft)
    const restored = loadDraft()

    expect(restored?.pixels[0][0]).toBe('#ff0000')
  })
})
