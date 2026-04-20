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

  it('adds extra draft detail at larger sizes instead of only scaling the same chest shape', () => {
    const smallDraft = generatePromptDraft('宝箱', 16, 16)
    const largeDraft = generatePromptDraft('宝箱', 48, 48)
    const smallColors = new Set(smallDraft.pixels.flat().filter((pixel) => pixel !== 'transparent'))
    const largeColors = new Set(largeDraft.pixels.flat().filter((pixel) => pixel !== 'transparent'))
    const smallTopRowFilled = smallDraft.pixels.find((row) => row.some((pixel) => pixel !== 'transparent'))?.filter((pixel) => pixel !== 'transparent').length ?? 0
    const largeTopRowFilled = largeDraft.pixels.find((row) => row.some((pixel) => pixel !== 'transparent'))?.filter((pixel) => pixel !== 'transparent').length ?? 0

    expect(smallColors.size).toBeGreaterThan(1)
    expect(largeColors.size).toBeGreaterThan(1)
    expect(largeColors.size).toBeGreaterThanOrEqual(smallColors.size)
    expect(largeTopRowFilled).toBeGreaterThan(smallTopRowFilled * 3)
  })

  it('uses richer structure for large robot drafts', () => {
    const smallDraft = generatePromptDraft('蓝色小机器人头像', 16, 16)
    const largeDraft = generatePromptDraft('蓝色小机器人头像', 48, 48)
    const smallColored = smallDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')
    const largeColored = largeDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')

    expect(new Set(largeColored).size).toBeGreaterThanOrEqual(new Set(smallColored).size)
    expect(largeColored.length).toBeGreaterThan(smallColored.length * 5)
  })

  it('uses richer structure for large bird drafts', () => {
    const smallDraft = generatePromptDraft('金色飞鸟', 16, 16)
    const largeDraft = generatePromptDraft('金色飞鸟', 48, 48)
    const smallColored = smallDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')
    const largeColored = largeDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')

    expect(new Set(largeColored).size).toBeGreaterThanOrEqual(new Set(smallColored).size)
    expect(largeColored.length).toBeGreaterThan(smallColored.length * 5)
  })

  it('uses richer structure for large mage drafts', () => {
    const smallDraft = generatePromptDraft('红色法师', 16, 16)
    const largeDraft = generatePromptDraft('红色法师', 48, 48)
    const smallColored = smallDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')
    const largeColored = largeDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')

    expect(new Set(largeColored).size).toBeGreaterThanOrEqual(new Set(smallColored).size)
    expect(largeColored.length).toBeGreaterThan(smallColored.length * 5)
  })

  it('uses richer structure for large fallback drafts', () => {
    const smallDraft = generatePromptDraft('奇怪的发光图腾', 16, 16)
    const largeDraft = generatePromptDraft('奇怪的发光图腾', 48, 48)
    const smallColored = smallDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')
    const largeColored = largeDraft.pixels.flat().filter((pixel) => pixel !== 'transparent')

    expect(new Set(largeColored).size).toBeGreaterThanOrEqual(new Set(smallColored).size)
    expect(largeColored.length).toBeGreaterThan(smallColored.length * 5)
  })
})
