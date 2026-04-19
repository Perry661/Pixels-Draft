type RestoreDraftDialogProps = {
  open: boolean
  onRestore: () => void
  onDismiss: () => void
}

export function RestoreDraftDialog({ open, onRestore, onDismiss }: RestoreDraftDialogProps) {
  if (!open) {
    return null
  }

  return (
    <div className="restore-dialog" role="dialog" aria-modal="true" aria-label="恢复草稿">
      <p>检测到上次草稿，是否恢复？</p>
      <div className="restore-actions">
        <button type="button" onClick={onRestore}>
          恢复草稿
        </button>
        <button type="button" onClick={onDismiss}>
          暂不恢复
        </button>
      </div>
    </div>
  )
}
