import { useState } from 'react'
import type { DraftDocument } from '../types/draft'
import type { EditorTool } from '../hooks/useDraftEditor'

type PixelCanvasProps = {
  draft: DraftDocument
  tool: EditorTool
  zoom: number
  showGrid: boolean
  onZoomIn: () => void
  onZoomOut: () => void
  onToggleGrid: () => void
  onApplyTool: (x: number, y: number) => void
}

export function PixelCanvas({
  draft,
  tool,
  zoom,
  showGrid,
  onZoomIn,
  onZoomOut,
  onToggleGrid,
  onApplyTool,
}: PixelCanvasProps) {
  const filledPixels = draft.pixels.flat().filter((pixel) => pixel !== 'transparent').length
  const [isDrawing, setIsDrawing] = useState(false)

  return (
    <section className="canvas-panel" aria-label="像素画布区">
      <div className="canvas-toolbar">
        <div className="canvas-actions">
          <button type="button" onClick={onZoomOut}>
            缩小
          </button>
          <button type="button" onClick={onZoomIn}>
            放大
          </button>
          <button type="button" onClick={onToggleGrid}>
            {showGrid ? '网格 开' : '网格 关'}
          </button>
        </div>
        <span>画布尺寸：{draft.width}x{draft.height}</span>
        <span>已着色像素：{filledPixels}</span>
        <span>当前工具：{tool}</span>
      </div>
      <div
        className={`canvas-grid ${showGrid ? 'with-grid' : 'without-grid'}`}
        style={{
          gridTemplateColumns: `repeat(${draft.width}, ${zoom}px)`,
          gridTemplateRows: `repeat(${draft.height}, ${zoom}px)`,
        }}
        onMouseLeave={() => setIsDrawing(false)}
        onMouseUp={() => setIsDrawing(false)}
      >
        {draft.pixels.map((row, y) =>
          row.map((pixel, x) => (
            <button
              key={`${x}-${y}`}
              type="button"
              className="pixel-cell"
              aria-label={`像素 ${x},${y}`}
              style={{ backgroundColor: pixel === 'transparent' ? 'transparent' : pixel }}
              onMouseDown={() => {
                setIsDrawing(true)
                onApplyTool(x, y)
              }}
              onMouseEnter={() => {
                if (isDrawing && (tool === 'paint' || tool === 'erase')) {
                  onApplyTool(x, y)
                }
              }}
            />
          )),
        )}
      </div>
    </section>
  )
}
