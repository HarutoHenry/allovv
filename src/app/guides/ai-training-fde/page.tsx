import Image from "next/image"
import Link from "next/link"
import { GuideLayout } from "@/components/guides/guide-layout"
import { HandoverExample } from "@/components/guides/handover-example"
import { guideUpdatedAt } from "@/lib/guide-dates"
import { initiativeArticles } from "@/lib/initiative-articles"
import { pageMetadata } from "@/lib/seo"
import layout from "../real-estate-ai/real-estate.module.css"
import styles from "./training.module.css"

const topic = initiativeArticles[1]
const image = "/images/initiatives/training-fde-cobalt-window.webp"
const description = "法人向けAI研修とFDEによる業務の仕組み化を、同じ商談を例に紹介します。社員が商談報告の内容を確かめる練習と、メールや顧客管理表から約束や次の対応を集めて引き継ぎ資料を作る仕組みの違いがわかります。"

export const metadata = pageMetadata({
  title: "法人向けAI研修とFDEによる業務の仕組み化｜商談報告・引き継ぎの活用例",
  description,
  path: topic.path,
  images: [image],
  article: { modifiedTime: guideUpdatedAt[topic.path] },
})

function SupportChoices() {
  return (
    <section id="choice" aria-labelledby="choice-title">
      <div className={layout.opening}>
        <div>
          <p className={styles.label}><span>01</span>支援の選び方</p>
          <h2 id="choice-title" className={styles.choiceTitle}><span>何をAIに任せるか、</span><span>一緒に考えます。</span></h2>
        </div>
        <div id="flow" className={layout.prose}>
          <p>上司が毎週書き直している報告書。担当が替わるたびに、過去のメールを探し直す引き継ぎ。まずは、そんな仕事を一つお聞かせください。</p>
          <p>書類を作る方と確認する方に、どこで手戻りが起きるかを伺います。案件ごとに判断が変わるなら研修を、手順が決まっているなら仕組み化をご提案します。両方を組み合わせることもできます。</p>
        </div>
      </div>
      <div className={styles.comparison}>
        <div aria-hidden="true"><span>現場のお悩み</span><span>支援の例</span><span>手元に残るもの</span></div>
        <a href="#training">
          <span>担当者によって報告の内容が違う</span>
          <strong>AI研修</strong>
          <span>指示文のひな形と社内マニュアル</span>
          <i aria-hidden="true">↓</i>
        </a>
        <a href="#fde">
          <span>案件の引き継ぎに時間がかかる</span>
          <strong>FDEによる仕組み化</strong>
          <span>元の資料をたどれる引き継ぎ表</span>
          <i aria-hidden="true">↓</i>
        </a>
      </div>
    </section>
  )
}

function ReportExercise() {
  return (
    <figure id="report" className={styles.exercise}>
      <div id="report-example" className={styles.worksheet}>
        <div className={styles.sheetTitle}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6zM3 7h5m-5 5h5m-5 5h5m3-9h5m-5 4h5m-5 4h3" />
          </svg>
          A社との商談メモ
        </div>
        <blockquote>
          お客様は<mark>月末の納品を希望</mark>。<br />
          製造部に確認し、<span><mark>金曜に回答する</mark>と伝えた。</span>
        </blockquote>
        <fieldset>
          <legend>担当者がA社に約束したのは？</legend>
          <label>
            <input type="radio" name="meeting-promise" value="delivery" />
            月末に納品する
          </label>
          <label>
            <input type="radio" name="meeting-promise" value="reply" />
            金曜に納期を回答する
          </label>
        </fieldset>
        <div className={styles.feedback} role="status" aria-atomic="true">
          <p className={styles.hint}>答えを選ぶと、メモのどこが根拠か分かります。</p>
          <p className={styles.review}><strong>月末はお客様の希望です。</strong>納品日はまだ決まっていません。「金曜に回答する」に注目してください。</p>
          <p className={styles.confirm}><strong>その通りです。</strong>報告書には「金曜に納期を回答。納品日は製造部に要確認」と書けます。</p>
        </div>
      </div>
      <figcaption>研修の活用イメージ・架空の記入例</figcaption>
    </figure>
  )
}

export default function TrainingFdeGuide() {
  return (
    <GuideLayout title={topic.storyHeading.join("")} topic={topic} description={description} path={topic.path} image={image} sections={[
      { id: "choice", label: "支援の選び方" },
      { id: "training", label: "AI研修" },
      { id: "fde", label: "業務の仕組み化" },
    ]}>
      <SupportChoices />

      <section id="training" className={styles.training} aria-labelledby="meeting">
        <div className={layout.columns}>
          <div id="examples" className={`${layout.prose} ${styles.lesson}`}>
            <p className={styles.label}><span>02</span>AI研修</p>
            <h2 id="meeting"><span>AIが書いた報告書、</span><span>どこを確かめますか？</span></h2>
            <p>「商談をまとめて」と頼んだら、まだ決まっていない納期が、報告書では決定事項に。こうした見落としを防ぐために、御社の書類で練習します。</p>
            <div className={styles.prompt}>
              <h3>AIへの指示の例</h3>
              <blockquote>お客様の希望と、こちらが約束したことを分けてください。決まっていないことには「要確認」と記入してください。</blockquote>
            </div>
            <p>社員自身が下書きを原文と照らし合わせ、<strong>どの言葉を根拠にそう書けるのか</strong>を確かめます。</p>
          </div>
          <ReportExercise />
        </div>
        <div className={styles.trainingInfo}>
          <div>
            <p>研修後に、指示文のひな形と社内マニュアルをお渡しします。<span>研修のみのご依頼も承ります。</span></p>
            <p className={styles.specs}><span>全10〜12時間</span><span>1社5名まで</span><span>オンライン・訪問対応</span></p>
          </div>
          <Link className={styles.more} href="/services/ai-training">AI研修の内容と料金を見る <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section id="fde" className={`${layout.columns} ${styles.handover}`} aria-labelledby="handover">
        <div className={`${layout.prose} ${styles.copy}`}>
          <p className={styles.label}><span>03</span>FDEによる業務の仕組み化</p>
          <h2 id="handover" className={styles.request}><span>「A社の件、</span><span>引き継ぎ用にまとめて。」</span></h2>
          <p>同じA社の案件を、別の社員に引き継ぐとします。案件名を指定すると、AIがメールや商談メモ、顧客管理表、提案書から必要な情報を集め、いつもの書式にまとめます。</p>
          <p>後任者は表から元の商談メモを開き、<strong>金曜の回答に向けて、製造部に納期を確認する</strong>ところから仕事を始められます。</p>
          <div className={styles.delivery}>
            <h3>御社の仕事に合わせて実装します</h3>
            <p>FDE（<span lang="en">Forward Deployed Engineer</span>）は、現場で業務を理解し、仕組みを作って改善するエンジニアです。</p>
            <p>参照する資料と閲覧権限を確認し、過去の案件で試します。操作説明とマニュアルで引き継ぎ、導入後1ヶ月は調整やご質問に対応します。</p>
          </div>
          <Link className={styles.more} href="/services/ai-consulting#scope">実装から引き継ぎまでの支援を見る <span aria-hidden="true">→</span></Link>
        </div>
        <HandoverExample />
      </section>

      <aside id="listing" aria-label="実際の取り組み">
        <Link id="listing-example" className={styles.project} href={`${initiativeArticles[0].path}#listing`}>
          <div className={styles.blueprint} aria-hidden="true">
            <Image src="/images/initiatives/property-sales-sheet-sample.svg" width={960} height={680} unoptimized alt="" />
          </div>
          <div>
            <p>実際の取り組み<span>AI × 不動産事業</span></p>
            <h2>販売図面から、物件登録の下書きへ。</h2>
            <p>図面から価格や面積を読み取り、物件ポータルに非公開で保存する仕組みを作りました。担当者が最新の図面と照合してから公開します。</p>
            <span className={styles.more}>不動産の物件登録の流れを見る <span aria-hidden="true">→</span></span>
          </div>
        </Link>
      </aside>
    </GuideLayout>
  )
}
