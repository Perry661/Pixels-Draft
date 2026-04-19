import { createBlankDraft, paintPixel } from './draft'

export function generatePromptDraft(prompt: string, width: number, height: number) {
  let draft = createBlankDraft(width, height, 'prompt')
  draft.promptText = prompt

  if (prompt.includes('机器人')) {
    const cx = Math.floor(width / 2)
    draft = paintPixel(draft, cx, 2, '#5B8CFF')
    draft = paintPixel(draft, cx - 1, 3, '#5B8CFF')
    draft = paintPixel(draft, cx, 3, '#5B8CFF')
    draft = paintPixel(draft, cx + 1, 3, '#5B8CFF')
  }

  return draft
}
