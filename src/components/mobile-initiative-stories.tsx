"use client"

import { SiteImage } from "@/components/site-image"
import { useEffect, useRef, type MouseEvent } from "react"
import { initiativeArticles } from "@/lib/initiative-articles"
import { mobileHeroMedia } from "@/lib/mobile-hero-media"
import styles from "./mobile-hero.module.css"

/** A single liquid edge, closed against the top or bottom of the photograph. */
function waveClip(width: number, height: number, level: number, depth: number, bottom: boolean) {
  const y = (bend: number) => (height * (level + bend * depth)).toFixed(1)
  const edge = `M -1 ${y(.08)} C ${width * .25} ${y(1.02)} ${width * .48} ${y(.74)} ${width * .65} ${y(-.02)} S ${width * .91} ${y(-.64)} ${width + 1} ${y(-.25)}`
  return `path("${edge} V ${bottom ? height + 1 : -1} H -1 Z")`
}

export function MobileInitiativeStories() {
  const trackRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  function rememberStory(event: MouseEvent<HTMLAnchorElement>, estate: boolean) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    // Give Back a real scroll destination even when the reader got here by swiping.
    const anchor = estate ? "mobile-initiatives" : "mobile-training-stop"
    if (trackRef.current?.dataset.wave && location.hash !== `#${anchor}`) {
      history.replaceState(history.state, "", `#${anchor}`)
    }
  }

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    if (!track || !stage) return

    const phone = matchMedia(mobileHeroMedia)
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let disconnect: (() => void) | undefined

    function syncLayout() {
      disconnect?.()
      if (!track || !stage || !phone.matches) return
      const section = track
      const scene = stage
      let frame = 0
      let lastWidth = 0, lastHeight = 0, lastProgress = -1

      function paint() {
        frame = 0
        const width = scene.clientWidth, height = scene.clientHeight
        if (!height || !width) return
        const distance = -section.getBoundingClientRect().top / height
        const t = Math.max(0, Math.min(1, (distance - .08) / .69))
        const progress = reduced.matches ? Number(t >= .5) : t * t * (3 - 2 * t)
        if (progress === lastProgress && width === lastWidth && height === lastHeight) return
        lastWidth = width
        lastHeight = height
        lastProgress = progress
        scene.style.setProperty("--liquid-edge", waveClip(width, height, .358 - .022 * progress, .124, false))
        scene.style.setProperty("--photo-edge", waveClip(width, height, 1.13 - .93 * progress, .11, true))
        scene.style.setProperty("--rim-offset", `${-12 * Math.sin(Math.PI * progress)}px`)
        section.dataset.wave = progress >= .5 ? "training" : "estate"
      }

      function schedule() {
        if (!frame) frame = requestAnimationFrame(paint)
      }

      section.dataset.wave = "estate"
      paint()
      const resize = new ResizeObserver(schedule)
      resize.observe(scene)
      window.addEventListener("scroll", schedule, { passive: true })
      window.addEventListener("pageshow", schedule)
      reduced.addEventListener("change", schedule)
      disconnect = () => {
        cancelAnimationFrame(frame)
        resize.disconnect()
        window.removeEventListener("scroll", schedule)
        window.removeEventListener("pageshow", schedule)
        reduced.removeEventListener("change", schedule)
        delete section.dataset.wave
      }
    }

    syncLayout()
    phone.addEventListener("change", syncLayout)
    return () => {
      disconnect?.()
      phone.removeEventListener("change", syncLayout)
    }
  }, [])

  return (
    <section id="mobile-initiatives" className={styles.track} ref={trackRef} aria-labelledby="mobile-initiatives-title">
      <span id="mobile-training-stop" className={styles.trainingStop} aria-hidden="true" />
      <div className={styles.frame}>
        <div className={styles.scene} ref={stageRef}>
          <div className={styles.edge} aria-hidden="true" />
          <div className={styles.liquid} aria-hidden="true" />
          <header className={styles.heading}>
            <p className="font-display">INITIATIVES</p>
            <h2 id="mobile-initiatives-title" aria-label="Allovvの取り組み">
              <SiteImage src="/logo.png" alt="Allovv" width={306} height={79} className={styles.wordmark} unoptimized />の<br />取り組み
            </h2>
          </header>
          {initiativeArticles.map(article => {
            const estate = article.id === "real-estate-ai"
            const title = estate ? "AI × 不動産事業" : "AI研修・FDE"
            return (
              <article className={estate ? styles.estate : styles.training} key={article.id}>
                <div className={styles.photo} aria-hidden="true">
                  <span className={styles.photoFrame}>
                    <SiteImage
                      src={estate ? "/images/initiatives/mobile-real-estate.webp" : "/images/initiatives/overview.webp"}
                      alt=""
                      fill
                      unoptimized
                    />
                  </span>
                </div>
                <div className={styles.copy}>
                  <p className={styles.index} aria-hidden="true">{estate ? "01" : "02"} / 02</p>
                  <h3>{title}</h3>
                  {!estate && <p className={styles.subtitle}>（AI仕組み化）</p>}
                  <p className={styles.summary}>{article.summaryLines.map(line => <span key={line}>{line}</span>)}</p>
                  <a href={article.path} onClick={event => rememberStory(event, estate)} className={styles.read} aria-label={`${title}の依頼・取り組みを見る`}>
                    依頼・取り組みを見る <span aria-hidden="true">→</span>
                  </a>
                </div>
                <a className={styles.next} href={estate ? "#mobile-training-stop" : "#business"}>
                  {estate ? "AI研修・FDEへ" : "事業内容へ"} <span aria-hidden="true">↓</span>
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
