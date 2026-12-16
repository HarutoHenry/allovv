import { ReplayHandover } from "./replay-handover"
import styles from "./training-hero.module.css"

const sources = { mail: "メール", meeting: "会議メモ", log: "申込一覧", proposal: "会場資料" }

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
          <li key={key}><SourceIcon kind={key} />{sources[key]}</li>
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

export function HandoverExample() {
  const rows = [
    ["参加予定", "32名"],
    ["会場", "別館ホール"],
    ["社内用", "9時集合・受付準備"],
    ["社外用", "10時開始・別館へ"],
    ["案内図", "要確認"],
  ]
  return (
    <figure className={styles.preview}>
      <div className={styles.workspace}>
        <SourceFlow />
        <div className={styles.folder}>
          <div className={styles.sheet}>
            <p className={styles.heading}>説明会の案内資料<span>下書き</span></p>
            <dl>
              {rows.map(([label, value]) => (
                <div className={styles.line} key={label}>
                  <dt>{label}</dt>
                  <dd><span className={styles.value}>{value}</span></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <figcaption>
        <span>活用イメージ・架空の記入例</span>
        <ReplayHandover />
      </figcaption>
    </figure>
  )
}
