import { Sentences } from "@/components/phrase-wrap"
import { Fragment } from "react"
import styles from "./workflow-example.module.css"

type Step = {
  label: string
  title: string
  rows?: [string, string][]
  quote?: string
  note: string
}

const property: Step[] = [
  { label: "元資料", title: "登記・販売図面", rows: [["所在地", "見本町一丁目"], ["登記簿面積", "120.00㎡"], ["実測面積", "資料に記載なし"]], note: "担当者が対象の土地と資料の版を確かめます。" },
  { label: "AIの下書き", title: "重要事項説明書", rows: [["所在地", "見本町一丁目"], ["登記簿面積", "120.00㎡"], ["実測面積", "要確認"]], note: "確認できた項目を転記し、不明な欄は人に戻します。" },
  { label: "人の確認", title: "原資料との照合", rows: [["所在地・面積", "原資料と照合"], ["実測面積", "追加資料を確認"], ["仕上げた書面", "宅建士が最終確認"]], note: "担当者が不足情報を補い、宅建士が書面を確認します。" },
]
const meeting: Omit<Step, "note">[] = [
  { label: "元のメモ", title: "打ち合わせの記録", quote: "来週、見積案を共有する。作成担当は次の打ち合わせで決める。" },
  { label: "AIが整理", title: "引き継ぎの下書き", rows: [["作業", "見積案を共有する"], ["担当者", "未定"], ["期限", "来週"]] },
]

function MeetingSpread() {
  return <figure className={styles.spread} aria-labelledby="meeting-example-label">
    <figcaption id="meeting-example-label">会議メモの整理 <span>活用イメージ · 架空の記入例</span></figcaption>
    <div className={styles.documents}>
      {meeting.map((step, index) => <div className={styles.document} key={step.label}>
        <div className={styles.documentLabel}><span aria-hidden="true">0{index + 1}</span>{step.label}</div>
        <div className={styles.paper}>
          <div className={styles.paperHead}><p>{step.title}</p></div>
          {step.quote && <blockquote className={styles.memo}>{step.quote}</blockquote>}
          {step.rows && <dl>{step.rows.map(([key, value]) => <div key={key}><dt>{key}</dt>
            <dd>{key === "担当者" ? <mark>{value}</mark> : value}{key === "期限" && <> <mark>日付は要確認</mark></>}</dd>
          </div>)}</dl>}
        </div>
      </div>)}
    </div>
    <p className={styles.review}><strong>共有する前に</strong><span><Sentences>作成担当はまだ未定です。「来週」の具体的な日付も、元のメモだけでは決められません。足りない情報は人が確かめます。</Sentences></span></p>
  </figure>
}

/** Meeting input and output stay visible together. The property version retains its native step controls. */
export function WorkflowExample({ estate }: { estate: boolean }) {
  if (!estate) return <MeetingSpread />
  const steps = property
  const name = "property-stage"
  return <fieldset className={styles.example} data-document="property">
    <legend className="sr-only">重説の下書きの工程を選ぶ</legend>
    <div className={styles.board}>
      {steps.map((step, index) => (
        <Fragment key={step.label}>
          <input className="sr-only" type="radio" name={name} id={`${name}-${index}`} value={index} aria-controls={`${name}-sheet-${index}`} aria-describedby={`${name}-note-${index}`} defaultChecked={index === 0} />
          <label htmlFor={`${name}-${index}`} className={styles.control}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{step.label}
          </label>
        </Fragment>
      ))}
      <div className={styles.stage}>
        {steps.map((step, index) => (
          <div key={step.label} id={`${name}-sheet-${index}`} data-step={index} className={styles.slide}>
            <div className={styles.stack}>
              <div className={styles.paper}>
                <div className={styles.paperHead}><p>{step.title}</p><small>架空の記入例</small></div>
                {step.quote && <blockquote className={styles.memo}>{step.quote}</blockquote>}
                {step.rows && <dl>{step.rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>}
              </div>
            </div>
            <p className={styles.caption} id={`${name}-note-${index}`}>{step.note}</p>
          </div>
        ))}
      </div>
    </div>
  </fieldset>
}
