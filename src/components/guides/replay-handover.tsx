"use client"

import styles from "./training-hero.module.css"

export function ReplayHandover({ label = "説明会の案内資料ができるまでをもう一度見る" }: { label?: string }) {
  return (
    <button type="button" className={styles.replay} aria-label={label}
      onClick={event => {
        const figure = event.currentTarget.closest("figure")
        for (const animation of figure?.getAnimations({ subtree: true }) ?? []) {
          animation.currentTime = 0
          animation.play()
        }
      }}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M2 2v4h4M2 6a6 6 0 1 1 .5 5" />
      </svg>
      もう一度見る
    </button>
  )
}
