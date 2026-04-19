import type { DraftDocument } from '../types/draft'
import type { EditorTool } from '../hooks/useDraftEditor'

type PixelCanvasProps = {
  draft: DraftDocument
  tool: EditorTool
}

export function PixelCanvas({ draft, tool }: PixelCanvasProps) {
  return (
    <section className="canvas-panel" aria-label="像素画布区">
      <div className="canvas-toolbar">
        <span>{draft.width}x{draft.height}</span>
        <span>当前工具：{tool}</span>
      </div>
      <div className="canvas-grid" aria-hidden="true" />
    </section>
  )
}
