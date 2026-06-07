'use client'

import { memo, useEffect } from 'react'
import { useResumeStore } from '@/store'
import { ClassicTemplate } from '../templates/ClassicTemplate'
import { ModernTemplate } from '../templates/ModernTemplate'
import { MinimalTemplate } from '../templates/MinimalTemplate'
import { ExecutiveTemplate } from '../templates/ExecutiveTemplate'
import { CreativeTemplate } from '../templates/CreativeTemplate'
import { CompactTemplate } from '../templates/CompactTemplate'
import type { TemplateId } from '@/types'

const TEMPLATE_MAP: Record<TemplateId, React.ComponentType> = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  executive: ExecutiveTemplate,
  creative: CreativeTemplate,
  compact: CompactTemplate,
}

export const ResumePreview = memo(function ResumePreview() {
  const template = useResumeStore((s) => s.template)
  const accentColor = useResumeStore((s) => s.accentColor)
  const resumeFont = useResumeStore((s) => s.resumeFont)

  // Sync CSS vars for resume rendering
  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.style.setProperty('--resume-accent', accentColor)
    document.documentElement.style.setProperty('--resume-font', resumeFont)
  }, [accentColor, resumeFont])

  const TemplateComponent = TEMPLATE_MAP[template]

  return (
    <div
      id="resume-content"
      className={`tpl-${template}`}
    >
      <TemplateComponent />
    </div>
  )
})
