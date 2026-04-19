import { describe, expect, it } from 'vitest'
import { generatePromptDraft } from './prompt-generator'

describe('prompt generator', () => {
  it('returns a robot-like draft for robot prompts', () => {
    const draft = generatePromptDraft('蓝色小机器人头像', 16, 16)

    expect(draft.source).toBe('prompt')
    expect(draft.promptText).toBe('蓝色小机器人头像')
    expect(draft.pixels.flat().some((pixel) => pixel === '#5B8CFF')).toBe(true)
  })
})
