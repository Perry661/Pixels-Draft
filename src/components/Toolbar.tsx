import type { EditorTool } from '../hooks/useDraftEditor'

type ToolbarProps = {
  tool: EditorTool
  onSelectTool: (tool: EditorTool) => void
  onUndo: () => void
  onRedo: () => void
}

const toolLabels: Array<{ id: EditorTool; label: string }> = [
  { id: 'paint', label: '画笔' },
  { id: 'erase', label: '橡皮' },
  { id: 'pick', label: '选色' },
  { id: 'fill', label: '填充' },
]

export function Toolbar({ tool, onSelectTool, onUndo, onRedo }: ToolbarProps) {
  return (
    <div className="toolbar" aria-label="工具栏">
      {toolLabels.map((item) => (
        <button
          key={item.id}
          type="button"
          className={tool === item.id ? 'is-active' : undefined}
          onClick={() => onSelectTool(item.id)}
        >
          {item.label}
        </button>
      ))}
      <button type="button" onClick={onUndo}>
        撤销
      </button>
      <button type="button" onClick={onRedo}>
        重做
      </button>
    </div>
  )
}
