import { createBlankDraft, paintPixel } from './draft'

type Pattern = Array<[number, number]>

function resolvePromptColor(prompt: string, fallback: string) {
  if (prompt.includes('蓝')) return '#5B8CFF'
  if (prompt.includes('金')) return '#D4A63A'
  if (prompt.includes('红')) return '#D45C5C'
  if (prompt.includes('绿')) return '#56A36C'
  return fallback
}

function drawPattern(
  prompt: string,
  width: number,
  height: number,
  color: string,
  pattern: Pattern,
) {
  let draft = createBlankDraft(width, height, 'prompt')
  draft.promptText = prompt
  const scale = Math.max(1, Math.floor(Math.min(width, height) / 16))
  const patternWidth = Math.max(...pattern.map(([x]) => x)) + 1
  const patternHeight = Math.max(...pattern.map(([, y]) => y)) + 1
  const startX = Math.max(0, Math.floor((width - patternWidth * scale) / 2))
  const startY = Math.max(0, Math.floor((height - patternHeight * scale) / 2))

  for (const [gridX, gridY] of pattern) {
    for (let offsetY = 0; offsetY < scale; offsetY += 1) {
      for (let offsetX = 0; offsetX < scale; offsetX += 1) {
        const safeX = Math.max(0, Math.min(width - 1, startX + gridX * scale + offsetX))
        const safeY = Math.max(0, Math.min(height - 1, startY + gridY * scale + offsetY))
        draft = paintPixel(draft, safeX, safeY, color)
      }
    }
  }

  return draft
}

const robotPattern: Pattern = [
  [2, 0], [3, 0],
  [1, 1], [2, 1], [3, 1], [4, 1],
  [1, 2], [4, 2],
  [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3],
  [1, 4], [2, 4], [3, 4], [4, 4],
  [1, 5], [4, 5],
]

const birdPattern: Pattern = [
  [3, 0],
  [2, 1], [4, 1],
  [1, 2], [3, 2], [5, 2],
  [0, 3], [2, 3], [3, 3], [4, 3], [6, 3],
  [1, 4], [2, 4], [4, 4], [5, 4],
  [2, 5], [4, 5],
]

const chestPattern: Pattern = [
  [1, 0], [2, 0], [3, 0], [4, 0],
  [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1],
  [0, 2], [5, 2],
  [0, 3], [2, 3], [3, 3], [5, 3],
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4],
]

const magePattern: Pattern = [
  [3, 0],
  [2, 1], [3, 1], [4, 1],
  [1, 2], [2, 2], [3, 2], [4, 2], [5, 2],
  [2, 3], [4, 3],
  [1, 4], [2, 4], [3, 4], [4, 4], [5, 4],
  [0, 5], [6, 5],
  [2, 6], [4, 6],
]

const fallbackPattern: Pattern = [
  [2, 0], [3, 0],
  [1, 1], [4, 1],
  [0, 2], [2, 2], [3, 2], [5, 2],
  [1, 3], [4, 3],
  [2, 4], [3, 4],
]

export function generatePromptDraft(prompt: string, width: number, height: number) {
  if (prompt.includes('机器人')) {
    return drawPattern(prompt, width, height, resolvePromptColor(prompt, '#5B8CFF'), robotPattern)
  }

  if (prompt.includes('飞鸟') || prompt.includes('鸟')) {
    return drawPattern(prompt, width, height, resolvePromptColor(prompt, '#D4A63A'), birdPattern)
  }

  if (prompt.includes('宝箱')) {
    return drawPattern(prompt, width, height, resolvePromptColor(prompt, '#C98C2B'), chestPattern)
  }

  if (prompt.includes('法师')) {
    return drawPattern(prompt, width, height, resolvePromptColor(prompt, '#D45C5C'), magePattern)
  }

  return drawPattern(prompt, width, height, resolvePromptColor(prompt, '#7B87F8'), fallbackPattern)
}
