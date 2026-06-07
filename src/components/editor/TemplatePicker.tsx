'use client'

import { TEMPLATES } from '@/lib/constants'
import { cn } from '@/utils'
import type { TemplateId } from '@/types'

interface TemplatePickerProps {
  value: TemplateId
  onChange: (id: TemplateId) => void
}

// Mini SVG thumbnails — each represents the layout of the corresponding template
const THUMBNAILS: Record<TemplateId, React.ReactNode> = {
  classic: (
    // Header bar + sidebar + content
    <svg viewBox="0 0 40 52" className="w-full h-full">
      <rect x="0" y="0" width="40" height="10" rx="1" fill="currentColor" opacity="0.8" />
      <rect x="0" y="12" width="13" height="38" rx="1" fill="currentColor" opacity="0.15" />
      <rect x="15" y="12" width="25" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="15" y="17" width="20" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="15" y="21" width="22" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="15" y="27" width="25" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="15" y="32" width="18" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="15" y="36" width="21" height="2" rx="1" fill="currentColor" opacity="0.25" />
    </svg>
  ),
  modern: (
    // Wide header + main + right sidebar
    <svg viewBox="0 0 40 52" className="w-full h-full">
      <rect x="0" y="0" width="40" height="8" rx="1" fill="currentColor" opacity="0.6" />
      <rect x="0" y="2" width="3" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      <rect x="0" y="10" width="27" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="0" y="15" width="27" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="0" y="19" width="27" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="0" y="25" width="27" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="0" y="30" width="20" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="29" y="10" width="11" height="2" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="29" y="14" width="9" height="1.5" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="29" y="17" width="10" height="1.5" rx="1" fill="currentColor" opacity="0.25" />
    </svg>
  ),
  minimal: (
    // Clean typography, no sidebar
    <svg viewBox="0 0 40 52" className="w-full h-full">
      <rect x="3" y="3" width="20" height="5" rx="1" fill="currentColor" opacity="0.6" />
      <rect x="3" y="10" width="34" height="1" rx="1" fill="currentColor" opacity="0.2" />
      <rect x="3" y="14" width="34" height="2" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="3" y="18" width="28" height="1.5" rx="1" fill="currentColor" opacity="0.2" />
      <rect x="3" y="23" width="34" height="1" rx="1" fill="currentColor" opacity="0.2" />
      <rect x="3" y="27" width="34" height="2" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="3" y="31" width="25" height="1.5" rx="1" fill="currentColor" opacity="0.2" />
      <rect x="3" y="35" width="34" height="1" rx="1" fill="currentColor" opacity="0.2" />
      <rect x="3" y="39" width="34" height="2" rx="1" fill="currentColor" opacity="0.3" />
    </svg>
  ),
  executive: (
    // Double-border header + body + thin sidebar
    <svg viewBox="0 0 40 52" className="w-full h-full">
      <rect x="0" y="0" width="40" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <rect x="2" y="2" width="22" height="5" rx="1" fill="currentColor" opacity="0.5" />
      <rect x="0" y="11" width="28" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="0" y="16" width="28" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="0" y="20" width="28" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="30" y="11" width="10" height="2" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="30" y="15" width="8" height="1.5" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="30" y="19" width="9" height="1.5" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="0" y="26" width="28" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="0" y="31" width="28" height="2" rx="1" fill="currentColor" opacity="0.25" />
    </svg>
  ),
  creative: (
    // Coloured left sidebar + main
    <svg viewBox="0 0 40 52" className="w-full h-full">
      <rect x="0" y="0" width="14" height="52" rx="1" fill="currentColor" opacity="0.6" />
      <circle cx="7" cy="8" r="4" fill="white" opacity="0.5" />
      <rect x="2" y="15" width="10" height="1.5" rx="1" fill="white" opacity="0.5" />
      <rect x="2" y="19" width="8" height="1" rx="1" fill="white" opacity="0.35" />
      <rect x="2" y="22" width="9" height="1" rx="1" fill="white" opacity="0.35" />
      <rect x="16" y="5" width="22" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="16" y="10" width="22" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="16" y="15" width="22" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="16" y="20" width="18" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="16" y="25" width="20" height="2" rx="1" fill="currentColor" opacity="0.25" />
    </svg>
  ),
  compact: (
    // Centred header + two equal columns
    <svg viewBox="0 0 40 52" className="w-full h-full">
      <rect x="5" y="2" width="30" height="5" rx="1" fill="currentColor" opacity="0.5" />
      <rect x="3" y="9" width="34" height="1.5" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="0" y="13" width="19" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="0" y="18" width="19" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="0" y="22" width="19" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="0" y="28" width="19" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="0" y="33" width="19" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="21" y="13" width="19" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="21" y="18" width="19" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="21" y="22" width="19" height="2" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="21" y="28" width="19" height="3" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="21" y="33" width="19" height="2" rx="1" fill="currentColor" opacity="0.25" />
    </svg>
  ),
}

export function TemplatePicker({ value, onChange }: TemplatePickerProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {TEMPLATES.map((tpl) => {
        const isSelected = value === tpl.id
        return (
          <button
            key={tpl.id}
            type="button"
            onClick={() => onChange(tpl.id)}
            aria-pressed={isSelected}
            title={tpl.description}
            className={cn(
              'group flex flex-col items-center gap-1.5 p-2',
              'border rounded-[var(--radius-sm)] cursor-pointer text-center',
              'transition-all duration-200 bg-[var(--surface)]',
              'hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)]',
              isSelected
                ? 'border-[var(--accent)] shadow-[0_0_0_2px_rgba(45,90,61,0.15)]'
                : 'border-[var(--border)]',
            )}
          >
            {/* Thumbnail */}
            <div
              className={cn(
                'w-full aspect-[3/4] rounded-[4px] overflow-hidden p-1.5',
                'transition-colors duration-200',
                isSelected
                  ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                  : 'bg-[var(--surface2)] text-[var(--text3)] group-hover:text-[var(--accent)]',
              )}
            >
              {THUMBNAILS[tpl.id]}
            </div>

            {/* Label */}
            <span
              className={cn(
                'text-[0.72rem] font-medium leading-tight',
                isSelected ? 'text-[var(--accent)]' : 'text-[var(--text2)]',
              )}
            >
              {tpl.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
