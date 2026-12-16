"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { chapters, film } from "@/lib/jusetsu-film"
import styles from "./initiative-story.module.css"

export function JusetsuFlow() {
  const ref = useRef<HTMLVideoElement>(null)
  const [step, setStep] = useState<number | null>(null)

  // Start once, in view. A manual pause or a rejected autoplay stays paused.
  useEffect(() => {
    const player = ref.current
    if (!player || !("IntersectionObserver" in window)) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let attempted = false
    let visible = false
    const sync = () => {
      if (!visible || document.hidden) { player.pause(); return }
      if (player.preload === "none") player.preload = "metadata"
      if (motion.matches || attempted) return
      attempted = true
      void player.play().catch(() => { /* Native controls remain available. */ })
    }
    const onMotion = () => { if (motion.matches) player.pause(); else sync() }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .45
      sync()
    }, { threshold: [0, .45] })
    const markStarted = () => { attempted = true }
    player.addEventListener("play", markStarted)
    observer.observe(player)
    document.addEventListener("visibilitychange", sync)
    motion.addEventListener("change", onMotion)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
      motion.removeEventListener("change", onMotion)
      player.removeEventListener("play", markStarted)
    }
  }, [])

  function updateStep() {
    const time = ref.current?.currentTime ?? 0
    const next = chapters.findIndex(chapter => chapter.start > time)
    setStep(next < 0 ? chapters.length - 1 : Math.max(0, next - 1))
  }

  return <figure className={styles.flow} aria-labelledby="jusetsu-flow-title">
    <figcaption className={styles.flowHeading}>
      <span id="jusetsu-flow-title">重説作成の流れ（イメージ）</span>
      <small>20秒・音声なし</small>
    </figcaption>
    <video ref={ref} src={film} poster="/images/initiatives/jusetsu-workflow-poster.webp"
      width={1080} height={1080} controls muted playsInline preload="none"
      aria-labelledby="jusetsu-flow-title" aria-describedby="jusetsu-flow-note"
      onPlay={updateStep} onTimeUpdate={updateStep} onSeeked={updateStep}>
      <a href={film}>作成の流れを映像で見る</a>
    </video>
    <ol className={styles.flowSteps} aria-label="重説作成の4工程">
      {chapters.map((chapter, index) => <li key={chapter.start} aria-current={step === index ? "step" : undefined}>
        <small aria-hidden="true">0{index + 1}</small>{chapter.label}
      </li>)}
    </ol>
    <p id="jusetsu-flow-note">架空の土地と仮の画面で流れを示しています。<br />約15分は、AIが下書きを作る時間の目安です。</p>
    <Link href="/#real-estate-demo">工程ごとの説明を見る <span aria-hidden="true">→</span></Link>
  </figure>
}
