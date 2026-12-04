'use client'

import {useEffect, useLayoutEffect, useRef, type ReactNode} from 'react'

// Holds [data-kit] pieces that start below the fold, then lets each play once as it
// scrolls in. Anything already on screen is left alone. Hover motion lives in motion.css.
export function KitMotion({children, className}: {children: ReactNode; className?: string}) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.querySelectorAll<HTMLElement>('[data-kit]').forEach((piece) => {
      if (piece.getBoundingClientRect().top >= window.innerHeight * 0.92) {
        piece.setAttribute('data-pending', '')
      }
    })
  }, [])

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timers = new Set<number>()
    const release = (piece: HTMLElement, delay: number) => {
      if (piece.dataset.kitRelease) return
      piece.dataset.kitRelease = '1'
      const timer = window.setTimeout(() => piece.removeAttribute('data-pending'), delay)
      timers.add(timer)
    }

    // A section link can jump past a piece. Anything already on screen plays in;
    // anything the jump left above the screen is shown at rest, so it isn't left invisible.
    const scan = () => {
      root.querySelectorAll<HTMLElement>('[data-kit][data-pending]').forEach((piece) => {
        const rect = piece.getBoundingClientRect()
        if (rect.bottom < 48) {
          release(piece, 0)
          return
        }
        if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
          const stagger = Number.parseFloat(getComputedStyle(piece).getPropertyValue('--kit-d')) || 0
          release(piece, stagger * 90)
        }
      })
    }

    scan()
    document.addEventListener('scroll', scan, {capture: true, passive: true})
    return () => {
      document.removeEventListener('scroll', scan, {capture: true})
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
