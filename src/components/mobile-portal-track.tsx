"use client"

import { useEffect, useRef, type ReactNode } from "react"
import styles from "./hero-section.module.css"

export function MobilePortalTrack({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const scene = track?.firstElementChild
    if (!track || !(scene instanceof HTMLElement)) return
    const wash = track.querySelector("#mobile-portal-wash path")
    const motion = window.matchMedia("(max-width: 767px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)")
    let frame = 0
    let resize: ResizeObserver | undefined
    let lastTurn = ""

    function update() {
      frame = 0
      if (!track || !(scene instanceof HTMLElement)) return
      const rect = track.getBoundingClientRect()
      const travel = rect.height - scene.offsetHeight
      const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 1
      const turn = progress.toFixed(4)
      if (turn === lastTurn) return
      lastTurn = turn
      track.style.setProperty("--turn", turn)
      // Move one curved liquid front across the stationary document.
      const edge = Math.min(1.25, Math.max(-.25, (progress - .12) * 2 - .25))
      wash?.setAttribute("transform", `translate(${edge.toFixed(4)} 0)`)
      track.dataset.phase = progress < .18 ? "source" : progress < .82 ? "writing" : "review"
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function disconnect() {
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("pageshow", requestUpdate)
      resize?.disconnect()
      cancelAnimationFrame(frame)
      frame = 0
      lastTurn = ""
    }

    function sync() {
      if (!track || !scene) return
      disconnect()
      if (!motion.matches) {
        delete track.dataset.phase
        track.style.removeProperty("--turn")
        wash?.setAttribute("transform", "translate(1.25 0)")
        return
      }
      track.dataset.phase = "source"
      update()
      resize = new ResizeObserver(requestUpdate)
      resize.observe(scene)
      window.addEventListener("scroll", requestUpdate, { passive: true })
      window.addEventListener("pageshow", requestUpdate)
    }

    sync()
    motion.addEventListener("change", sync)
    return () => {
      disconnect()
      motion.removeEventListener("change", sync)
    }
  }, [])

  return <div ref={trackRef} className={styles.track}>{children}</div>
}
