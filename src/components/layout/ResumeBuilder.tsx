'use client'

import { useEffect } from 'react'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'
import { Topbar } from './Topbar'
import { EditorPanel } from '@/components/editor/EditorPanel'
import { PreviewPanel } from '@/components/preview/PreviewPanel'
import { LoadingOverlay } from '@/components/shared/LoadingOverlay'
import { useResumeStore } from '@/store'

export default function ResumeBuilder() {
  useKeyboardShortcuts()
  const loadFromStorage = useResumeStore((s) => s.loadFromStorage)

  useEffect(() => {
    loadFromStorage()
  }, [loadFromStorage])

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Topbar />
      <div
        className="grid overflow-hidden"
        style={{
          gridTemplateColumns: '420px 1fr',
          height: 'calc(100vh - 58px)',
          marginTop: '58px',
        }}
      >
        <EditorPanel />
        <PreviewPanel />
      </div>
      <LoadingOverlay />
    </div>
  )
}
