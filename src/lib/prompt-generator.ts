import { createBlankDraft, paintPixel } from './draft'

type Pattern = Array<[number, number]>
type PatternLayer = {
  color: string
  pattern: Pattern
  minScale?: number
}

function resolvePromptColor(prompt: string, fallback: string) {
  if (prompt.includes('蓝')) return '#5B8CFF'
  if (prompt.includes('金')) return '#D4A63A'
  if (prompt.includes('红')) return '#D45C5C'
  if (prompt.includes('绿')) return '#56A36C'
  return fallback
}

function shiftHexColor(color: string, shift: number) {
  const normalized = color.replace('#', '')
  const red = Number.parseInt(normalized.slice(0, 2), 16)
  const green = Number.parseInt(normalized.slice(2, 4), 16)
  const blue = Number.parseInt(normalized.slice(4, 6), 16)

  const adjust = (value: number) => Math.max(0, Math.min(255, value + shift))

  return `#${[adjust(red), adjust(green), adjust(blue)]
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')}`
}

function drawPatternLayers(
  prompt: string,
  width: number,
  height: number,
  layers: PatternLayer[],
) {
  let draft = createBlankDraft(width, height, 'prompt')
  draft.promptText = prompt
  const allPoints = layers.flatMap((layer) => layer.pattern)
  const scale = Math.max(1, Math.floor(Math.min(width, height) / 16))
  const patternWidth = Math.max(...allPoints.map(([x]) => x)) + 1
  const patternHeight = Math.max(...allPoints.map(([, y]) => y)) + 1
  const startX = Math.max(0, Math.floor((width - patternWidth * scale) / 2))
  const startY = Math.max(0, Math.floor((height - patternHeight * scale) / 2))

  for (const layer of layers) {
    if (layer.minScale && scale < layer.minScale) {
      continue
    }

    for (const [gridX, gridY] of layer.pattern) {
      for (let offsetY = 0; offsetY < scale; offsetY += 1) {
        for (let offsetX = 0; offsetX < scale; offsetX += 1) {
          const safeX = Math.max(0, Math.min(width - 1, startX + gridX * scale + offsetX))
          const safeY = Math.max(0, Math.min(height - 1, startY + gridY * scale + offsetY))
          draft = paintPixel(draft, safeX, safeY, layer.color)
        }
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

const robotMediumPattern: Pattern = [
  [3, 0], [4, 0], [5, 0], [6, 0],
  [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
  [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2],
  [1, 3], [2, 3], [7, 3], [8, 3],
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4],
  [1, 5], [2, 5], [3, 5], [6, 5], [7, 5], [8, 5],
  [2, 6], [3, 6], [6, 6], [7, 6],
]

const robotLargePattern: Pattern = [
  [4, 0], [5, 0], [6, 0], [7, 0], [8, 0],
  [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1],
  [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2],
  [2, 3], [3, 3], [9, 3], [10, 3],
  [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4],
  [1, 5], [2, 5], [3, 5], [4, 5], [8, 5], [9, 5], [10, 5], [11, 5],
  [2, 6], [3, 6], [4, 6], [8, 6], [9, 6], [10, 6],
  [2, 7], [3, 7], [4, 7], [8, 7], [9, 7], [10, 7],
  [3, 8], [4, 8], [9, 8], [10, 8],
]

const robotMediumHighlightPattern: Pattern = [
  [3, 1], [4, 1], [5, 1], [6, 1],
  [3, 2], [6, 2],
]

const robotLargeHighlightPattern: Pattern = [
  [4, 1], [5, 1], [6, 1], [7, 1], [8, 1],
  [4, 2], [8, 2],
]

const robotMediumShadowPattern: Pattern = [
  [2, 6], [3, 6], [6, 6], [7, 6],
]

const robotLargeShadowPattern: Pattern = [
  [3, 8], [4, 8], [9, 8], [10, 8],
]

const robotMediumEyePattern: Pattern = [
  [3, 3], [6, 3],
]

const robotLargeEyePattern: Pattern = [
  [4, 3], [8, 3],
]

const birdPattern: Pattern = [
  [3, 0],
  [2, 1], [4, 1],
  [1, 2], [3, 2], [5, 2],
  [0, 3], [2, 3], [3, 3], [4, 3], [6, 3],
  [1, 4], [2, 4], [4, 4], [5, 4],
  [2, 5], [4, 5],
]

const birdMediumPattern: Pattern = [
  [4, 0],
  [3, 1], [5, 1],
  [2, 2], [4, 2], [6, 2],
  [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3],
  [0, 4], [1, 4], [2, 4], [4, 4], [5, 4], [6, 4], [8, 4],
  [2, 5], [3, 5], [4, 5], [5, 5], [6, 5],
  [3, 6], [5, 6],
]

const birdLargePattern: Pattern = [
  [5, 0],
  [4, 1], [6, 1],
  [3, 2], [5, 2], [7, 2],
  [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3],
  [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4],
  [0, 5], [1, 5], [2, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [10, 5],
  [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6],
  [3, 7], [4, 7], [6, 7], [7, 7],
  [4, 8], [6, 8],
]

const birdMediumHighlightPattern: Pattern = [
  [4, 0], [3, 1], [5, 1],
]

const birdLargeHighlightPattern: Pattern = [
  [5, 0], [4, 1], [6, 1], [5, 2],
]

const birdMediumShadowPattern: Pattern = [
  [3, 6], [5, 6],
]

const birdLargeShadowPattern: Pattern = [
  [4, 8], [6, 8], [3, 7], [7, 7],
]

const chestPattern: Pattern = [
  [1, 0], [2, 0], [3, 0], [4, 0],
  [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1],
  [0, 2], [5, 2],
  [0, 3], [2, 3], [3, 3], [5, 3],
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4],
]

const chestMediumPattern: Pattern = [
  [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0],
  [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1],
  [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2],
  [0, 3], [1, 3], [8, 3], [9, 3],
  [0, 4], [1, 4], [8, 4], [9, 4],
  [0, 5], [1, 5], [3, 5], [4, 5], [5, 5], [6, 5], [8, 5], [9, 5],
  [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6],
]

const chestLargePattern: Pattern = [
  [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0],
  [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1],
  [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2],
  [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3],
  [1, 4], [2, 4], [11, 4], [12, 4],
  [1, 5], [2, 5], [11, 5], [12, 5],
  [1, 6], [2, 6], [11, 6], [12, 6],
  [1, 7], [2, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [11, 7], [12, 7],
  [1, 8], [2, 8], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [11, 8], [12, 8],
  [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9],
]

const chestHighlightPattern: Pattern = [
  [1, 0], [2, 0], [3, 0], [4, 0],
  [1, 1], [2, 1], [3, 1], [4, 1],
]

const chestMediumHighlightPattern: Pattern = [
  [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0],
  [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
]

const chestLargeHighlightPattern: Pattern = [
  [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0],
  [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1],
]

const chestShadowPattern: Pattern = [
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4],
  [5, 1], [5, 2], [5, 3],
]

const chestMediumShadowPattern: Pattern = [
  [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6],
  [8, 3], [8, 4], [8, 5], [9, 3], [9, 4], [9, 5],
]

const chestLargeShadowPattern: Pattern = [
  [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9],
  [11, 4], [11, 5], [11, 6], [11, 7], [11, 8], [12, 4], [12, 5], [12, 6], [12, 7], [12, 8],
]

const chestLatchPattern: Pattern = [
  [2, 2], [3, 2],
  [2, 3], [3, 3],
]

const chestMediumLatchPattern: Pattern = [
  [4, 4], [5, 4],
  [4, 5], [5, 5],
]

const chestLargeLatchPattern: Pattern = [
  [5, 6], [6, 6], [7, 6], [8, 6],
  [5, 7], [6, 7], [7, 7], [8, 7],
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

const mageMediumPattern: Pattern = [
  [4, 0],
  [3, 1], [4, 1], [5, 1],
  [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
  [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3],
  [2, 4], [3, 4], [5, 4], [6, 4],
  [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5],
  [0, 6], [1, 6], [7, 6], [8, 6],
  [2, 7], [3, 7], [5, 7], [6, 7],
]

const mageLargePattern: Pattern = [
  [5, 0],
  [4, 1], [5, 1], [6, 1],
  [3, 2], [4, 2], [5, 2], [6, 2], [7, 2],
  [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3],
  [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4],
  [3, 5], [4, 5], [6, 5], [7, 5],
  [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6],
  [1, 7], [2, 7], [8, 7], [9, 7],
  [0, 8], [1, 8], [9, 8], [10, 8],
  [3, 9], [4, 9], [6, 9], [7, 9],
]

const mageMediumHighlightPattern: Pattern = [
  [4, 0], [3, 1], [5, 1],
]

const mageLargeHighlightPattern: Pattern = [
  [5, 0], [4, 1], [6, 1], [5, 2],
]

const mageMediumShadowPattern: Pattern = [
  [2, 7], [3, 7], [5, 7], [6, 7],
]

const mageLargeShadowPattern: Pattern = [
  [3, 9], [4, 9], [6, 9], [7, 9],
]

const fallbackPattern: Pattern = [
  [2, 0], [3, 0],
  [1, 1], [4, 1],
  [0, 2], [2, 2], [3, 2], [5, 2],
  [1, 3], [4, 3],
  [2, 4], [3, 4],
]

const fallbackMediumPattern: Pattern = [
  [3, 0], [4, 0], [5, 0],
  [2, 1], [3, 1], [5, 1], [6, 1],
  [1, 2], [2, 2], [4, 2], [6, 2], [7, 2],
  [0, 3], [1, 3], [3, 3], [4, 3], [5, 3], [7, 3], [8, 3],
  [1, 4], [2, 4], [6, 4], [7, 4],
  [2, 5], [3, 5], [5, 5], [6, 5],
  [3, 6], [4, 6], [5, 6],
]

const fallbackLargePattern: Pattern = [
  [4, 0], [5, 0], [6, 0], [7, 0],
  [3, 1], [4, 1], [7, 1], [8, 1],
  [2, 2], [3, 2], [5, 2], [6, 2], [8, 2], [9, 2],
  [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [7, 3], [9, 3], [10, 3],
  [0, 4], [1, 4], [3, 4], [4, 4], [7, 4], [8, 4], [10, 4], [11, 4],
  [2, 5], [3, 5], [8, 5], [9, 5],
  [3, 6], [4, 6], [7, 6], [8, 6],
  [4, 7], [5, 7], [6, 7], [7, 7],
]

const fallbackMediumHighlightPattern: Pattern = [
  [3, 0], [4, 0], [5, 0],
]

const fallbackLargeHighlightPattern: Pattern = [
  [4, 0], [5, 0], [6, 0], [7, 0],
]

const fallbackMediumShadowPattern: Pattern = [
  [3, 6], [4, 6], [5, 6],
]

const fallbackLargeShadowPattern: Pattern = [
  [4, 7], [5, 7], [6, 7], [7, 7],
]

export function generatePromptDraft(prompt: string, width: number, height: number) {
  if (prompt.includes('机器人')) {
    const baseColor = resolvePromptColor(prompt, '#5B8CFF')

    if (Math.min(width, height) >= 48) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: robotLargePattern },
        { color: shiftHexColor(baseColor, 30), pattern: robotLargeHighlightPattern },
        { color: shiftHexColor(baseColor, -45), pattern: robotLargeShadowPattern },
        { color: '#f2f7ff', pattern: robotLargeEyePattern },
      ])
    }

    if (Math.min(width, height) >= 32) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: robotMediumPattern },
        { color: shiftHexColor(baseColor, 30), pattern: robotMediumHighlightPattern },
        { color: shiftHexColor(baseColor, -45), pattern: robotMediumShadowPattern },
        { color: '#f2f7ff', pattern: robotMediumEyePattern },
      ])
    }

    return drawPatternLayers(prompt, width, height, [
      { color: baseColor, pattern: robotPattern },
      { color: shiftHexColor(baseColor, 30), pattern: [[2, 1], [3, 1]] },
      { color: shiftHexColor(baseColor, -45), pattern: [[1, 5], [4, 5]] },
    ])
  }

  if (prompt.includes('飞鸟') || prompt.includes('鸟')) {
    const baseColor = resolvePromptColor(prompt, '#D4A63A')

    if (Math.min(width, height) >= 48) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: birdLargePattern },
        { color: shiftHexColor(baseColor, 28), pattern: birdLargeHighlightPattern },
        { color: shiftHexColor(baseColor, -35), pattern: birdLargeShadowPattern },
      ])
    }

    if (Math.min(width, height) >= 32) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: birdMediumPattern },
        { color: shiftHexColor(baseColor, 28), pattern: birdMediumHighlightPattern },
        { color: shiftHexColor(baseColor, -35), pattern: birdMediumShadowPattern },
      ])
    }

    return drawPatternLayers(prompt, width, height, [
      { color: baseColor, pattern: birdPattern },
      { color: shiftHexColor(baseColor, 28), pattern: [[3, 0], [2, 1], [4, 1]] },
      { color: shiftHexColor(baseColor, -35), pattern: [[1, 4], [2, 5], [4, 5]] },
    ])
  }

  if (prompt.includes('宝箱')) {
    const baseColor = resolvePromptColor(prompt, '#C98C2B')

    if (Math.min(width, height) >= 48) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: chestLargePattern },
        { color: shiftHexColor(baseColor, 26), pattern: chestLargeHighlightPattern },
        { color: shiftHexColor(baseColor, -32), pattern: chestLargeShadowPattern },
        { color: '#8b5e22', pattern: chestLargeLatchPattern },
      ])
    }

    if (Math.min(width, height) >= 32) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: chestMediumPattern },
        { color: shiftHexColor(baseColor, 26), pattern: chestMediumHighlightPattern },
        { color: shiftHexColor(baseColor, -32), pattern: chestMediumShadowPattern },
        { color: '#8b5e22', pattern: chestMediumLatchPattern },
      ])
    }

    return drawPatternLayers(prompt, width, height, [
      { color: baseColor, pattern: chestPattern },
      { color: shiftHexColor(baseColor, 26), pattern: chestHighlightPattern },
      { color: shiftHexColor(baseColor, -32), pattern: chestShadowPattern },
      { color: '#8b5e22', pattern: chestLatchPattern },
    ])
  }

  if (prompt.includes('法师')) {
    const baseColor = resolvePromptColor(prompt, '#D45C5C')

    if (Math.min(width, height) >= 48) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: mageLargePattern },
        { color: shiftHexColor(baseColor, 20), pattern: mageLargeHighlightPattern },
        { color: shiftHexColor(baseColor, -35), pattern: mageLargeShadowPattern },
      ])
    }

    if (Math.min(width, height) >= 32) {
      return drawPatternLayers(prompt, width, height, [
        { color: baseColor, pattern: mageMediumPattern },
        { color: shiftHexColor(baseColor, 20), pattern: mageMediumHighlightPattern },
        { color: shiftHexColor(baseColor, -35), pattern: mageMediumShadowPattern },
      ])
    }

    return drawPatternLayers(prompt, width, height, [
      { color: baseColor, pattern: magePattern },
      { color: shiftHexColor(baseColor, 20), pattern: [[3, 0], [2, 1], [4, 1]] },
      { color: shiftHexColor(baseColor, -35), pattern: [[2, 6], [4, 6]] },
    ])
  }

  const baseColor = resolvePromptColor(prompt, '#7B87F8')

  if (Math.min(width, height) >= 48) {
    return drawPatternLayers(prompt, width, height, [
      { color: baseColor, pattern: fallbackLargePattern },
      { color: shiftHexColor(baseColor, 24), pattern: fallbackLargeHighlightPattern },
      { color: shiftHexColor(baseColor, -30), pattern: fallbackLargeShadowPattern },
    ])
  }

  if (Math.min(width, height) >= 32) {
    return drawPatternLayers(prompt, width, height, [
      { color: baseColor, pattern: fallbackMediumPattern },
      { color: shiftHexColor(baseColor, 24), pattern: fallbackMediumHighlightPattern },
      { color: shiftHexColor(baseColor, -30), pattern: fallbackMediumShadowPattern },
    ])
  }

  return drawPatternLayers(prompt, width, height, [
    { color: baseColor, pattern: fallbackPattern },
    { color: shiftHexColor(baseColor, 24), pattern: [[2, 0], [3, 0]] },
    { color: shiftHexColor(baseColor, -30), pattern: [[2, 4], [3, 4]] },
  ])
}
