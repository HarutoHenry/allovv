import { SiteImage } from "@/components/site-image"
import Link from "next/link"
import { GuideLayout } from "@/components/guides/guide-layout"
import { CopyLine, Sentences } from "@/components/phrase-wrap"
import { guideUpdatedAt } from "@/lib/guide-dates"
import { initiativeArticles } from "@/lib/initiative-articles"
import { pageMetadata } from "@/lib/seo"
import layout from "../real-estate-ai/real-estate.module.css"
import { ScopeLink } from "./scope-link"
import { PracticeExamples } from "./work-examples"
import styles from "./training.module.css"

const topic = initiativeArticles[1]
const image = "/images/initiatives/training-fde-cobalt-window.webp"
const description = "会議要約、メール自動化、社内外向けの資料作成、営業効率化を例に、法人向けAI研修の演習を紹介します。FDEが現場で業務を洗い出し、仕組みを実装して定着まで支援する流れも解説します。"

export const metadata = pageMetadata({
  title: "法人向けAI研修とFDEによる業務の仕組み化｜4つの業務別活用例",
  description,
  path: topic.path,
  images: [image],
  article: { modifiedTime: guideUpdatedAt[topic.path] },
})

function SupportChoices() {
  return (
    <section id="choice" aria-labelledby="choice-title">
      <div className={`${layout.opening} ${styles.overview}`}>
        <div>
          <p className={styles.label}><span>01</span>支援の選び方</p>
          <h2 id="choice-title" className={styles.choiceTitle}><span>何をAIに任せるか、</span><span>一緒に考えます。</span></h2>
        </div>
        <div id="flow" className={layout.prose}>
          <p>
            <CopyLine>会議のあと、誰がいつまでに<wbr />動くのかが曖昧なまま。</CopyLine>
            <CopyLine>お客様への連絡が、過去のメールを<wbr />探すところから始まる。</CopyLine>
            <CopyLine>まずは、そんな仕事を<wbr />一つお聞かせください。</CopyLine>
          </p>
          <p>
            <CopyLine>書類を作る方と確認する方に、<wbr />どこで手戻りが起きるかを伺います。</CopyLine>
            <CopyLine>案件ごとに判断が変わるなら研修を、<wbr />手順が決まっているなら<wbr />仕組み化をご提案します。</CopyLine>
            <CopyLine>両方を組み合わせることもできます。</CopyLine>
          </p>
        </div>
      </div>
      <div className={styles.comparison}>
        <div aria-hidden="true"><span>現場のお悩み</span><span>支援の例</span><span>手元に残るもの</span></div>
        <a href="#training">
          <span>AIを使う人が限られている</span>
          <strong>AI研修</strong>
          <CopyLine>指示文のひな形と<wbr />社内マニュアル</CopyLine>
          <i aria-hidden="true">↓</i>
        </a>
        <a href="#fde">
          <CopyLine>毎回、資料を集めて<wbr />転記している</CopyLine>
          <strong>FDEによる仕組み化</strong>
          <CopyLine>自社の書式に合う<wbr />仕組みと操作手順</CopyLine>
          <i aria-hidden="true">↓</i>
        </a>
      </div>
    </section>
  )
}

function FdeApproach() {
  return (
    <>
      <div className={`${layout.opening} ${styles.overview}`}>
        <div>
          <p className={styles.label}><span>03</span>FDEによる業務の仕組み化</p>
          <h2 id="handover"><span>業務の洗い出しから、</span><span>実装・定着まで。</span></h2>
        </div>
        <div className={`${layout.prose} ${styles.definition}`}>
          <p>
            <CopyLine>FDE（<span lang="en">Forward Deployed Engineer</span>）は、</CopyLine>
            <CopyLine>現場に入って業務を理解し、<wbr />仕組みを作るエンジニアです。</CopyLine>
          </p>
          <p>
            <CopyLine>Allovvでは、作業する人と<wbr />確認する人の両方にお話を伺い、</CopyLine>
            <CopyLine><strong>AIに任せる作業と、</strong><wbr /><strong>人が判断する箇所</strong>を一緒に決めます。</CopyLine>
          </p>
        </div>
      </div>
      <ol id="quote" className={styles.approach} aria-label="FDEによる支援の流れ">
        <li>
          <svg viewBox="0 0 80 58" aria-hidden="true">
            <ellipse cx="32" cy="33" rx="30" ry="23" />
            <rect x="12" y="11" width="34" height="42" rx="3" fill="white" />
            <rect x="21" y="7" width="16" height="8" rx="2" fill="#a9ece0" />
            <path d="m18 25 2 2 4-5m-6 13 2 2 4-5m-6 13 2 2 4-5M29 25h10m-10 10h10m-10 10h8"/>
            <path d="M44 5h26q5 0 5 5v15q0 5-5 5H56l-8 7v-7h-4q-5 0-5-5V10q0-5 5-5Z" fill="#d6f6f0"/>
            <path d="M47 14h20m-20 7h12" />
          </svg>
          <div>
            <h3>手間がかかる箇所を探す</h3>
            <p>いつもの画面や帳票を見ながら、二重入力や差し戻しが起きる理由を伺い、<span className="inline-block max-w-full text-balance">最初に改善する<wbr />業務を絞ります。</span></p>
          </div>
        </li>
        <li id="quote-example">
          <svg viewBox="0 0 80 58" aria-hidden="true">
            <ellipse cx="42" cy="30" rx="31" ry="24" />
            <g fill="white">
              <rect x="4" y="7" width="20" height="15" rx="3" />
              <rect x="4" y="36" width="20" height="15" rx="3" />
              <rect x="48" y="10" width="28" height="38" rx="3" />
            </g>
            <path d="M9 13h10m-10 4h6m-6 25h10m-10 4h6m9-31h5q6 0 6 6v16q0 6-6 6h-5m11-14h12m-5-5 5 5-5 5" />
            <path d="M48 20h28M54 27h9m-9 6h15m-15 6h12" />
            <circle cx="68" cy="44" r="10" fill="#a9ece0" />
            <path d="m63 44 3 3 6-7" />
          </svg>
          <div>
            <h3>今の仕事に組み込む</h3>
            <p><Sentences>資料の閲覧権限を確認し、今のExcelや帳票に合わせて転記や集計を自動化します。担当者の判断が必要な項目には印を付けます。</Sentences></p>
          </div>
        </li>
        <li>
          <svg viewBox="0 0 80 58" aria-hidden="true">
            <ellipse cx="36" cy="32" rx="31" ry="23" />
            <path d="M5 16h62v35H5z" fill="#a9ece0" />
            <path d="M36 48q-11-7-27-3V10q16-4 27 3 11-7 27-3v35q-16-4-27 3Z" fill="white" />
            <path d="M36 13v35M15 19q8-2 15 1m-15 6q8-2 15 1m-15 6q8-2 12 0m15-6q8-3 15-1m-15 8q8-3 13-2"/>
            <circle cx="62" cy="16" r="13" fill="#d6f6f0" />
            <path d="M55 16h13l-4-4m4 4-4 4" />
          </svg>
          <div>
            <h3>現場で試して引き継ぐ</h3>
            <p><Sentences>過去の案件で試し、手直しが必要な箇所を調整します。担当が替わっても使えるよう、操作と確認の手順をマニュアルに残します。</Sentences></p>
          </div>
        </li>
      </ol>
    </>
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
        <PracticeExamples>
          <p className={styles.label}><span>02</span>AI研修</p>
          <h2 id="meeting"><span>AIを使いこなす力を、</span><span>チーム全体に。</span></h2>
          <p>
            <CopyLine>御社の仕事を題材に、<wbr />社員一人ひとりが</CopyLine>
            <CopyLine><strong>AIへの指示の出し方と、</strong><wbr /><strong>結果の確かめ方</strong>を練習します。</CopyLine>
            <CopyLine>見落としやすい点は、<wbr />チーム共通の確認手順に残します。</CopyLine>
          </p>
        </PracticeExamples>
        <div className={styles.trainingInfo}>
          <div>
            <p>研修後は、<strong>指示文のひな形と<wbr />社内マニュアル</strong>をお渡しします。<span>研修のみのご依頼も承ります。</span></p>
            <p className={styles.specs}><span>全10〜12時間</span><span>1社5名まで</span><span>オンライン・訪問対応</span></p>
          </div>
          <Link className={styles.more} href="/services/ai-training">AI研修の内容と料金を見る <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section id="fde" aria-labelledby="handover">
        <FdeApproach />
        <div className={`${styles.trainingInfo} ${styles.delivery}`}>
          <p>操作方法を担当者にご説明します。<strong>導入後1ヶ月は調整やご質問に対応します。</strong></p>
          <ScopeLink className={styles.more} />
        </div>
      </section>

      <aside id="listing" aria-label="実際の取り組み">
        <Link id="listing-example" className={styles.project} href={`${initiativeArticles[0].path}#listing`}>
          <div className={styles.blueprint} aria-hidden="true">
            <SiteImage src="/images/initiatives/property-sales-sheet-sample.svg" width={960} height={680} unoptimized alt="" />
          </div>
          <div>
            <p>実際の取り組み<span>AI × 不動産事業</span></p>
            <h2>販売図面から、物件登録の下書きへ。</h2>
            <p><Sentences>図面から価格や面積を読み取り、物件ポータルに非公開で保存する仕組みを作りました。担当者が最新の図面と照合してから公開します。</Sentences></p>
            <span className={styles.more}>不動産の物件登録の流れを見る <span aria-hidden="true">→</span></span>
          </div>
        </Link>
      </aside>
    </GuideLayout>
  )
}
