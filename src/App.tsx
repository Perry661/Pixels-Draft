import { AppHeader } from './components/AppHeader'
import { InspectorPanel } from './components/InspectorPanel'
import { PixelCanvas } from './components/PixelCanvas'
import { SidebarControls } from './components/SidebarControls'
import { Toolbar } from './components/Toolbar'
import { useDraftEditor } from './hooks/useDraftEditor'

export default function App() {
  const editor = useDraftEditor()

  return (
    <main className="app-shell">
      <AppHeader />
      <section className="workspace">
        <SidebarControls />
        <section className="panel canvas-workspace">
          <Toolbar tool={editor.tool} onSelectTool={editor.setTool} onUndo={editor.undo} onRedo={editor.redo} />
          <PixelCanvas draft={editor.draft} tool={editor.tool} />
        </section>
        <InspectorPanel activeColor={editor.draft.activeColor} />
      </section>
    </main>
  )
}
