"use client"

import { useEffect, type ReactNode } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ScrollReveal({ className, children, threshold = 0.04 }: {
  className: string
  children: ReactNode
  threshold?: number
}) {
  const { ref, isVisible } = useScrollAnimation(threshold, true)

  useEffect(() => {
    const element = ref.current
    if (element && "IntersectionObserver" in window) element.dataset.motionReady = ""
  }, [ref])

  return (
    <div ref={ref} className={className} data-in-view={isVisible || undefined}>
      {children}
    </div>
  )
}
