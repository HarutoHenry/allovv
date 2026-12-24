"use client"

import { trackEvent } from "@/lib/analytics/client"
import { useState, useEffect, type MouseEvent } from "react"
import Link from "next/link"
import { SiteImage } from "@/components/site-image"
import { usePathname, useRouter } from "next/navigation"
import { LiquidNavItem } from "@/components/liquid-nav-item"
import { SCROLL_TARGET_KEY, animateScrollTo } from "@/components/hash-scroll"

export function Navigation({ dark = false }: { dark?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const isTop = pathname === "/"
  // サービスの各ページは背景が暗い。白いすりガラスや紺のアイコンだと浮く・見えないので暗い配色にする
  // （代表プロフィール /about は 2026-10-01 に明るい面へ作り直したので、トップと同じ配色）
  const isDark = dark || pathname.startsWith("/services/")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#business", label: "SERVICES" },
    { href: "#philosophy", label: "PHILOSOPHY" },
    { href: "#news", label: "NEWS" },
    { href: "#blog", label: "BLOG" },
    { href: "#about", label: "COMPANY" },
  ]

  const handleLogo = (e: MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false)
    try {
      sessionStorage.removeItem(SCROLL_TARGET_KEY)
    } catch {
      // sessionStorage が使えない環境では無視する
    }
    // 別ページからは Link のまま「/」へ遷移させる
    if (!isTop) return
    // トップページ内だと同じURLへの遷移になって何も起きないので、自分で先頭へ戻す
    e.preventDefault()
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search)
    }
    // このページでは behavior:"smooth" のスクロールが進まないため instant で戻す
    window.scrollTo({ top: 0, behavior: "instant" })
  }

  const handleNav = (id: string) => {
    setMobileMenuOpen(false)
    const anchor = id.replace("#", "")
    if (anchor === "contact") trackEvent("contact_click")
    if (isTop) {
      // メニューが閉じてレイアウトが落ち着いてから測り始める
      setTimeout(() => {
        animateScrollTo(anchor)
      }, 50)
    } else {
      // 遷移でハッシュが落ちてもトップページ側（HashScroll）が拾えるようにしておく
      try {
        sessionStorage.setItem(SCROLL_TARGET_KEY, anchor)
      } catch {
        // sessionStorage が使えない環境では無視する
      }
      router.push(`/#${anchor}`)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || mobileMenuOpen
          ? isDark
            ? "bg-[#0f1e24]/80 backdrop-blur-xl shadow-[0_1px_0_rgba(184,240,232,0.08)]"
            : "bg-white/70 backdrop-blur-xl shadow-[0_1px_0_rgba(26,46,53,0.06),0_8px_32px_rgba(26,46,53,0.05)]"
          : "bg-transparent"
      }`}
    >
      {/* ページ先頭（透明）の配置はそのままにして、すりガラスが出たときだけ中身を上へ寄せる。
          先頭の配置のままだとロゴとお問い合わせの下端がバーの縁に付いてしまう（2026-10-08「トップバーの下の余白がギリギリすぎる」）。
          バーの高さを増やすと、メニューから飛んだ先の見出しがバーの下に隠れるので高さは変えない */}
      <div
        className={`max-w-7xl mx-auto px-8 pt-[22px] pb-3 flex items-end lg:translate-x-[20px] transition-transform duration-300 ease-[var(--ease-strong)] motion-reduce:transition-none ${
          scrolled || mobileMenuOpen ? "-translate-y-[12px] lg:-translate-y-[14px]" : ""
        }`}
      >
        {/* スマホ・タブレット（メニューボタンの出る幅）はロゴを画面の真ん中に置く（2026-10-06「ろごは真なかに」）。
            右のメニューボタンと同じ幅の空きを左に置き、その間でロゴを中央に揃える */}
        <span aria-hidden className="lg:hidden w-10 shrink-0" />

        {/* Logo — 左1/3 */}
        <div className="flex-1 flex items-center justify-center lg:justify-start lg:pl-[clamp(0px,50vw_-_512px,24px)] xl:pl-[73px] 2xl:pl-[55px]">
          <Link
            href="/"
            aria-label="Allovv トップページへ"
            onClick={handleLogo}
            className="flex items-center translate-y-[8px] lg:translate-y-[10px] 2xl:translate-y-[8px]"
          >
            <SiteImage
              src="/logo.png"
              alt="Allovv"
              width={200}
              height={67}
              className="h-11 lg:h-[42px] 2xl:h-[45px] w-auto object-contain"
              style={{ background: "transparent" }}
              placeholder="empty"
              preload
              unoptimized
            />
          </Link>
        </div>

        {/* Desktop Nav — 中央1/3 */}
        <div className="hidden lg:flex items-center justify-center gap-6 xl:gap-[38px] translate-y-[3px] lg:translate-y-[8px] 2xl:translate-y-[3px] 2xl:-translate-x-[8px]">
          {navLinks.map((link) => (
            <LiquidNavItem
              key={link.href}
              label={link.label}
              onClick={() => handleNav(link.href)}
            />
          ))}
        </div>

        {/* CTA Button — 右1/3 */}
        <div className="flex-1 hidden lg:flex items-center justify-end pr-[24px] xl:pr-[124px] 2xl:pr-[65px] translate-y-[8px] lg:translate-y-[13px] 2xl:translate-y-[8px]">
          <button
            onClick={() => handleNav("#contact")}
            className="px-6 py-2.5 gradient-btn font-medium text-sm rounded-full transition-all"
          >
            お問い合わせ
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden p-2 transition-colors translate-y-[10px] translate-x-[7px] ${isDark ? "text-white" : "text-navy"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className={`lg:hidden backdrop-blur-[16px] border-t animate-menu-in ${
            isDark ? "bg-[#0f1e24]/95 border-white/10" : "bg-white/95 border-navy/10"
          }`}
        >
          <div className="px-5 py-4 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`block font-display font-light text-xs tracking-[0.15em] transition-colors ${
                  isDark ? "text-white/70 hover:text-white" : "text-navy/70 hover:text-navy"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav("#contact")}
              className="block w-full text-center px-5 py-2.5 gradient-btn font-medium text-sm rounded-full"
            >
              お問い合わせ
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
