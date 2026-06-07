'use client'

import { Wand2, Eraser } from 'lucide-react'
import { useResumeStore, useUIStore } from '@/store'
import { generateCoverLetterBody } from '@/lib/cover-letter'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { useResumeExport } from '@/hooks/useResumeExport'
import { Download } from 'lucide-react'

export function CoverLetterEditor() {
  const coverLetter = useResumeStore((s) => s.coverLetter)
  const updateCoverLetter = useResumeStore((s) => s.updateCoverLetter)
  const addToast = useUIStore((s) => s.addToast)
  const { exportPdf } = useResumeExport()

  const state = useResumeStore((s) => s)

  function handleAiDraft() {
    const body = generateCoverLetterBody(state)
    updateCoverLetter({ body })
    addToast('success', 'Cover letter template generated!')
  }

  function handleClear() {
    updateCoverLetter({ body: '' })
  }

  return (
    <div className="p-3.5 flex flex-col gap-3">
      {/* Header */}
      <div>
        <h2 className="font-serif font-semibold text-[0.95rem]">Cover Letter</h2>
        <p className="text-[0.75rem] text-[var(--text3)] mt-0.5">
          Customise below · exports as a separate PDF
        </p>
      </div>

      {/* Meta fields */}
      <div className="grid grid-cols-2 gap-2.5">
        <Input
          label="Hiring Manager"
          value={coverLetter.to}
          onChange={(e) => updateCoverLetter({ to: e.target.value })}
          placeholder="Mr. John Smith"
        />
        <Input
          label="Company"
          value={coverLetter.company}
          onChange={(e) => updateCoverLetter({ company: e.target.value })}
          placeholder="Acme Corp"
        />
        <Input
          label="Position"
          value={coverLetter.position}
          onChange={(e) => updateCoverLetter({ position: e.target.value })}
          placeholder="Frontend Engineer"
        />
        <Input
          label="Date"
          value={coverLetter.date}
          onChange={(e) => updateCoverLetter({ date: e.target.value })}
          placeholder="May 17, 2026"
        />
      </div>

      {/* Toolbar */}
      <div className="flex gap-1.5 flex-wrap">
        <Button variant="secondary" size="sm" onClick={handleAiDraft}>
          <Wand2 size={12} aria-hidden /> AI Draft
        </Button>
        <Button variant="secondary" size="sm" onClick={handleClear}>
          <Eraser size={12} aria-hidden /> Clear
        </Button>
      </div>

      {/* Body */}
      <Textarea
        label="Letter Body"
        value={coverLetter.body}
        onChange={(e) => updateCoverLetter({ body: e.target.value })}
        rows={14}
        className="min-h-[340px] text-[0.875rem] leading-[1.75]"
        placeholder={`Dear Mr. Smith,\n\nI am writing to express my interest in the [Position] role at [Company]...`}
      />

      {/* Export */}
      <Button variant="primary" fullWidth onClick={() => exportPdf('coverletter')}>
        <Download size={14} aria-hidden />
        Export Cover Letter PDF
      </Button>
    </div>
  )
}
