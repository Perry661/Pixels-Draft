import { useEffect, useState } from 'react'
import { AppHeader } from './components/AppHeader'
import { InspectorPanel } from './components/InspectorPanel'
import { PixelCanvas } from './components/PixelCanvas'
import { RestoreDraftDialog } from './components/RestoreDraftDialog'
import { SidebarControls } from './components/SidebarControls'
import { Toolbar } from './components/Toolbar'
import { useDraftEditor } from './hooks/useDraftEditor'
import { draftToPngDataUrl } from './lib/export'
import { loadDraft, saveDraft } from './lib/storage'
import type { DraftDocument } from './types/draft'

export default function App() {
  const editor = useDraftEditor()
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

  const handleRestore = () => {
    if (!pendingRestore) {
      return
    }

    editor.replaceDraft(pendingRestore)
    setPendingRestore(null)
    setSaveStatus('已恢复本地草稿')
  }

  return (
    <main className="app-shell">
      <AppHeader />
      <RestoreDraftDialog open={Boolean(pendingRestore)} onRestore={handleRestore} onDismiss={() => setPendingRestore(null)} />
      <section className="workspace">
        <SidebarControls />
        <section className="panel canvas-workspace">
          <Toolbar tool={editor.tool} onSelectTool={editor.setTool} onUndo={editor.undo} onRedo={editor.redo} />
          <PixelCanvas draft={editor.draft} tool={editor.tool} />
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
