type InspectorPanelProps = {
  activeColor: string
  saveStatus: string
  onManualSave: () => void
  onExport: () => void
}

export function InspectorPanel({ activeColor, saveStatus, onManualSave, onExport }: InspectorPanelProps) {
  return (
    <aside className="panel inspector-panel" aria-label="草稿信息区">
      <h2>当前草稿信息</h2>
      <p>当前颜色：{activeColor}</p>
      <p>{saveStatus}</p>
      <div className="color-swatch" style={{ backgroundColor: activeColor }} />
      <button type="button" onClick={onManualSave}>
        手动保存
      </button>
      <button type="button" onClick={onExport}>
        导出 PNG
      </button>
    </aside>
  )
}
