type SidebarControlsProps = {
  promptText: string
  selectedSize: number
  isGenerating: boolean
  onPromptChange: (value: string) => void
  onSizeSelect: (size: number) => void
  onGenerate: () => void
  onUploadImage: (file: File | null) => void
}

const presetSizes = [16, 32, 48, 64, 128]

export function SidebarControls({
  promptText,
  selectedSize,
  isGenerating,
  onPromptChange,
  onSizeSelect,
  onGenerate,
  onUploadImage,
}: SidebarControlsProps) {
  return (
    <section className="panel sidebar-controls" aria-label="起稿控制区">
      <h2>起稿输入</h2>
      <div className="stack">
        <button type="button">文本提示词</button>
        <label className="upload-label">
          上传参考图
          <input
            hidden
            type="file"
            accept="image/*"
            aria-label="上传参考图"
            onChange={(event) => onUploadImage(event.target.files?.[0] ?? null)}
          />
        </label>
        <textarea
          aria-label="提示词输入"
          placeholder="例如：蓝色小机器人头像"
          rows={4}
          value={promptText}
          onChange={(event) => onPromptChange(event.target.value)}
        />
        <div className="size-grid" aria-label="尺寸选择">
          {presetSizes.map((size) => (
            <button
              key={size}
              type="button"
              className={selectedSize === size ? 'is-active' : undefined}
              onClick={() => onSizeSelect(size)}
            >
              {size}x{size}
            </button>
          ))}
        </div>
        <button type="button" disabled={isGenerating} onClick={onGenerate}>
          {isGenerating ? '生成中...' : '生成草稿'}
        </button>
      </div>
    </section>
  )
}
