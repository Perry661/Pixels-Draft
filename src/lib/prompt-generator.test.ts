import { describe, expect, it } from 'vitest'
import { generatePromptDraft } from './prompt-generator'

describe('prompt generator', () => {
  it('returns a robot-like draft for robot prompts', () => {
    const draft = generatePromptDraft('蓝色小机器人头像', 16, 16)
    const filled = draft.pixels.flat().filter((pixel) => pixel !== 'transparent').length

    expect(draft.source).toBe('prompt')
    expect(draft.promptText).toBe('蓝色小机器人头像')
    expect(draft.pixels.flat().some((pixel) => pixel === '#5B8CFF')).toBe(true)
    expect(filled).toBeGreaterThanOrEqual(12)
  })

  it('returns a non-empty draft for bird prompts', () => {
    const draft = generatePromptDraft('金色飞鸟', 16, 16)
    const filled = draft.pixels.flat().filter((pixel) => pixel !== 'transparent').length

    expect(draft.pixels.flat().some((pixel) => pixel !== 'transparent')).toBe(true)
    expect(filled).toBeGreaterThanOrEqual(12)
  })

  it('returns a non-empty fallback draft for unknown prompts', () => {
    const draft = generatePromptDraft('奇怪的发光图腾', 16, 16)
    const filled = draft.pixels.flat().filter((pixel) => pixel !== 'transparent').length

    expect(draft.pixels.flat().some((pixel) => pixel !== 'transparent')).toBe(true)
    expect(filled).toBeGreaterThanOrEqual(10)
  })
})
