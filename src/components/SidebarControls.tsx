export function SidebarControls() {
  return (
    <section className="panel sidebar-controls" aria-label="起稿控制区">
      <h2>起稿输入</h2>
      <div className="stack">
        <button type="button">文本提示词</button>
        <button type="button">上传参考图</button>
        <textarea aria-label="提示词输入" placeholder="例如：蓝色小机器人头像" rows={4} />
        <div className="size-grid" aria-label="尺寸选择">
          <button type="button">16x16</button>
          <button type="button">32x32</button>
          <button type="button">48x48</button>
          <button type="button">64x64</button>
          <button type="button">128x128</button>
        </div>
        <button type="button">生成草稿</button>
      </div>
    </section>
  )
}
