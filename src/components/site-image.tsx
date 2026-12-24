"use client"

import Image, { type ImageProps } from "next/image"
import { useCallback, useEffect, useState } from "react"

type SiteImageProps = Omit<ImageProps, "src" | "onError" | "onLoad"> & {
  src: string
  /** 外部画像のうち、失敗時に配信元から直接取得してよいものだけを指定する。 */
  allowDirectRetry?: boolean
}

export function SiteImage(props: SiteImageProps) {
  return <RecoverableImage key={props.src} {...props} />
}

function RecoverableImage({ src, alt, allowDirectRetry, ...props }: SiteImageProps) {
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)
  const onError = useCallback(() => setFailed(true), [])
  const onLoad = useCallback(() => setFailed(false), [])

  useEffect(() => {
    if (!failed) return

    // 一度だけ自動で再試行。その後は回線や画面が戻ったときだけ、失敗した画像を読み直す。
    function retry() {
      if (document.hidden || !navigator.onLine) return
      setFailed(false)
      setAttempt(attempt + 1)
    }

    const timer = attempt === 0 ? window.setTimeout(retry, 450) : undefined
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

  const local = src.startsWith("/") && !src.startsWith("//")
  const direct = attempt > 0 && (local || allowDirectRetry)
  // WebKitでは失敗した先読みを同じURLで再利用することがある。
  // 自サイトの静止画に限り、再取得時は先読みと別のURLを使う。
  const retrySrc = local && attempt > 0 && !src.includes("?") && !src.includes("#")
    ? `${src}?retry=${Math.min(attempt, 2)}`
    : src
  return (
    <Image
      {...props}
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
