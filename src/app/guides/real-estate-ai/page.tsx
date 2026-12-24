import { CopyLine } from "@/components/phrase-wrap"
import { SiteImage } from "@/components/site-image"
import Link from "next/link"
import { GuideLayout } from "@/components/guides/guide-layout"
import { JusetsuFlow } from "@/components/guides/jusetsu-flow"
import estate from "./real-estate.module.css"
import { guideUpdatedAt } from "@/lib/guide-dates"
import { initiativeArticles } from "@/lib/initiative-articles"
import { pageMetadata } from "@/lib/seo"

const topic = initiativeArticles[0]
const title = "不動産業務のAI仕組み化｜重要事項説明書の下書き・物件ポータル登録"
const description = "Allovvは不動産の現場で仕事の流れを伺い、今のExcelや帳票を生かして、一つの業務から仕組み化します。重要事項説明書の下書きと物件ポータルへの登録を例に、AIに任せる作業と人が確認する箇所を紹介します。"

export const metadata = pageMetadata({ title, description, path: topic.path, images: [topic.art], article: { modifiedTime: guideUpdatedAt[topic.path] } })

export default function RealEstateAiGuide() {
  return (
    <GuideLayout title={topic.heading.join("")} description={description} path={topic.path} topic={topic} image={topic.art} sections={[
      { id: "start", label: "現場での進め方" },
      { id: "draft", label: "重説の下書き" },
      { id: "listing", label: "ポータル登録" },
    ]}>
      <section id="start" className={estate.opening} aria-labelledby="estate-start-title">
        <div>
          <p className={estate.openingLabel}>現場での進め方</p>
          <h2 id="estate-start-title"><span>何をAIに任せるか</span><span>決まっていなくても、</span><span>一緒に考えます。</span></h2>
        </div>
        <div className={estate.prose}>
          <p>
            <CopyLine>まずは、普段のお仕事の流れをお聞かせください。</CopyLine>
            <CopyLine>物件情報の入力や書類の確認など、<wbr />どこで時間がかかっているかを伺います。</CopyLine>
          </p>
          <p>
            <CopyLine>今お使いのExcelや帳票を一緒に見ながら、</CopyLine>
            <CopyLine>どの作業から始めると負担が減るかをご提案します。</CopyLine>
          </p>
          <Link href="/services/ai-consulting#scope" className={estate.textLink}>導入から定着までの支援を見る <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section id="draft" className={estate.columns}>
        <div className={estate.prose}>
          <p className={estate.kicker}>仕組み化の実例 <span>01 / 02</span></p>
          <h2><span>重説の下書きを、</span><span>いつものExcelで。</span></h2>
          <p>
            <CopyLine>登記事項証明書や販売図面を取り込むと、</CopyLine>
            <CopyLine>AIが所在地や登記簿面積を読み取り、</CopyLine>
            <CopyLine>重要事項説明書（重説）のひな形に下書きします。</CopyLine>
          </p>
          <p>
            <CopyLine>たとえば、資料に実測面積がなければ、<wbr />その欄には<strong>「要確認」</strong>と残します。</CopyLine>
            <CopyLine>担当者が原資料と照合して不足を記入し、<wbr />宅地建物取引士が最終確認します。</CopyLine>
          </p>
        </div>
        <JusetsuFlow />
      </section>
      <section id="listing" className={estate.columns}>
        <div className={estate.prose}>
          <p className={estate.kicker}>仕組み化の実例 <span>02 / 02</span></p>
          <h2><span>販売図面から、</span><span>ポータルの下書きへ。</span></h2>
          <p>
            <CopyLine>販売図面にある価格・面積・所在地を<wbr />AIがポータルの登録欄に入力し、<wbr /><strong>公開前の下書き</strong>として保存します。</CopyLine>
          </p>
          <p>
            <CopyLine>担当者はその下書きを最新の図面と見比べます。</CopyLine>
            <CopyLine>変更があれば直し、掲載内容を<wbr />確かめてから公開します。</CopyLine>
          </p>
        </div>
        <figure className={estate.transfer}>
          <figcaption>ポータル登録のイメージ</figcaption>
          <div className={estate.diagram}>
            <a className={estate.sheet} href="/images/initiatives/property-sales-sheet-sample.svg" aria-label="架空の物件の販売図面を拡大して見る">
              <b>販売図面</b>
              <SiteImage src="/images/initiatives/property-sales-sheet-sample.svg"
                width={960} height={680} unoptimized alt="架空の中古マンションの販売図面。間取り図、販売価格、物件概要を掲載。" />
              <small>見本を拡大 <span aria-hidden="true">⤢</span></small>
            </a>
            <div className={estate.connector}>
              <span>AIが転記</span>
              <svg viewBox="0 0 46 10" aria-hidden="true" focusable="false"><path d="M1 5h42m-5-4 5 4-5 4" /></svg>
            </div>
            <div className={estate.portal}>
              <div className={estate.portalBar}>物件ポータル</div>
              <div className={estate.fields}>
                {["所在地", "価格", "面積"].map(field => <div key={field}>{field}<span aria-hidden="true">✓</span></div>)}
              </div>
              <p className={estate.draftStatus}>非公開の下書き</p>
            </div>
          </div>
          <p className={estate.reviewNote}>掲載するかは、最新の図面と照合して<br />担当者が判断します。</p>
        </figure>
      </section>
      <aside id="handover" className={estate.idea}>
        <p className={estate.kicker}>ほかの活用案</p>
        <p>
          <CopyLine><strong>契約後の引き継ぎにも。</strong></CopyLine>
          <CopyLine>たとえば、引き渡し期日と契約書の該当ページを並べておけば、</CopyLine>
          <CopyLine>次の担当者が原文で日付を確かめてから予定表に移せます。</CopyLine>
        </p>
      </aside>
    </GuideLayout>
  )
}
