import { ReplayHandover } from "./replay-handover"
import styles from "./training-hero.module.css"

const sources = {
  mail: {
    label: "メール",
    title: "A社からのメール",
    text: "月末までに納品していただけると助かります。納期が分かり次第、お知らせください。",
  },
  meeting: {
    label: "商談メモ",
    title: "A社との商談メモ",
    text: "お客様は月末の納品を希望。製造部に確認し、金曜に回答すると伝えた。",
  },
  log: {
    label: "顧客管理表",
    title: "顧客管理表の進捗欄",
    text: "初回提案書を送付済み。A社で検討中。発注の可否は先方からの回答待ち。",
  },
  proposal: {
    label: "提案書",
    title: "A社向け提案書の納期欄",
    text: "納品日は製造部と調整のうえ、別途ご連絡いたします。",
  },
} as const

const rows = [
  { label: "進捗", value: "提案済み・回答待ち", source: sources.log },
  { label: "お客様の希望", value: "月末の納品", source: sources.mail },
  { label: "約束したこと", value: "金曜に納期を回答", source: sources.meeting },
  { label: "次の対応", value: "製造部に納期を確認", source: sources.meeting },
  { label: "確定納期", value: "要確認", source: sources.proposal },
]

function SourceIcon({ kind }: { kind: keyof typeof sources }) {
  // The four sources appear only once, in the hero.
  const shapes = {
    mail: <>
      <rect x="2" y="8" width="36" height="25" rx="4" fill="#88bcea" />
      <path d="M4 31 20 17l16 14" fill="#bfe6ff" />
      <path d="M3 10q.5-2 4-2h26q3 0 4 2L22 23q-2 2-4 0Z" fill="#effaff" />
      <path d="M3 11 18 24q2 2 4 0l15-13" fill="none" stroke="#518cca" />
    </>,
    meeting: <>
      <rect x="6" y="3" width="29" height="35" rx="3" fill="#9286c8" />
      <rect x="6" y="2" width="29" height="33" rx="3" fill="#ede8ff" />
      <path d="M6 6q0-4 4-4h21q4 0 4 4v5H6" fill="#b2a1ed" />
      <path d="M12 1v6m8-6v6m8-6v6" stroke="#6f6e97" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M11 17h19m-19 6h19m-19 6h12" stroke="#a498cb" strokeWidth="1.8" />
    </>,
    log: <>
      <rect x="4" y="4" width="32" height="33" rx="3" fill="#65af9d" />
      <rect x="4" y="3" width="32" height="32" rx="3" fill="#dbfff3" />
      <path d="M4 6q0-3 3-3h26q3 0 3 3v6H4" fill="#46b39b" />
      <path d="M9 17h22M9 23h22M9 29h22M16 13v19m8-19v19" stroke="#71b6a1" strokeWidth="1.6" />
    </>,
    proposal: <>
      <path d="M8 2h17l9 9v24q0 3-3 3H8q-3 0-3-3V5q0-3 3-3" fill="#fff0ec" />
      <path d="M25 2v9h9" fill="#efa899" />
      <path d="M10 30h19M10 10h10" stroke="#b48783" strokeWidth="2" />
      <path d="M13 26v-6m7 6V15m7 11v-9" stroke="#eb927d" strokeWidth="4" />
    </>,
  }
  return <svg viewBox="0 0 40 40" aria-hidden="true">{shapes[kind]}</svg>
}

function SourceFlow() {
  return (
    <>
      <ul className={styles.sources} aria-label="参照する資料">
        {(Object.keys(sources) as (keyof typeof sources)[]).map(key => (
          <li key={key}><SourceIcon kind={key} />{sources[key].label}</li>
        ))}
      </ul>
      <div className={styles.streams} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {[12.5, 37.5, 62.5, 87.5].map((y, index) => {
            const end = 38 + index * 8
            const d = `M0 ${y}C60 ${y} 42 ${end} 100 ${end}`
            return <g key={y}><path d={d} /><path pathLength="100" d={d} /></g>
          })}
        </svg>
      </div>
    </>
  )
}

function HandoverSheet({ preview }: { preview: boolean }) {
  return (
    <div className={styles.sheet} id={preview ? undefined : "quote-example"}>
      <p className={styles.heading}>A社の引き継ぎ資料<span>下書き</span></p>
      {preview ? (
        <dl>
          {rows.map(({ label, value }) => (
            <div className={styles.line} key={label}>
              <dt>{label}</dt>
              <dd><span className={styles.value}>{value}</span></dd>
            </div>
          ))}
        </dl>
      ) : (
        rows.map(({ label, value, source }) => (
          <details key={label}>
            <summary className={styles.line}>
              <span>{label}</span>
              <strong className={styles.value}>{value}</strong>
              <span className={styles.origin}>{source.label}</span>
            </summary>
            <blockquote>
              <p>{source.title}より</p>
              {source.text}
            </blockquote>
          </details>
        ))
      )}
    </div>
  )
}

export function HandoverExample({ animated = false }: { animated?: boolean }) {
  // Keep links shared before the handover example replaced the quote example.
  return (
    <figure className={animated ? styles.preview : styles.detail} id={animated ? undefined : "quote"}>
      <div className={styles.workspace}>
        {animated && <SourceFlow />}
        <div className={styles.folder}>
          <HandoverSheet preview={animated} />
        </div>
      </div>
      <figcaption>
        {!animated && <p>各行を開くと、元の記載を確認できます。</p>}
        <span>活用イメージ・架空の記入例</span>
        {animated && <ReplayHandover />}
      </figcaption>
    </figure>
  )
}
