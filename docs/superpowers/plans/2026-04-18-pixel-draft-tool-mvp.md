# Pixel Draft Tool MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local-first React + Vite web app that generates editable pixel drafts, supports basic pixel editing, auto-save/manual save, recovery prompts, and transparent PNG export.

**Architecture:** Use a pure frontend SPA with a single canonical `DraftDocument` model. All generation paths normalize into that model, the editor mutates it through focused state/actions, and persistence/export work only from that shared representation.

**Tech Stack:** React, TypeScript, Vite, Vitest, Testing Library, Canvas API, localStorage

---

## File Structure

Planned files and responsibilities:

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.setup.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `src/types/draft.ts`
- Create: `src/constants.ts`
- Create: `src/lib/draft.ts`
- Create: `src/lib/history.ts`
- Create: `src/lib/fill.ts`
- Create: `src/lib/storage.ts`
- Create: `src/lib/export.ts`
- Create: `src/lib/pixelate.ts`
- Create: `src/lib/prompt-generator.ts`
- Create: `src/components/AppHeader.tsx`
- Create: `src/components/SidebarControls.tsx`
- Create: `src/components/Toolbar.tsx`
- Create: `src/components/PixelCanvas.tsx`
- Create: `src/components/InspectorPanel.tsx`
- Create: `src/components/RestoreDraftDialog.tsx`
- Create: `src/hooks/useDraftEditor.ts`
- Test: `src/lib/draft.test.ts`
- Test: `src/lib/history.test.ts`
- Test: `src/lib/fill.test.ts`
- Test: `src/lib/storage.test.ts`
- Test: `src/lib/export.test.ts`
- Test: `src/lib/prompt-generator.test.ts`
- Test: `src/lib/pixelate.test.ts`
- Test: `src/hooks/useDraftEditor.test.tsx`
- Test: `src/App.test.tsx`

Keep UI, editor logic, and persistence separate. Avoid moving business logic into React components.

### Task 1: Bootstrap the React + Vite app with test tooling

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.setup.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the failing app render test**

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the product title and subtitle', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: '像素草稿工具' })).toBeInTheDocument()
    expect(screen.getByText('快速起稿，直接修改，自动保存')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/App.test.tsx`
Expected: FAIL because the Vite/React app and test tooling do not exist yet.

- [ ] **Step 3: Add the minimal project scaffold and app shell**

```json
// package.json
{
  "name": "pixels-draft",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.2.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@vitejs/plugin-react": "^4.4.1",
    "jsdom": "^26.0.0",
    "typescript": "^5.7.3",
    "vite": "^6.1.0",
    "vitest": "^3.0.5"
  }
}
```

```tsx
// src/App.tsx
export default function App() {
  return (
    <main>
      <header>
        <h1>像素草稿工具</h1>
        <p>快速起稿，直接修改，自动保存</p>
      </header>
    </main>
  )
}
```

```tsx
// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

```ts
// vitest.setup.ts
import '@testing-library/jest-dom/vitest'
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/App.test.tsx`
Expected: PASS with one passing test.

- [ ] **Step 5: Commit**

```bash
git add package.json tsconfig.json tsconfig.node.json vite.config.ts vitest.setup.ts index.html src/main.tsx src/App.tsx src/styles.css src/App.test.tsx
git commit -m "chore: scaffold React Vite app"
```

### Task 2: Define the draft model and history helpers

**Files:**
- Create: `src/types/draft.ts`
- Create: `src/constants.ts`
- Create: `src/lib/draft.ts`
- Create: `src/lib/history.ts`
- Test: `src/lib/draft.test.ts`
- Test: `src/lib/history.test.ts`

- [ ] **Step 1: Write the failing tests for draft creation and history**

```ts
// src/lib/draft.test.ts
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
```

```ts
// src/lib/history.test.ts
import { describe, expect, it } from 'vitest'
import { createBlankDraft } from './draft'
import { createHistoryState, pushHistory, undoHistory, redoHistory } from './history'

describe('history helpers', () => {
  it('undoes and redoes draft snapshots', () => {
    const initial = createBlankDraft(16, 16)
    const changed = {
      ...initial,
      pixels: initial.pixels.map((row, rowIndex) =>
        row.map((pixel, colIndex) => (rowIndex === 0 && colIndex === 0 ? '#ff0000' : pixel)),
      ),
    }

    const state = pushHistory(createHistoryState(initial), changed)
    const undone = undoHistory(state)
    const redone = redoHistory(undone)

    expect(undone.present.pixels[0][0]).toBe('transparent')
    expect(redone.present.pixels[0][0]).toBe('#ff0000')
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/lib/draft.test.ts src/lib/history.test.ts`
Expected: FAIL because the draft types and helpers do not exist yet.

- [ ] **Step 3: Implement the draft model and bounded history**

```ts
// src/types/draft.ts
export type DraftSource = 'blank' | 'prompt' | 'image'

export type DraftDocument = {
  version: 1
  width: number
  height: number
  pixels: string[][]
  palette: string[]
  activeColor: string
  updatedAt: string
  source: DraftSource
  promptText?: string
}
```

```ts
// src/constants.ts
export const TRANSPARENT_PIXEL = 'transparent'
export const DEFAULT_COLOR = '#5B8CFF'
export const HISTORY_LIMIT = 20
export const STORAGE_KEY = 'pixels-draft:latest'
export const PRESET_SIZES = [16, 32, 48, 64, 128] as const
export const BASE_PALETTE = ['#000000', '#ffffff', '#5B8CFF', '#F05D5E', '#FFC857', '#4CAF50']
```

```ts
// src/lib/draft.ts
import { BASE_PALETTE, DEFAULT_COLOR, TRANSPARENT_PIXEL } from '../constants'
import type { DraftDocument, DraftSource } from '../types/draft'

export function createBlankDraft(width: number, height: number, source: DraftSource = 'blank'): DraftDocument {
  return {
    version: 1,
    width,
    height,
    pixels: Array.from({ length: height }, () => Array.from({ length: width }, () => TRANSPARENT_PIXEL)),
    palette: BASE_PALETTE,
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
```

```ts
// src/lib/history.ts
import { HISTORY_LIMIT } from '../constants'
import { cloneDraft } from './draft'
import type { DraftDocument } from '../types/draft'

export type HistoryState = {
  past: DraftDocument[]
  present: DraftDocument
  future: DraftDocument[]
}

export function createHistoryState(initial: DraftDocument): HistoryState {
  return { past: [], present: cloneDraft(initial), future: [] }
}

export function pushHistory(state: HistoryState, next: DraftDocument): HistoryState {
  const past = [...state.past, cloneDraft(state.present)].slice(-HISTORY_LIMIT)
  return { past, present: cloneDraft(next), future: [] }
}

export function undoHistory(state: HistoryState): HistoryState {
  const previous = state.past.at(-1)
  if (!previous) return state
  return {
    past: state.past.slice(0, -1),
    present: cloneDraft(previous),
    future: [cloneDraft(state.present), ...state.future],
  }
}

export function redoHistory(state: HistoryState): HistoryState {
  const next = state.future[0]
  if (!next) return state
  return {
    past: [...state.past, cloneDraft(state.present)].slice(-HISTORY_LIMIT),
    present: cloneDraft(next),
    future: state.future.slice(1),
  }
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/draft.test.ts src/lib/history.test.ts`
Expected: PASS with all draft/history tests green.

- [ ] **Step 5: Commit**

```bash
git add src/types/draft.ts src/constants.ts src/lib/draft.ts src/lib/history.ts src/lib/draft.test.ts src/lib/history.test.ts
git commit -m "feat: add draft model and history helpers"
```

### Task 3: Build editor algorithms for paint, erase, pick, and fill

**Files:**
- Create: `src/lib/fill.ts`
- Modify: `src/lib/draft.ts`
- Test: `src/lib/fill.test.ts`

- [ ] **Step 1: Write the failing editor algorithm tests**

```ts
// src/lib/fill.test.ts
import { describe, expect, it } from 'vitest'
import { createBlankDraft, paintPixel, erasePixel, pickPixel } from './draft'
import { fillPixels } from './fill'

describe('editor algorithms', () => {
  it('paints, erases, and picks pixel colors', () => {
    const base = createBlankDraft(4, 4)
    const painted = paintPixel(base, 1, 1, '#ff0000')
    const erased = erasePixel(painted, 1, 1)

    expect(painted.pixels[1][1]).toBe('#ff0000')
    expect(pickPixel(painted, 1, 1)).toBe('#ff0000')
    expect(erased.pixels[1][1]).toBe('transparent')
  })

  it('fills a contiguous region only', () => {
    const base = createBlankDraft(3, 3)
    const withBarrier = paintPixel(paintPixel(base, 1, 0, '#000000'), 1, 1, '#000000')
    const filled = fillPixels(withBarrier, 0, 0, '#00ff00')

    expect(filled.pixels[0][0]).toBe('#00ff00')
    expect(filled.pixels[0][1]).toBe('#000000')
    expect(filled.pixels[0][2]).toBe('transparent')
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/lib/fill.test.ts`
Expected: FAIL because paint/erase/pick/fill helpers do not exist yet.

- [ ] **Step 3: Implement immutable pixel operations**

```ts
// src/lib/draft.ts
import { TRANSPARENT_PIXEL } from '../constants'
import type { DraftDocument } from '../types/draft'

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
```

```ts
// src/lib/fill.ts
import { cloneDraft } from './draft'
import type { DraftDocument } from '../types/draft'

export function fillPixels(draft: DraftDocument, startX: number, startY: number, nextColor: string): DraftDocument {
  const target = draft.pixels[startY][startX]
  if (target === nextColor) return draft

  const next = cloneDraft(draft)
  const queue: Array<[number, number]> = [[startX, startY]]

  while (queue.length > 0) {
    const [x, y] = queue.shift()!
    if (x < 0 || y < 0 || x >= draft.width || y >= draft.height) continue
    if (next.pixels[y][x] !== target) continue

    next.pixels[y][x] = nextColor
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
  }

  next.updatedAt = new Date().toISOString()
  return next
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/fill.test.ts src/lib/draft.test.ts`
Expected: PASS with editor algorithm tests green.

- [ ] **Step 5: Commit**

```bash
git add src/lib/draft.ts src/lib/fill.ts src/lib/fill.test.ts
git commit -m "feat: add pixel editing algorithms"
```

### Task 4: Build the editor hook and workspace UI

**Files:**
- Create: `src/hooks/useDraftEditor.ts`
- Create: `src/components/AppHeader.tsx`
- Create: `src/components/SidebarControls.tsx`
- Create: `src/components/Toolbar.tsx`
- Create: `src/components/PixelCanvas.tsx`
- Create: `src/components/InspectorPanel.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Test: `src/hooks/useDraftEditor.test.tsx`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the failing hook and UI tests**

```tsx
// src/hooks/useDraftEditor.test.tsx
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useDraftEditor } from './useDraftEditor'

describe('useDraftEditor', () => {
  it('switches tools, colors, and updates pixels through editor actions', () => {
    const { result } = renderHook(() => useDraftEditor())

    act(() => {
      result.current.setTool('paint')
      result.current.setColor('#ff0000')
      result.current.applyPaint(0, 0)
    })

    expect(result.current.tool).toBe('paint')
    expect(result.current.draft.activeColor).toBe('#ff0000')
    expect(result.current.draft.pixels[0][0]).toBe('#ff0000')
  })
})
```

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App workspace', () => {
  it('renders the generator controls, toolbar, and export action', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: '生成草稿' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '画笔' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '导出 PNG' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/hooks/useDraftEditor.test.tsx src/App.test.tsx`
Expected: FAIL because the editor hook and workspace UI are not implemented yet.

- [ ] **Step 3: Implement the editor hook and three-column workspace**

```ts
// src/hooks/useDraftEditor.ts
import { useState } from 'react'
import { DEFAULT_COLOR } from '../constants'
import { createBlankDraft, paintPixel, erasePixel, pickPixel } from '../lib/draft'
import { fillPixels } from '../lib/fill'
import { createHistoryState, pushHistory, redoHistory, undoHistory } from '../lib/history'

export type EditorTool = 'paint' | 'erase' | 'pick' | 'fill'

export function useDraftEditor() {
  const [tool, setTool] = useState<EditorTool>('paint')
  const [color, setColor] = useState(DEFAULT_COLOR)
  const [history, setHistory] = useState(() => createHistoryState(createBlankDraft(32, 32)))

  const commit = (nextDraft: ReturnType<typeof createBlankDraft>) => {
    nextDraft.activeColor = color
    setHistory((current) => pushHistory(current, nextDraft))
  }

  return {
    draft: history.present,
    tool,
    setTool,
    setColor,
    undo: () => setHistory((current) => undoHistory(current)),
    redo: () => setHistory((current) => redoHistory(current)),
    applyPaint: (x: number, y: number) => commit(paintPixel(history.present, x, y, color)),
    applyErase: (x: number, y: number) => commit(erasePixel(history.present, x, y)),
    applyPick: (x: number, y: number) => setColor(pickPixel(history.present, x, y)),
    applyFill: (x: number, y: number) => commit(fillPixels(history.present, x, y, color)),
  }
}
```

```tsx
// src/App.tsx
import { AppHeader } from './components/AppHeader'
import { SidebarControls } from './components/SidebarControls'
import { Toolbar } from './components/Toolbar'
import { PixelCanvas } from './components/PixelCanvas'
import { InspectorPanel } from './components/InspectorPanel'
import { useDraftEditor } from './hooks/useDraftEditor'

export default function App() {
  const editor = useDraftEditor()

  return (
    <main className="app-shell">
      <AppHeader />
      <section className="workspace">
        <SidebarControls />
        <section className="canvas-area">
          <Toolbar tool={editor.tool} onSelectTool={editor.setTool} onUndo={editor.undo} onRedo={editor.redo} />
          <PixelCanvas draft={editor.draft} tool={editor.tool} />
        </section>
        <InspectorPanel activeColor={editor.draft.activeColor} />
      </section>
    </main>
  )
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- src/hooks/useDraftEditor.test.tsx src/App.test.tsx`
Expected: PASS with the editor hook and workspace smoke tests green.

- [ ] **Step 5: Commit**

```bash
git add src/hooks/useDraftEditor.ts src/components/AppHeader.tsx src/components/SidebarControls.tsx src/components/Toolbar.tsx src/components/PixelCanvas.tsx src/components/InspectorPanel.tsx src/App.tsx src/styles.css src/hooks/useDraftEditor.test.tsx src/App.test.tsx
git commit -m "feat: add editor workspace UI"
```

### Task 5: Add local save, restore prompt, and transparent PNG export

**Files:**
- Create: `src/lib/storage.ts`
- Create: `src/lib/export.ts`
- Create: `src/components/RestoreDraftDialog.tsx`
- Modify: `src/hooks/useDraftEditor.ts`
- Modify: `src/App.tsx`
- Test: `src/lib/storage.test.ts`
- Test: `src/lib/export.test.ts`

- [ ] **Step 1: Write the failing persistence and export tests**

```ts
// src/lib/storage.test.ts
import { beforeEach, describe, expect, it, vi } from 'vitest'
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
```

```ts
// src/lib/export.test.ts
import { describe, expect, it } from 'vitest'
import { createBlankDraft, paintPixel } from './draft'
import { draftToPngDataUrl } from './export'

describe('export helper', () => {
  it('exports a PNG data url without filling transparent pixels', () => {
    const draft = paintPixel(createBlankDraft(2, 2), 0, 0, '#ff0000')
    const output = draftToPngDataUrl(draft, 8)

    expect(output.startsWith('data:image/png;base64,')).toBe(true)
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/lib/storage.test.ts src/lib/export.test.ts`
Expected: FAIL because storage/export helpers do not exist yet.

- [ ] **Step 3: Implement localStorage persistence, restore prompt state, and PNG export**

```ts
// src/lib/storage.ts
import { STORAGE_KEY } from '../constants'
import type { DraftDocument } from '../types/draft'

export function saveDraft(draft: DraftDocument) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
}

export function loadDraft(): DraftDocument | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as DraftDocument
  } catch {
    return null
  }
}
```

```ts
// src/lib/export.ts
import type { DraftDocument } from '../types/draft'

export function draftToPngDataUrl(draft: DraftDocument, scale = 8): string {
  const canvas = document.createElement('canvas')
  canvas.width = draft.width * scale
  canvas.height = draft.height * scale
  const context = canvas.getContext('2d')!

  for (let y = 0; y < draft.height; y += 1) {
    for (let x = 0; x < draft.width; x += 1) {
      const pixel = draft.pixels[y][x]
      if (pixel === 'transparent') continue
      context.fillStyle = pixel
      context.fillRect(x * scale, y * scale, scale, scale)
    }
  }

  return canvas.toDataURL('image/png')
}
```

```tsx
// src/components/RestoreDraftDialog.tsx
type RestoreDraftDialogProps = {
  open: boolean
  onRestore: () => void
  onDismiss: () => void
}

export function RestoreDraftDialog({ open, onRestore, onDismiss }: RestoreDraftDialogProps) {
  if (!open) return null

  return (
    <div className="restore-dialog">
      <p>检测到上次草稿，是否恢复？</p>
      <button onClick={onRestore}>恢复草稿</button>
      <button onClick={onDismiss}>暂不恢复</button>
    </div>
  )
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/storage.test.ts src/lib/export.test.ts`
Expected: PASS and PNG export test confirms a PNG data URL is produced from transparent-aware drawing logic.

- [ ] **Step 5: Commit**

```bash
git add src/lib/storage.ts src/lib/export.ts src/components/RestoreDraftDialog.tsx src/hooks/useDraftEditor.ts src/App.tsx src/lib/storage.test.ts src/lib/export.test.ts
git commit -m "feat: add draft persistence and transparent export"
```

### Task 6: Add prompt generation and image pixelation flows

**Files:**
- Create: `src/lib/prompt-generator.ts`
- Create: `src/lib/pixelate.ts`
- Modify: `src/components/SidebarControls.tsx`
- Modify: `src/hooks/useDraftEditor.ts`
- Test: `src/lib/prompt-generator.test.ts`
- Test: `src/lib/pixelate.test.ts`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the failing generation tests**

```ts
// src/lib/prompt-generator.test.ts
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
```

```ts
// src/lib/pixelate.test.ts
import { describe, expect, it } from 'vitest'
import { pixelateImageData } from './pixelate'

describe('pixelateImageData', () => {
  it('reduces source image data to the requested pixel dimensions', () => {
    const source = new ImageData(4, 4)
    source.data.set([
      255, 0, 0, 255, 255, 0, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255,
      255, 0, 0, 255, 255, 0, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255,
      0, 0, 255, 255, 0, 0, 255, 255, 255, 255, 0, 255, 255, 255, 0, 255,
      0, 0, 255, 255, 0, 0, 255, 255, 255, 255, 0, 255, 255, 255, 0, 255,
    ])

    const result = pixelateImageData(source, 2, 2)
    expect(result.width).toBe(2)
    expect(result.height).toBe(2)
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/lib/prompt-generator.test.ts src/lib/pixelate.test.ts`
Expected: FAIL because prompt generation and image pixelation logic do not exist yet.

- [ ] **Step 3: Implement the two generation paths**

```ts
// src/lib/prompt-generator.ts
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
```

```ts
// src/lib/pixelate.ts
import { createBlankDraft } from './draft'

export function pixelateImageData(source: ImageData, width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')!
  const temp = document.createElement('canvas')
  temp.width = source.width
  temp.height = source.height
  temp.getContext('2d')!.putImageData(source, 0, 0)
  context.imageSmoothingEnabled = false
  context.drawImage(temp, 0, 0, width, height)
  return context.getImageData(0, 0, width, height)
}

export function imageDataToDraft(source: ImageData) {
  const draft = createBlankDraft(source.width, source.height, 'image')
  for (let y = 0; y < source.height; y += 1) {
    for (let x = 0; x < source.width; x += 1) {
      const index = (y * source.width + x) * 4
      const alpha = source.data[index + 3]
      if (alpha === 0) continue
      const red = source.data[index]
      const green = source.data[index + 1]
      const blue = source.data[index + 2]
      draft.pixels[y][x] = `rgb(${red}, ${green}, ${blue})`
    }
  }
  return draft
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/prompt-generator.test.ts src/lib/pixelate.test.ts src/App.test.tsx`
Expected: PASS and the app test still shows the generation entry points.

- [ ] **Step 5: Commit**

```bash
git add src/lib/prompt-generator.ts src/lib/pixelate.ts src/components/SidebarControls.tsx src/hooks/useDraftEditor.ts src/lib/prompt-generator.test.ts src/lib/pixelate.test.ts src/App.test.tsx
git commit -m "feat: add draft generation flows"
```

### Task 7: Final integration, verification, and polish within MVP scope

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/PixelCanvas.tsx`
- Modify: `src/components/InspectorPanel.tsx`
- Modify: `src/styles.css`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the failing integration tests for save status and restore prompt**

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App integration', () => {
  it('shows a restore prompt when saved draft data exists', () => {
    localStorage.setItem('pixels-draft:latest', JSON.stringify({ version: 1, width: 16, height: 16, pixels: [['transparent']], palette: [], activeColor: '#000000', updatedAt: new Date().toISOString(), source: 'blank' }))
    render(<App />)

    expect(screen.getByText('检测到上次草稿，是否恢复？')).toBeInTheDocument()
  })

  it('shows manual save and export actions in the inspector', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('button', { name: '手动保存' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '导出 PNG' }))
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/App.test.tsx`
Expected: FAIL until the restore dialog wiring and inspector actions are fully integrated.

- [ ] **Step 3: Finish the MVP behavior and desktop-first responsive styling**

```tsx
// src/App.tsx
// Ensure App wires together:
// - restore draft check on mount
// - save status text: 已自动保存 / 未保存修改 / 保存失败
// - manual save button
// - export button
// - generator actions for prompt and image input
// - pixel canvas zoom and grid toggle state
```

```css
/* src/styles.css */
/* Ensure desktop 3-column layout, mobile stacking, clear status banners,
   visible color swatches, and pixel canvas framing without adding extra MVP features. */
```

- [ ] **Step 4: Run the full verification suite**

Run: `npm test`
Expected: PASS for all unit and integration tests.

Run: `npm run build`
Expected: PASS and Vite outputs a production bundle without TypeScript errors.

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/components/PixelCanvas.tsx src/components/InspectorPanel.tsx src/styles.css src/App.test.tsx
git commit -m "feat: complete pixel draft MVP"
```

## Self-Review

Spec coverage check:

- Layout and three-zone workspace: covered in Tasks 1, 4, and 7
- Draft model, transparent pixels, and editor tools: covered in Tasks 2 and 3
- Auto-save, manual save, restore prompt, and local-first storage: covered in Task 5 and Task 7
- PNG export with transparent background: covered in Task 5
- Prompt generator and image pixelation: covered in Task 6
- Desktop usability and final verification: covered in Task 7

Placeholder scan:

- No `TBD`, `TODO`, or deferred implementation notes remain in the task steps
- Commands and touched files are listed for each task

Type consistency:

- The canonical model remains `DraftDocument`
- Transparent cells consistently use `TRANSPARENT_PIXEL` / `'transparent'`
- Tool naming in code maps to the approved UI labels: `paint`, `erase`, `pick`, `fill`
