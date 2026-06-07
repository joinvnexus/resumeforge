'use client'

import { useEffect } from 'react'
import { useUIStore } from '@/store'
import { ToastContainer } from '@/components/shared/Toast'

export function Providers({ children }: { children: React.ReactNode }) {
  const theme = useUIStore((s) => s.theme)

  // Sync theme to DOM
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <>
      {children}
      <ToastContainer />
    </>
  )
}
