"use client"

import { useEffect, useRef, useState } from "react"
import { isAutoplayRefused, loadVideoAsImage } from "@/lib/video-as-image"
import { mobileHeroMedia } from "@/lib/mobile-hero-media"
import styles from "./hero-section.module.css"

const VERT = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2(a_pos.x * 0.5 + 0.5, a_pos.y * 0.5 + 0.5);
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAG = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform vec2 u_mouse;
  uniform float u_strength;
  uniform float u_radius;
  uniform vec2 u_scale;
  uniform vec2 u_offset;
  varying vec2 v_uv;

  void main() {
    vec2 uv = v_uv;

    vec2 diff = uv - u_mouse;
    float dist = length(diff);
    float falloff = smoothstep(u_radius, 0.0, dist);
    vec2 dir = dist > 0.001 ? normalize(diff) : vec2(0.0);
    uv -= dir * falloff * u_strength;

    vec2 texUV = clamp(uv * u_scale + u_offset, 0.0, 1.0);
    gl_FragColor = texture2D(u_tex, texUV);
  }
`

/** 指で触る端末（スマホ・タブレット）。カーソルの揺らぎはここでは起きようがないので、
    WebGL を通さずに素材をそのまま流す。縦持ちは軽いスマホ用動画を使う */
const TOUCH = "(hover: none)"
/** ヒーローのリンク配置に合わせ、縦長の画面では専用の構図を選ぶ。 */
const TALL = "(orientation: portrait)"
const TOUCH_TALL = `${TOUCH} and ${TALL}`
/** 1px の透明な GIF。<picture> の mp4 を選ばないブラウザでは、ここに何も映らない */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

type Props = {
  src: string
  poster: string
  /** スマホ用。縦長に切り出して軽くした同じ動画と、その1コマ目 */
  mobileSrc: string
  mobilePoster: string
  /** Alternate transparent VP9 sources for browsers that do not render Apple's HEVC alpha. */
  alphaWebm?: { landscape: string; portrait: string }
  interactive?: boolean
}

export function HeroVideoGL({ src, poster, mobileSrc, mobilePoster, alphaWebm, interactive = true }: Props) {
  const stillRef = useRef<HTMLPictureElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const motionRef = useRef<HTMLImageElement>(null)
  // 再生を始めてから、余裕のあるタイミングでPCのカーソル演出を加える。
  const [enhance, setEnhance] = useState(false)
  const mouse = useRef({ x: 0.5, y: 0.5 })
  const smooth = useRef({ x: 0.5, y: 0.5 })
  const rafRef = useRef<number>(0)
  const visibleRef = useRef(true)

  useEffect(() => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!enhance || !canvas || !video) return
    // スマホではWebGLを使わず、動画またはMP4画像をそのまま見せる
    if (window.matchMedia(TOUCH).matches) return

    const gl = canvas.getContext("webgl")
    if (!gl) return // ネイティブ動画はそのまま再生できる

    const vid = video
    const cvs = canvas

    function compile(type: number, src: string) {
      const s = gl!.createShader(type)!
      gl!.shaderSource(s, src)
      gl!.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog)
      return
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, "a_pos")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    const uMouse    = gl.getUniformLocation(prog, "u_mouse")
    const uStrength = gl.getUniformLocation(prog, "u_strength")
    const uRadius   = gl.getUniformLocation(prog, "u_radius")
    const uScale    = gl.getUniformLocation(prog, "u_scale")
    const uOffset   = gl.getUniformLocation(prog, "u_offset")

    gl.uniform1f(uStrength, 0.07)
    gl.uniform1f(uRadius, 0.28)
    gl.uniform2f(uScale, 1, 1)
    gl.uniform2f(uOffset, 0, 0)

    function updateCover() {
      if (!vid.videoWidth) return
      const va = vid.videoWidth / vid.videoHeight
      const ca = cvs.width / cvs.height
      let su = 1, sv = 1, ou = 0, ov = 0
      if (ca > va) { sv = va / ca; ov = (1 - sv) / 2 }
      else         { su = ca / va; ou = (1 - su) / 2 }
      gl!.uniform2f(uScale, su, sv)
      gl!.uniform2f(uOffset, ou, ov)
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cvs.width  = cvs.offsetWidth  * dpr
      cvs.height = cvs.offsetHeight * dpr
      gl!.viewport(0, 0, cvs.width, cvs.height)
      updateCover()
    }

    let active = true
    let lastVideoTime = -1

    function render() {
      if (!active || !visibleRef.current) {
        rafRef.current = 0
        return
      }
      // テクスチャはビデオフレームが進んだ時だけ更新（GPU負荷削減）
      if (vid.readyState >= 2 && vid.currentTime !== lastVideoTime) {
        lastVideoTime = vid.currentTime
        gl!.pixelStorei(gl!.UNPACK_FLIP_Y_WEBGL, true)
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, vid)
      }
      /* 1コマ目が届くまでは何も描かない。空のテクスチャは不透明な黒として読まれ、
         キャンバスは動画より上にあるので、ここで描くと開いた直後に画面が
         灰色に沈んでから動画に切り替わる（白40%の幕越しの黒）。描かなければ
         キャンバスは透明のままで、下のネイティブ動画がそのまま見えている */
      if (lastVideoTime < 0) {
        rafRef.current = requestAnimationFrame(render)
        return
      }
      const s = smooth.current, t = mouse.current
      s.x += (t.x - s.x) * 0.055
      s.y += (t.y - s.y) * 0.055
      gl!.uniform2f(uMouse, s.x, s.y)
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
      rafRef.current = requestAnimationFrame(render)
    }

    const onContextLost = () => {
      active = false
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
      cvs.style.visibility = "hidden" // ネイティブ動画へ戻す
    }
    cvs.addEventListener("webglcontextlost", onContextLost)
    // 動画の層はクリックを下の写真に通すため、カーソルはヒーロー全体で受ける。
    const pointerArea = cvs.closest("section") ?? cvs.parentElement!
    const onMove = (e: MouseEvent) => {
      const r = cvs.getBoundingClientRect()
      mouse.current = {
        x: (e.clientX - r.left) / r.width,
        y: 1 - (e.clientY - r.top) / r.height,
      }
    }
    const onLeave = () => { mouse.current = { x: 0.5, y: 0.5 } }

    pointerArea.addEventListener("mousemove", onMove)
    pointerArea.addEventListener("mouseleave", onLeave)
    window.addEventListener("resize", resize)
    vid.addEventListener("loadedmetadata", updateCover)

    // ヒーローが画面外に出たらRAFを停止し、戻ったら再開
    const ioCanvas = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting
      if (entry.isIntersecting && !rafRef.current) {
        rafRef.current = requestAnimationFrame(render)
      }
    }, { threshold: 0 })
    ioCanvas.observe(cvs)

    resize()
    render()

    return () => {
      active = false
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
      ioCanvas.disconnect()
      cvs.removeEventListener("webglcontextlost", onContextLost)
      pointerArea.removeEventListener("mousemove", onMove)
      pointerArea.removeEventListener("mouseleave", onLeave)
      window.removeEventListener("resize", resize)
      vid.removeEventListener("loadedmetadata", updateCover)
      gl.deleteTexture(tex)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.clear(gl.COLOR_BUFFER_BIT)
    }
  }, [src, enhance])

  useEffect(() => {
    const video = videoRef.current
    const img = motionRef.current
    if (!video || !img) return
    const portrait = window.matchMedia(TALL)
    const touch = window.matchMedia(TOUCH).matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const phone = window.matchMedia(mobileHeroMedia)
    const allowMotionImage = touch || Boolean(alphaWebm)
    const still = stillRef.current
    const posterImage = still?.querySelector("img")
    const stage = still?.closest<HTMLElement>(`.${styles.stage}`)
    const syncWindows = () => {
      if (!alphaWebm || !stage || !still || !posterImage) return
      const tall = portrait.matches
      const expectedPoster = new URL(tall ? mobilePoster : poster, document.baseURI).href
      const ready = posterImage.complete && posterImage.naturalWidth > 0 && posterImage.currentSrc === expectedPoster
      const moving = still.dataset.layer === "video" && video.videoWidth > 0 && (video.videoHeight > video.videoWidth) === tall
      const image = still.dataset.layer === "image" && img.complete && img.naturalWidth > 0 && (img.naturalHeight > img.naturalWidth) === tall
      if (ready || moving || image) {
        stage.dataset.windowFrame = tall ? "portrait" : "landscape"
      } else {
        delete stage.dataset.windowFrame
      }
    }
    const setLayer = (layer: "still" | "video" | "image") => {
      if (alphaWebm && still) {
        still.dataset.layer = layer
        syncWindows()
      }
    }
    const frame = video.getBoundingClientRect()
    let inView = frame.bottom > 0 && frame.top < window.innerHeight
    const shouldPlay = () => inView && !document.hidden && !(alphaWebm && (reduced.matches || phone.matches))
    let imagePlayback = false
    let disposed = false
    let frameCallback: number | undefined
    let idle: number | undefined
    let timer: ReturnType<typeof setTimeout> | undefined
    let scheduled = false
    /** PC で自動再生を断られ、mp4 を画像として読ませ始めたか（低電力モードの Safari） */
    let cancelImage: (() => void) | undefined

    const showStill = () => {
      if (frameCallback !== undefined) video.cancelVideoFrameCallback(frameCallback)
      frameCallback = undefined
      setLayer("still")
    }
    const showVideoFrame = () => {
      if (!alphaWebm || frameCallback !== undefined || still?.dataset.layer === "video") return
      const reveal = () => {
        frameCallback = undefined
        if (disposed || imagePlayback || !shouldPlay() || video.readyState < 2 || video.error) return
        const urls = portrait.matches ? [mobileSrc, alphaWebm.portrait] : [src, alphaWebm.landscape]
        if (urls.some(url => new URL(url, document.baseURI).href === video.currentSrc)) setLayer("video")
      }
      if (typeof video.requestVideoFrameCallback === "function") frameCallback = video.requestVideoFrameCallback(reveal)
      else reveal()
    }

    // SafariはMP4画像を初期HTMLから再生する。対応しないAndroidも、同じく
    // 初期HTMLにあるvideoを再生するので、Reactの起動まで取得を待たない。
    const selectImagePlayback = () => {
      if (alphaWebm && reduced.matches) return
      if (imagePlayback || !allowMotionImage || !img.complete || img.naturalWidth === 0) return
      if (img.currentSrc !== new URL(portrait.matches ? mobileSrc : src, document.baseURI).href) return
      showImage()
    }
    const showImage = () => {
      imagePlayback = true
      showStill()
      const visible = shouldPlay()
      img.style.visibility = visible ? "visible" : "hidden"
      setLayer(visible ? "image" : "still")
      video.pause()
      video.preload = "none"
      // 同じ動画を二重にデコードし続けない。
      video.querySelectorAll("source").forEach(source => source.removeAttribute("src"))
      video.load()
      video.style.visibility = "hidden"
    }
    const restoreVideoPlayback = () => {
      imagePlayback = false
      img.style.visibility = "hidden"
      showStill()
      video.style.visibility = "visible"
      video.preload = "auto"
      video.querySelectorAll("source").forEach(source => {
        if (source.dataset.src) source.src = source.dataset.src
      })
      video.load()
      tryPlay()
    }
    // PC は初期HTMLでは mp4 を画像にしない（Chrome は読めない）。低電力モードの Safari は
    // 無音でも自動再生を断るので、断られた時だけ同じ mp4 を画像として読ませて流す。
    // カーソルの揺らぎは動画が流れないと起きないので、その場合は付かない。
    const fallBackToImage = () => {
      if (touch || cancelImage) return
      cancelImage = loadVideoAsImage(
        img,
        portrait.matches ? mobileSrc : src,
        () => {
          // 読み込みを待つあいだにクリックで動き出したなら、動画と揺らぎのままにする
          if (disposed || !video.paused) return
          showImage()
        },
        () => { img.src = BLANK },
      )
    }
    const tryPlay = () => {
      if (!disposed && !imagePlayback && shouldPlay() && video.paused) {
        video.muted = true
        video.play().catch((error) => {
          if (isAutoplayRefused(error)) fallBackToImage()
        })
      }
    }
    const afterPlaying = () => {
      if (!shouldPlay()) {
        video.pause()
        return
      }
      showVideoFrame()
      if (!interactive || touch || scheduled) return
      scheduled = true
      const enable = () => { if (!disposed) setEnhance(true) }
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(enable, { timeout: 1000 })
      else timer = setTimeout(enable, 0)
    }
    const onVisibility = () => {
      const visible = shouldPlay()
      if (imagePlayback) {
        img.style.visibility = visible ? "visible" : "hidden"
        setLayer(visible ? "image" : "still")
      } else if (!visible) {
        showStill()
        video.pause()
      } else if (video.paused) {
        tryPlay()
      } else {
        showVideoFrame()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      onVisibility()
    })
    observer.observe(video)
    const onVideoError = () => {
      if (!imagePlayback) showStill()
    }
    const onImageError = () => {
      img.style.visibility = "hidden"
      if (imagePlayback) restoreVideoPlayback()
    }
    const onOrientation = () => {
      cancelImage?.()
      cancelImage = undefined
      restoreVideoPlayback()
      if (allowMotionImage) selectImagePlayback()
    }
    portrait.addEventListener("change", onOrientation)
    if (alphaWebm) phone.addEventListener("change", onOrientation)
    posterImage?.addEventListener("load", syncWindows)
    posterImage?.addEventListener("error", syncWindows)
    syncWindows()
    if (alphaWebm) reduced.addEventListener("change", onOrientation)
    video.addEventListener("playing", afterPlaying)
    video.addEventListener("error", onVideoError)
    video.addEventListener("emptied", onVideoError)
    video.addEventListener("loadeddata", tryPlay)
    video.addEventListener("canplay", tryPlay)
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("pageshow", onVisibility)
    document.addEventListener("pointerdown", tryPlay)
    if (allowMotionImage) {
      selectImagePlayback()
      // Reactが起動する前に画像としての読込が失敗済みなら、videoを残す。
      if (img.complete && img.naturalWidth === 0) img.style.visibility = "hidden"
      img.addEventListener("load", selectImagePlayback)
      img.addEventListener("error", onImageError)
    }
    tryPlay()
    if (!video.paused && video.readyState >= 2) afterPlaying()
    return () => {
      disposed = true
      showStill()
      observer.disconnect()
      cancelImage?.()
      if (idle !== undefined) window.cancelIdleCallback(idle)
      if (timer !== undefined) clearTimeout(timer)
      portrait.removeEventListener("change", onOrientation)
      phone.removeEventListener("change", onOrientation)
      posterImage?.removeEventListener("load", syncWindows)
      posterImage?.removeEventListener("error", syncWindows)
      reduced.removeEventListener("change", onOrientation)
      video.removeEventListener("playing", afterPlaying)
      video.removeEventListener("error", onVideoError)
      video.removeEventListener("emptied", onVideoError)
      video.removeEventListener("loadeddata", tryPlay)
      video.removeEventListener("canplay", tryPlay)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("pageshow", onVisibility)
      document.removeEventListener("pointerdown", tryPlay)
      img.removeEventListener("load", selectImagePlayback)
      img.removeEventListener("error", onImageError)
    }
  }, [src, mobileSrc, poster, mobilePoster, interactive, alphaWebm])

  const motionMedia = alphaWebm ? `(prefers-reduced-motion: no-preference) and (not ${mobileHeroMedia})` : undefined
  const portraitMedia = motionMedia ? `${motionMedia} and ${TALL}` : TALL
  const mp4Type = alphaWebm ? 'video/quicktime; codecs="hvc1"' : "video/mp4"

  return (
    <>
      {/* 静止画は動画より下に置く。再生中の映像をReact起動まで覆わない。 */}
      <picture ref={stillRef} className={alphaWebm ? styles.alphaStill : undefined}>
        {alphaWebm && <source media={mobileHeroMedia} srcSet={BLANK} />}
        <source media={TALL} srcSet={mobilePoster} />
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </picture>

      {/* PC・AndroidともにサーバーHTMLから動画を取得・自動再生する。
          WebGLや機種判定の完了を待たせない。縦持ちスマホは軽い素材を選ぶ。 */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="bg-video absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src={mobileSrc} data-src={mobileSrc} type={mp4Type} media={portraitMedia} />
        {alphaWebm && <source src={alphaWebm.portrait} data-src={alphaWebm.portrait} type='video/webm; codecs="vp9"' media={portraitMedia} />}
        <source src={src} data-src={src} type={mp4Type} media={motionMedia} />
        {alphaWebm && <source src={alphaWebm.landscape} data-src={alphaWebm.landscape} type='video/webm; codecs="vp9"' media={motionMedia} />}
      </video>

      {interactive && <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />}

      {/* スマホ：Safari はここで mp4 を選んで流す。それ以外は透明な1pxのまま。
          PC でも、低電力モードの Safari に自動再生を断られた時だけ、ここに mp4 を入れて流す */}
      <picture>
        <source media={alphaWebm ? portraitMedia : TOUCH_TALL} type="video/mp4" srcSet={mobileSrc} />
        <source media={alphaWebm ? motionMedia : TOUCH} type="video/mp4" srcSet={src} />
        <img
          ref={motionRef}
          src={BLANK}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </picture>
    </>
  )
}
