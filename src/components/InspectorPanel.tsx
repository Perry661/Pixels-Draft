type InspectorPanelProps = {
  activeColor: string
}

export function InspectorPanel({ activeColor }: InspectorPanelProps) {
  return (
    <aside className="panel inspector-panel" aria-label="草稿信息区">
      <h2>当前草稿信息</h2>
      <p>当前颜色：{activeColor}</p>
      <div className="color-swatch" style={{ backgroundColor: activeColor }} />
      <button type="button">手动保存</button>
      <button type="button">导出 PNG</button>
    </aside>
  )
}
