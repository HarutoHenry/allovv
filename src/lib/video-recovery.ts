/**
 * 背景や制作紹介の動画が、通信のつまずきで止まったままになるのを防ぐ。
 *
 * 携帯では「読み込み失敗（error）」のほかに、何の知らせも無いままデータが届かなくなる
 * ことがある。きっかけの通知だけに頼らず、見えているあいだは数秒おきに進み具合を見て、
 * 止まっていれば読み直す。端末が断っている時に叩き続けないよう間隔は倍に延ばし、
 * 回数も切る（回線やページが戻った時は数え直す）。
 */
const CHECK_MS = 2000
/** 再生もデータの到着も、この回数続けて進まなければ止まったとみなす（約10秒） */
const STUCK_CHECKS = 5
const MAX_TRIES = 6

/** shouldPlay は「いま流れているべきか」、play は状態に合わせて再生を掛け直す関数。
    返す関数を呼ぶと見張りをやめる */
export function recoverVideo(
  video: HTMLVideoElement,
  shouldPlay: () => boolean,
  play: () => void,
) {
  // 無音でない動画は自動再生を許されない。属性だけに頼らず値でも持たせる
  video.muted = true

  let tries = 0
  let nextAt = 0
  let stuck = 0

  const moved = () => {
    stuck = 0
  }
  const advanced = () => {
    stuck = 0
    if (!video.paused && video.currentTime > 0) tries = 0
  }
  const check = () => {
    if (!shouldPlay()) {
      stuck = 0
      return
    }
    stuck += 1
    const broken = video.error !== null || (!video.paused && stuck >= STUCK_CHECKS)
    if (!broken && !video.paused) return
    if (tries >= MAX_TRIES || performance.now() < nextAt) return
    nextAt = performance.now() + Math.min(30000, 1000 * 2 ** tries)
    tries += 1
    stuck = 0
    if (broken) video.load()
    play()
  }
  const restart = () => {
    tries = 0
    nextAt = 0
    play()
    check()
  }

  const timer = window.setInterval(check, CHECK_MS)
  video.addEventListener("error", check)
  video.addEventListener("progress", moved)
  video.addEventListener("timeupdate", advanced)
  window.addEventListener("online", restart)
  window.addEventListener("pageshow", restart)
  return () => {
    window.clearInterval(timer)
    video.removeEventListener("error", check)
    video.removeEventListener("progress", moved)
    video.removeEventListener("timeupdate", advanced)
    window.removeEventListener("online", restart)
    window.removeEventListener("pageshow", restart)
  }
}
