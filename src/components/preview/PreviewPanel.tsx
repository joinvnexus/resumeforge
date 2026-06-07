'use client'

import { useRef } from 'react'
import { Eye, ZoomIn, ZoomOut } from 'lucide-react'
import { useUIStore } from '@/store'
import { usePreviewScale } from '@/hooks/usePreviewScale'
import { ResumePreview } from './ResumePreview'
import { CoverLetterPreview } from './CoverLetterPreview'
import { Button } from '@/components/ui/Button'

export function PreviewPanel() {
  const activeView = useUIStore((s) => s.activeView)
  const { zoomIn, zoomOut, resetZoom } = useUIStore()
  const panelRef = useRef<HTMLElement>(null)
  const { scale, bottomOffset, zoomLevel } = usePreviewScale(panelRef)

  const zoomPercentage = Math.round(zoomLevel * 100)

  return (
    <main
      ref={panelRef}
      className="bg-[var(--bg)] overflow-y-auto flex flex-col items-center px-7 pt-9 pb-9"
      id="preview-panel"
      style={{ transition: 'background var(--transition)' }}
      aria-label="Resume live preview"
    >
      {/* Label and Zoom Controls */}
      <div className="self-start flex items-center gap-2 text-[0.72rem] font-semibold text-[var(--text3)] uppercase tracking-[0.08em] mb-4 no-print">
        <Eye size={13} aria-hidden />
        Live Preview
        <span className="flex-1 h-px bg-[var(--border)] w-40 block" aria-hidden />
        <div className="flex items-center gap-1" role="group" aria-label="Zoom controls">
          <Button variant="ghost" size="icon" onClick={zoomOut} disabled={zoomLevel <= 0.5} aria-label="Zoom out">
            <ZoomOut size={13} aria-hidden />
          </Button>
          <button
            className="text-[0.72rem] font-mono font-medium text-[var(--text2)] hover:text-[var(--text)] cursor-pointer px-2"
            onClick={resetZoom}
            aria-label={`Reset zoom to 100%. Current zoom: ${zoomPercentage}%`}
          >
            {zoomPercentage}%
          </button>
          <Button variant="ghost" size="icon" onClick={zoomIn} disabled={zoomLevel >= 2} aria-label="Zoom in">
            <ZoomIn size={13} aria-hidden />
          </Button>
        </div>
      </div>

      {/* Resume */}
      <div
        id="resume-wrapper"
        className="w-[794px] bg-white shadow-[var(--shadow-lg)] rounded-[4px] overflow-hidden"
        style={{
          transformOrigin: 'top center',
          transform: `scale(${scale})`,
          marginBottom: `${bottomOffset}px`,
          display: activeView === 'resume' ? '' : 'none',
        }}
        aria-hidden={activeView !== 'resume'}
      >
        <ResumePreview />
      </div>

      {/* Cover letter */}
      <div
        style={{
          transformOrigin: 'top center',
          transform: `scale(${scale})`,
          marginBottom: `${bottomOffset}px`,
          display: activeView === 'coverletter' ? 'block' : 'none',
        }}
        aria-hidden={activeView !== 'coverletter'}
      >
        <CoverLetterPreview />
      </div>
    </main>
  )
}
