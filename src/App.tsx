import { useEffect, useState } from 'react'
import { AppHeader } from './components/AppHeader'
import { InspectorPanel } from './components/InspectorPanel'
import { PixelCanvas } from './components/PixelCanvas'
import { RestoreDraftDialog } from './components/RestoreDraftDialog'
import { SidebarControls } from './components/SidebarControls'
import { Toolbar } from './components/Toolbar'
import { useDraftEditor } from './hooks/useDraftEditor'
import { draftToPngDataUrl } from './lib/export'
import { imageDataToDraft, readImageFileToImageData } from './lib/pixelate'
import { generatePromptDraft } from './lib/prompt-generator'
import { loadDraft, saveDraft } from './lib/storage'
import type { DraftDocument } from './types/draft'

export default function App() {
  const editor = useDraftEditor()
  const [promptText, setPromptText] = useState('')
  const [selectedSize, setSelectedSize] = useState(32)
  const [zoom, setZoom] = useState(16)
  const [showGrid, setShowGrid] = useState(true)
  const [saveStatus, setSaveStatus] = useState('未保存修改')
  const [pendingRestore, setPendingRestore] = useState<DraftDocument | null>(null)

  useEffect(() => {
    const saved = loadDraft()

    if (saved) {
      setPendingRestore(saved)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      saveDraft(editor.draft)
      setSaveStatus('已自动保存')
    }, 800)

    return () => {
      window.clearTimeout(timer)
    }
  }, [editor.draft])

  const handleManualSave = () => {
    saveDraft(editor.draft)
    setSaveStatus('已手动保存')
  }

  const handleExport = () => {
    const href = draftToPngDataUrl(editor.draft)
    const link = document.createElement('a')
    link.href = href
    link.download = 'pixel-draft.png'
    link.click()
  }

  const handleGenerate = () => {
    const nextDraft = generatePromptDraft(promptText.trim() || '蓝色小机器人头像', selectedSize, selectedSize)
    editor.replaceDraft(nextDraft)
    setSaveStatus('未保存修改')
  }

  const handleUploadImage = async (file: File | null) => {
    if (!file) {
      return
    }

    if (!file.type.startsWith('image/')) {
      setSaveStatus('上传文件格式不支持')
      return
    }

    try {
      const imageData = await readImageFileToImageData(file, selectedSize, selectedSize)
      editor.replaceDraft(imageDataToDraft(imageData))
      setSaveStatus('未保存修改')
    } catch {
      setSaveStatus('参考图导入失败')
    }
  }

  const handleRestore = () => {
    if (!pendingRestore) {
      return
    }

    editor.replaceDraft(pendingRestore)
    setPendingRestore(null)
    setSaveStatus('已恢复本地草稿')
  }

  const handleApplyTool = (x: number, y: number) => {
    if (editor.tool === 'paint') {
      editor.applyPaint(x, y)
      return
    }

    if (editor.tool === 'erase') {
      editor.applyErase(x, y)
      return
    }

    if (editor.tool === 'pick') {
      editor.applyPick(x, y)
      return
    }

    editor.applyFill(x, y)
  }

  return (
    <main className="app-shell">
      <AppHeader />
      <RestoreDraftDialog open={Boolean(pendingRestore)} onRestore={handleRestore} onDismiss={() => setPendingRestore(null)} />
      <section className="workspace">
        <SidebarControls
          promptText={promptText}
          selectedSize={selectedSize}
          onPromptChange={setPromptText}
          onSizeSelect={setSelectedSize}
          onGenerate={handleGenerate}
          onUploadImage={handleUploadImage}
        />
        <section className="panel canvas-workspace">
          <Toolbar tool={editor.tool} onSelectTool={editor.setTool} onUndo={editor.undo} onRedo={editor.redo} />
          <PixelCanvas
            draft={editor.draft}
            tool={editor.tool}
            zoom={zoom}
            showGrid={showGrid}
            onZoomIn={() => setZoom((current) => Math.min(current + 4, 32))}
            onZoomOut={() => setZoom((current) => Math.max(current - 4, 8))}
            onToggleGrid={() => setShowGrid((current) => !current)}
            onApplyTool={handleApplyTool}
          />
        </section>
        <InspectorPanel
          activeColor={editor.draft.activeColor}
          saveStatus={saveStatus}
          onManualSave={handleManualSave}
          onExport={handleExport}
        />
      </section>
    </main>
  )
}
