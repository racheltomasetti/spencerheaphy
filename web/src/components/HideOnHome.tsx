'use client'

import {usePathname} from 'next/navigation'

// The home page ends on the work itself. The media kit has its own closer.
const HIDE_FOOTER_ON = new Set(['/', '/media-kit'])

export function HideOnHome({children}: {children: React.ReactNode}) {
  const pathname = usePathname()
  if (HIDE_FOOTER_ON.has(pathname)) return null
  return <>{children}</>
}
