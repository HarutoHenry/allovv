import { CopyLine } from "@/components/phrase-wrap"
import { SiteImage } from "@/components/site-image"
import Link from "next/link"
import type { ReactNode } from "react"
import { initiativeArticles, type InitiativeArticle } from "@/lib/initiative-articles"
import { SlipMark } from "@/components/services/slip-mark"
import styles from "./initiative-story.module.css"
import { TrainingMark } from "@/components/services/training-mark"
import { HandoverExample } from "./handover-example"

type Sections = { id: string; label: string }[]

function PaperLines() {
  return (
    <svg className={styles.paperLines} aria-hidden="true" viewBox="0 0 1200 500" preserveAspectRatio="none" fill="none">
      {Array.from({ length: 19 }, (_, i) => (
        <path key={i} d={`M0 ${328 + 7 * i} C 508 ${650 - i * 10} 785 ${55 + 17 * i} 1200 ${130 - i * 6}`} />
      ))}
    </svg>
  )
}

function StoryHero({ topic, modified, sections }: {
  topic: InitiativeArticle
  modified: string
  sections: Sections
}) {
  const estate = topic.id === "real-estate-ai"
  const heading = estate ? topic.heading : topic.storyHeading
  return (
    <header className={styles.mast}>
      {!estate && <PaperLines />}
      <div className={styles.frame}>
        <div className={styles.metaLine}>
          <nav aria-label="パンくず" className={styles.crumb}>
            <Link href="/">トップ</Link><span aria-hidden="true">/</span><Link href="/guides">業務改善ガイド</Link>
          </nav>
          {estate && <span className={styles.byline}>Allovv 編集 · <time dateTime={modified}>{modified.slice(0, 10).replaceAll("-", ".")}</time></span>}
        </div>
        <div className={styles.lead}>
          <div className={styles.coverCopy}>
            <p className="svc-kicker">{estate ? <><SlipMark />{topic.category}</> : <><TrainingMark />法人向け AI研修・FDE</>}</p>
            <h1 className={`svc-h1 ${styles.title}`}>{heading.map(line => <span key={line}>{line}</span>)}</h1>
            <p className={styles.intro}>{topic.introLines.map(line => <span key={line}>{line}</span>)}</p>
            {!estate && (
              <Link href="/#contact" className={`svc-btn svc-btn--pastel ${styles.primaryAction}`}>
                自社の業務を相談する <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          {estate ? (
            <div className={styles.art} aria-hidden="true">
              <div className={styles.window}>
                <SiteImage src={topic.art} alt="" fill sizes="(max-width: 679px) 90vw, (max-width: 1280px) 48vw, 570px" loading="eager" />
              </div>
            </div>
          ) : <HandoverExample />}
        </div>
        <nav aria-label="記事の目次" className={styles.contents}>
          <p>目次</p>
          <ul>{sections.map(({ id, label }, index) => (
            <li key={id}><a href={`#${id}`}>{!estate && <i aria-hidden="true">0{index + 1}</i>}{label}<span aria-hidden="true">↓</span></a></li>
          ))}</ul>
        </nav>
      </div>
    </header>
  )
}

export function InitiativeStory({ topic, modified, sections, children }: {
  topic: InitiativeArticle
  modified: string
  sections: Sections
  children: ReactNode
}) {
  const estate = topic.id === "real-estate-ai"
  const other = initiativeArticles[estate ? 1 : 0]
  return (
    <article className={styles.story} data-topic={topic.id}>
      <StoryHero topic={topic} modified={modified} sections={sections} />
      <div className={styles.body}>{children}</div>
      <footer className={styles.ending} id={estate ? undefined : "consultation"}>
        {!estate && <PaperLines />}
        <div className={styles.endInner}>
          <div>
            <h2 className="svc-h2">
              {estate ? "何から始めるか、迷っている方へ。" : (
                <><span>研修か、仕組み化か。</span><br /><span>迷っている段階から</span><span>ご相談ください。</span></>
              )}
            </h2>
            <p id={estate ? undefined : "questions"}>{estate
              ? <>普段のお仕事の流れを伺いながら、<br />どこから始めるか一緒に考えます。</>
              : <><CopyLine>初回は普段の作業を<wbr />お話しいただくだけで大丈夫です。</CopyLine><CopyLine>書類の原本や機密情報を<wbr />送る必要はありません。</CopyLine></>}
            </p>
            <Link className="svc-btn svc-btn--pastel" href="/#contact">{estate ? "不動産業務の仕組み化を相談する" : "自社の業務を相談する"} <span aria-hidden="true">→</span></Link>
            {estate && <Link className={styles.consultFees} href="/services/ai-consulting#pricing">AI導入支援の料金を見る <span aria-hidden="true">→</span></Link>}
          </div>
          <div className={styles.related}>
            <p>あわせて読む</p>
            <a id={estate ? undefined : "service"} href={topic.noteHref}>{topic.headline}<small>Allovv公式note ↗</small></a>
            <Link href={other.path}>{other.heading.join("")}<small>{other.category} →</small></Link>
            <Link href="/initiatives">取り組み一覧へ →</Link>
          </div>
        </div>
      </footer>
    </article>
  )
}
