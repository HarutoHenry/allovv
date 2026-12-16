import Link from "next/link"
import { initiativeArticles } from "@/lib/initiative-articles"
import styles from "./hero-section.module.css"

export function HeroIntro() {
  return (
    <div className={styles.copy}>
      <div className={styles.identity}>
        <p className={`font-display ${styles.motto}`}>Give more. Allow more.</p>
        <p className={`font-display ${styles.location}`}>AI COMPANY — YOKOHAMA, JAPAN</p>
      </div>
      <h1 id="hero-title" className={styles.title}>
        <span className={styles.headlineLine}>現場の仕事に、</span><br />
        <span className={styles.headlineLine}><span className={styles.accent}>使えるAI</span>を。</span>
      </h1>
      <p className={styles.description}>
        <span>業務を洗い出し、</span><span>AIの実装から定着まで伴走いたします。</span>
      </p>
      <Link href="#business" className={`gradient-btn ${styles.cta}`}>
        サービスを見る
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m5 9 7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  )
}

export function MobileInitiativeWindows() {
  return (
    <>
      <Link href={initiativeArticles[0].path} className={`${styles.lens} ${styles.realEstate} ${styles.mobileLens}`}>
        <span className={styles.windowLabel}>
          <strong>AI × 不動産事業</strong>
          <span>依頼・取り組みを見る <i aria-hidden="true">→</i></span>
        </span>
      </Link>
      <Link href={initiativeArticles[1].path} className={`${styles.lens} ${styles.industry} ${styles.mobileLens}`}>
        <span className={styles.windowLabel}>
          <small>AI仕組み化</small>
          <strong>AI研修・FDE</strong>
          <span>依頼・取り組みを見る <i aria-hidden="true">→</i></span>
        </span>
      </Link>
    </>
  )
}
