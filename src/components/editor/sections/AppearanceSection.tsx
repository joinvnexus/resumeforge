'use client'

import { useResumeStore, useUIStore } from '@/store'
import { ColorPicker } from '@/components/editor/ColorPicker'
import { FontPicker } from '@/components/editor/FontPicker'
import { TemplatePicker } from '@/components/editor/TemplatePicker'
import { Divider } from '@/components/ui/Divider'
import type { FontOption, TemplateId } from '@/types'

export function AppearanceSection() {
  const template = useResumeStore((s) => s.template)
  const accentColor = useResumeStore((s) => s.accentColor)
  const resumeFont = useResumeStore((s) => s.resumeFont)
  const setTemplate = useResumeStore((s) => s.setTemplate)
  const setAccentColor = useResumeStore((s) => s.setAccentColor)
  const setResumeFont = useResumeStore((s) => s.setResumeFont)
  const addToast = useUIStore((s) => s.addToast)

  function handleColorChange(color: string) {
    setAccentColor(color)
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--resume-accent', color)
    }
  }

  function handleFontChange(font: FontOption) {
    setResumeFont(font.value)
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--resume-font', font.value)
    }
    addToast('info', `Font: ${font.name}`)
  }

  function handleTemplateChange(id: TemplateId) {
    setTemplate(id)
    addToast('info', `Template: ${id.charAt(0).toUpperCase() + id.slice(1)}`)
  }

  return (
    <div className="space-y-4">
      {/* Template grid */}
      <div>
        <p className="text-[0.7rem] font-medium text-[var(--text2)] uppercase tracking-[0.03em] mb-2">
          Template
        </p>
        <TemplatePicker value={template} onChange={handleTemplateChange} />
      </div>

      <Divider />

      {/* Accent color */}
      <div>
        <p className="text-[0.7rem] font-medium text-[var(--text2)] uppercase tracking-[0.03em] mb-2">
          Accent Color
        </p>
        <ColorPicker value={accentColor} onChange={handleColorChange} />
      </div>

      <Divider />

      {/* Font picker */}
      <div>
        <p className="text-[0.7rem] font-medium text-[var(--text2)] uppercase tracking-[0.03em] mb-2">
          Resume Font
        </p>
        <FontPicker value={resumeFont} onChange={handleFontChange} />
      </div>
    </div>
  )
}
