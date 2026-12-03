import { motion } from 'motion/react'
import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'

type ModalShellProps = {
  open: boolean
  label: string
  onClose: () => void
  children: ReactNode
}

function ModalShell({ open, label, onClose, children }: ModalShellProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) element.showModal()
    if (!open && element.open) element.close()
  }, [open])

  function closeFromBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialog.current) onClose()
  }

  return (
    <dialog
      ref={dialog}
      className="modal-shell"
      aria-label={label}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={closeFromBackdrop}
    >
      <motion.div
        className="modal-panel"
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.97, y: open ? 0 : 10 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </dialog>
  )
}

export default ModalShell
