"use client"

import { useEffect, useRef } from "react"
import { isAutoplayRefused, loadVideoAsImage } from "@/lib/video-as-image"
import { recoverVideo } from "@/lib/video-recovery"

/** 背景動画を流し続ける。videoRef は <video> に、imageRef はその上に重ねる
    隠した <img> に付ける。自動再生を断られた時（低電力モードの Safari）は、
    同じ mp4 をその <img> に画像として読ませて流す（src/lib/video-as-image.ts） */
export function useVideoAutoplay() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const vid = videoRef.current
    const img = imageRef.current
    if (!vid) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let disposed = false
    let imageTries = 0
    let cancelImage: (() => void) | undefined
    const shouldPlay = () => visible && !document.hidden && !motion.matches && !disposed

    const stopImage = () => {
      if (!img || !cancelImage) return
      cancelImage()
      cancelImage = undefined
      img.hidden = true
      img.removeAttribute("src")
      vid.style.visibility = ""
    }
    const tryImage = () => {
      if (!img || cancelImage || imageTries >= 3 || !shouldPlay()) return
      cancelImage = loadVideoAsImage(img, vid.currentSrc || vid.src, () => {
        if (!shouldPlay() || !vid.paused) return
        img.hidden = false
        vid.style.visibility = "hidden"
      }, () => {
        // 通信のつまずきかもしれないので、見張り（recoverVideo）の次の掛け直しでもう一度試す
        imageTries += 1
        cancelImage = undefined
      })
    }
    const sync = () => {
      if (!shouldPlay()) {
        vid.pause()
        stopImage()
        return
      }
      if (img?.hidden === false || !vid.paused) return
      vid.play().catch((error) => {
        if (isAutoplayRefused(error)) tryImage()
      })
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(vid)
    const stopRecovery = recoverVideo(vid, () => shouldPlay() && img?.hidden !== false, sync)
    vid.addEventListener("pause", sync)
    vid.addEventListener("canplay", sync)
    document.addEventListener("visibilitychange", sync)
    document.addEventListener("pointerdown", sync)
    motion.addEventListener("change", sync)

    return () => {
      disposed = true
      io.disconnect()
      stopRecovery()
      vid.removeEventListener("pause", sync)
      vid.removeEventListener("canplay", sync)
      document.removeEventListener("visibilitychange", sync)
      document.removeEventListener("pointerdown", sync)
      motion.removeEventListener("change", sync)
      vid.pause()
      stopImage()
    }
  }, [])

  return { videoRef, imageRef }
}
