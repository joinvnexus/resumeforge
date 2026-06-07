'use client'

import { Moon, Sun, Printer, Download, Undo2, Redo2, FileText, RotateCcw, ClipboardCopy } from 'lucide-react'
import { useUIStore, useResumeStore } from '@/store'
import { useResumeExport } from '@/hooks/useResumeExport'
import { useTheme } from '@/hooks/useTheme'
import { useResetResume } from '@/hooks/useResetResume'
import { useClipboard } from '@/hooks/useClipboard'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { resumeToPlainText } from '@/lib/text-export'
import { cn } from '@/utils'

export function Topbar() {
  const { theme, toggleTheme } = useTheme()
  const { activeView, setActiveView, addToast } = useUIStore()
  const { canUndo, canRedo, undo, redo, historyLabel } = useResumeStore()
  const { exportPdf, printDocument } = useResumeExport()
  const { requestReset, confirmReset, cancelReset, isPendingReset } = useResetResume()
  const { copy, isCopied } = useClipboard()

  const resumeState = useResumeStore((s) => s)

  async function handleCopyText() {
    const ok = await copy(resumeToPlainText(resumeState))
    addToast(ok ? 'success' : 'error', ok ? 'Resume copied to clipboard!' : 'Clipboard unavailable')
  }

  return (
    <>
      <header
        className={cn(
          'no-print fixed top-0 left-0 right-0 z-50 h-[58px]',
          'bg-[var(--surface)] border-b border-[var(--border)]',
          'flex items-center px-5 gap-3',
          'shadow-[var(--shadow-sm)]',
        )}
      >
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 flex-shrink-0 text-[var(--accent)] no-underline"
          aria-label="ResumeForge home"
        >
          <span className="bg-[var(--accent)] text-white w-[30px] h-[30px] rounded-[7px] grid place-items-center flex-shrink-0">
            <FileText size={14} aria-hidden />
          </span>
          <span className="font-serif font-bold text-[1.2rem]">
            ResumeForge{' '}
            <span className="bg-[var(--accent)] text-white text-[0.6rem] font-bold px-1 py-px rounded align-middle ml-0.5">
              v2
            </span>
          </span>
        </a>

        <div className="w-px h-[26px] bg-[var(--border)] mx-1" aria-hidden />

        {/* View tabs */}
        <nav
          role="tablist"
          aria-label="Document view"
          className="flex bg-[var(--surface2)] border border-[var(--border)] rounded-[var(--radius-sm)] p-[3px] gap-0.5"
        >
          <ViewTab
            active={activeView === 'resume'}
            onClick={() => setActiveView('resume')}
            role="tab"
            aria-selected={activeView === 'resume'}
          >
            Resume
          </ViewTab>
          <ViewTab
            active={activeView === 'coverletter'}
            onClick={() => setActiveView('coverletter')}
            role="tab"
            aria-selected={activeView === 'coverletter'}
          >
            Cover Letter
          </ViewTab>
        </nav>

        <div className="flex-1" />

        {/* Undo / Redo */}
        <div className="flex items-center gap-1" role="group" aria-label="History controls">
          <Tooltip content="Undo (Ctrl+Z)" side="bottom">
            <Button variant="ghost" size="icon" onClick={undo} disabled={!canUndo()} aria-label="Undo">
              <Undo2 size={15} aria-hidden />
            </Button>
          </Tooltip>
          <Tooltip content="Redo (Ctrl+Y)" side="bottom">
            <Button variant="ghost" size="icon" onClick={redo} disabled={!canRedo()} aria-label="Redo">
              <Redo2 size={15} aria-hidden />
            </Button>
          </Tooltip>
          <span
            className="text-[0.72rem] text-[var(--text3)] font-mono min-w-[52px] text-center select-none"
            aria-live="polite"
            aria-label={`History ${historyLabel()}`}
          >
            {historyLabel()}
          </span>
        </div>

        <div className="w-px h-[26px] bg-[var(--border)] mx-1" aria-hidden />

        {/* Action buttons */}
        <div className="flex items-center gap-1.5">
          <Tooltip content="Print" side="bottom">
            <Button variant="ghost" size="icon" onClick={printDocument} aria-label="Print document">
              <Printer size={15} aria-hidden />
            </Button>
          </Tooltip>

          {activeView === 'resume' && (
            <Tooltip content={isCopied ? 'Copied!' : 'Copy as plain text'} side="bottom">
              <Button variant="ghost" size="icon" onClick={handleCopyText} aria-label="Copy resume as plain text">
                <ClipboardCopy size={15} aria-hidden />
              </Button>
            </Tooltip>
          )}

          <Tooltip content="Reset resume" side="bottom">
            <Button variant="ghost" size="icon" onClick={requestReset} aria-label="Reset resume to defaults">
              <RotateCcw size={15} aria-hidden />
            </Button>
          </Tooltip>

          <Tooltip content={theme === 'dark' ? 'Light mode' : 'Dark mode'} side="bottom">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={15} aria-hidden /> : <Moon size={15} aria-hidden />}
            </Button>
          </Tooltip>

          <Button
            variant="primary"
            size="md"
            onClick={() => exportPdf(activeView === 'coverletter' ? 'coverletter' : 'resume')}
            aria-label="Export as PDF"
          >
            <Download size={14} aria-hidden />
            Export PDF
          </Button>
        </div>
      </header>

      {/* Reset confirmation */}
      <ConfirmDialog
        open={isPendingReset}
        title="Reset resume?"
        description="All your resume data will be cleared and replaced with the default template. This cannot be undone."
        confirmLabel="Yes, reset"
        cancelLabel="Keep editing"
        variant="danger"
        onConfirm={confirmReset}
        onCancel={cancelReset}
      />
    </>
  )
}

interface ViewTabProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active: boolean
}

function ViewTab({ active, children, ...props }: ViewTabProps) {
  return (
    <button
      {...props}
      className={cn(
        'px-[13px] py-[5px] rounded-[5px] text-[0.8rem] font-medium cursor-pointer border-none',
        'transition-all duration-200 font-sans',
        active
          ? 'bg-[var(--accent)] text-white'
          : 'bg-transparent text-[var(--text2)] hover:bg-[var(--surface)] hover:text-[var(--text)]',
      )}
    >
      {children}
    </button>
  )
}
