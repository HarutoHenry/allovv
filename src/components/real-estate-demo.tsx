import Link from "next/link"
import { RealEstateFilm } from "./real-estate-film"
import { SectionHeading } from "./section-heading"
import styles from "./real-estate-demo.module.css"

export function RealEstateDemo() {
  return (
    <section id="real-estate-demo" aria-labelledby="real-estate-demo-title" className={`${styles.section} pt-20 md:pt-24`}>
      <div className={styles.inner}>
        <header className="text-center">
          <SectionHeading id="real-estate-demo-title" label="AI × REAL ESTATE">
            物件資料から、<br className="md:hidden" />重説の下書きへ。
          </SectionHeading>
          <p className={styles.lead}>
            <span>売買の重要事項説明書の下書き作成は、</span><span>不動産業務のAI仕組み化の一例です。</span>
            <br />
            <span>動画では架空の土地を使っています。</span><span>画面は説明用の仮デザインです。</span>
          </p>
        </header>

        <RealEstateFilm />
        <p className="mt-6 text-center text-balance text-sm leading-relaxed">
          <Link href="/guides/real-estate-ai" className="text-[#286d5e] underline underline-offset-4">不動産の現場で、どこから仕組み化するかを見る</Link>
        </p>
      </div>
    </section>
  )
}
