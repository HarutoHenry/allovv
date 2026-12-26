"use client"

import Image, { type ImageProps } from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

type SiteImageProps = Omit<ImageProps, "src" | "onError" | "onLoad"> & {
  src: string
  /** 外部画像のうち、失敗時に配信元から直接取得してよいものだけを指定する。 */
  allowDirectRetry?: boolean
}

/** 失敗してから読み直すまでの間隔。使い切ったら、回線や画面が戻った時だけ試す */
const RETRY_MS = [450, 2000, 5000, 12000]
/** 画面に入ってからこの時間たっても届かない画像は、止まったとみなして読み直す */
const HANG_MS = 10000

export function SiteImage(props: SiteImageProps) {
  return <RecoverableImage key={props.src} {...props} />
}

function RecoverableImage({ src, alt, allowDirectRetry, ...props }: SiteImageProps) {
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)
  const onError = useCallback(() => setFailed(true), [])
  const onLoad = useCallback(() => setFailed(false), [])

  useEffect(() => {
    if (!failed) return

    // 間隔を延ばしながら数回だけ自動で再試行。その後は回線や画面が戻ったときだけ、失敗した画像を読み直す。
    function retry() {
      if (document.hidden || !navigator.onLine) return
      setFailed(false)
      setAttempt(attempt + 1)
    }

    const timer = attempt < RETRY_MS.length ? window.setTimeout(retry, RETRY_MS[attempt]) : undefined
    window.addEventListener("online", retry)
    window.addEventListener("pageshow", retry)
    document.addEventListener("visibilitychange", retry)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("online", retry)
      window.removeEventListener("pageshow", retry)
      document.removeEventListener("visibilitychange", retry)
    }
  }, [failed, attempt])

  // 失敗の知らせも無いまま届かない画像がある。最初の1回だけ、待ち切れなければ取り直す
  useEffect(() => {
    const img = imageRef.current
    if (!img || attempt > 0) return
    let timer: number | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      // 一度見えたら読み込みは始まっている。スクロールで離れても数え続ける
      observer.disconnect()
      if (img.complete) return
      timer = window.setTimeout(() => {
        if (!img.complete && navigator.onLine) setAttempt(1)
      }, HANG_MS)
    })
    observer.observe(img)
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [attempt])

  const local = src.startsWith("/") && !src.startsWith("//")
  // 外部画像は、配信元からの直接取得と通常の経路を交互に試す（片方だけ不調なことがある）
  const direct = attempt > 0 && (local || (allowDirectRetry && attempt % 2 === 1))
  // WebKitでは失敗した先読みを同じURLで再利用することがある。
  // 自サイトの静止画に限り、再取得時は先読みと別のURLを使う。
  const retrySrc = local && attempt > 0 && !src.includes("?") && !src.includes("#")
    ? `${src}?retry=${Math.min(attempt, RETRY_MS.length)}`
    : src
  return (
    <Image
      {...props}
      ref={imageRef}
      key={attempt}
      alt={alt}
      src={retrySrc}
      unoptimized={props.unoptimized || direct}
      referrerPolicy={allowDirectRetry ? "no-referrer" : props.referrerPolicy}
      data-failed={failed || undefined}
      onLoad={onLoad}
      onError={onError}
    />
  )
}
