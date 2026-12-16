"use client"

import { useRef, useState, type MouseEvent } from "react"
import styles from "./real-estate-demo.module.css"

import { chapters, film } from "@/lib/jusetsu-film"

export function RealEstateFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const returnFocusToPlayer = useRef(false)
  const pendingSeek = useRef<number | null>(null)
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState<number | null>(null)
  const [ended, setEnded] = useState(false)
  const [error, setError] = useState(false)

  function play(event: MouseEvent<HTMLAnchorElement>, start: number, fromChapter = false) {
    const player = video.current
    if (!player || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setError(false)
    returnFocusToPlayer.current = !fromChapter && event.detail === 0
    if (player.error) player.load()
    if (player.readyState >= 1) {
      pendingSeek.current = null
      player.currentTime = start
    } else {
      pendingSeek.current = start
    }
    void player.play().catch((reason: Error) => {
      if (reason.name !== "AbortError") setError(true)
    })
    if (fromChapter) {
      const rect = player.getBoundingClientRect()
      if (rect.bottom < innerHeight * 0.45 || rect.top > innerHeight * 0.8) {
        player.scrollIntoView({ block: "center", behavior: "instant" })
      }
    }
  }

  function updateChapter() {
    const player = video.current
    if (!player) return
    const next = chapters.findIndex((chapter) => chapter.start > player.currentTime)
    setCurrent(next === -1 ? chapters.length - 1 : next - 1)
  }

  return (
    <div className={styles.spread}>
      <div className={styles.media}>
        <div className={styles.screen}>
          <video
            ref={video}
            id="real-estate-film"
            aria-label="重要事項説明書の下書きから宅建士の確認まで（20秒・音声なし）"
            width={1080}
            height={1080}
            src={film}
            poster="/images/initiatives/jusetsu-workflow-poster.webp"
            preload="none"
            playsInline
            muted
            controls={started}
            onLoadedMetadata={() => {
              if (video.current && pendingSeek.current !== null) {
                video.current.currentTime = pendingSeek.current
                pendingSeek.current = null
              }
            }}
            onPlay={() => { setStarted(true); setEnded(false); setError(false); updateChapter() }}
            onPlaying={() => {
              if (returnFocusToPlayer.current) {
                video.current?.focus({ preventScroll: true })
                returnFocusToPlayer.current = false
              }
            }}
            onTimeUpdate={updateChapter}
            onSeeked={updateChapter}
            onEnded={() => setEnded(true)}
            onError={() => setError(true)}
          />
          {!started && (
            <a className={styles.cover} href={film} onClick={(event) => play(event, 0)}>
              <span className={styles.playPill}>
                <span aria-hidden="true" className={styles.playIcon} />
                動画を再生 <span className={styles.duration}>0:20</span>
              </span>
            </a>
          )}
        </div>
        {error && <p role="status" className={styles.error}>動画を読み込めませんでした。<a href={film}>動画ファイルを開く</a></p>}
      </div>
      <div className={styles.guide}>
        <h3 className={styles.guideTitle}>見たい工程から再生</h3>
        <ol className={styles.chapters} aria-label="重説作成の4つの工程">
          {chapters.map((chapter, index) => (
            <li key={chapter.start}>
              <a
                href={`${film}#t=${chapter.start}`}
                onClick={(event) => play(event, chapter.start, true)}
                aria-controls="real-estate-film"
                aria-current={started && !ended && current === index ? "time" : undefined}
                className={styles.chapter}
              >
                <span className={styles.time}>{chapter.time}</span>
                <span className={styles.chapterBody}>
                  <strong>{chapter.title}</strong>
                  <span>{chapter.text}</span>
                </span>
                <span aria-hidden="true" className={styles.chapterPlay} />
              </a>
            </li>
          ))}
        </ol>
        <a href="#contact" className={`gradient-btn ${styles.contact}`}>
          重説作成のAI活用を相談する <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  )
}
