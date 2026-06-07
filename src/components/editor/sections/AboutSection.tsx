'use client'

import { useResumeStore } from '@/store'
import { FormField, Textarea } from '@/components/shared/FormField'

export function AboutSection() {
  const about = useResumeStore((s) => s.about)
  const updateAbout = useResumeStore((s) => s.updateAbout)

  return (
    <FormField label="Professional Summary">
      <Textarea
        value={about}
        onChange={(e) => updateAbout(e.target.value)}
        rows={4}
        placeholder="Describe your professional background, key skills, and career goals..."
      />
    </FormField>
  )
}
