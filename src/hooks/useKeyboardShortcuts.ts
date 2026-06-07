'use client'

import { useEffect } from 'react'
import { useResumeStore } from '@/store'
import { useUIStore } from '@/store'

export function useKeyboardShortcuts() {
  const { undo, redo, canUndo, canRedo } = useResumeStore()
  const { zoomIn, zoomOut, resetZoom } = useUIStore()

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const isMac = navigator.platform.toUpperCase().includes('MAC')
      const cmdOrCtrl = isMac ? e.metaKey : e.ctrlKey

      // Undo/Redo
      if (cmdOrCtrl && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        if (canUndo()) undo()
      }
      if (cmdOrCtrl && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault()
        if (canRedo()) redo()
      }

      // Zoom shortcuts
      if (cmdOrCtrl && !e.altKey && !e.shiftKey) {
        if (e.key === '+' || e.key === '=') {
          e.preventDefault()
          zoomIn()
        }
        if (e.key === '-' || e.key === '_') {
          e.preventDefault()
          zoomOut()
        }
        if (e.key === '0') {
          e.preventDefault()
          resetZoom()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo, canUndo, canRedo, zoomIn, zoomOut, resetZoom])
}
