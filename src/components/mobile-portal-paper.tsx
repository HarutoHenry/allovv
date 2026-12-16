import Link from "next/link"
import styles from "./hero-section.module.css"

// Both sheets are rectangular. Only the alpha in the liquid film defines the opening.
export function MobilePortalPaper() {
  return (
    <div className={styles.paper} aria-hidden="true">
      <svg viewBox="-240 -132 480 264" className={styles.drawing} focusable="false">
        <defs>
          <clipPath id="mobile-portal-wash" clipPathUnits="objectBoundingBox">
            <path transform="translate(1.25 0)" d="M-2,-.2 H0 C.19,.07 -.16,.29 -.06,.47 S.18,.74 .01,1.2 H-2Z" />
          </clipPath>
          <pattern id="survey-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="#91c9c4" strokeWidth=".45" opacity=".38" />
          </pattern>
          <pattern id="survey-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(33)">
            <path d="M0 0V5" stroke="#aed9cd" opacity=".5" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="-240" y="-132" width="480" height="264" fill="#1c454d" />
        <rect x="-240" y="-132" width="480" height="264" fill="url(#survey-grid)" />
        <g stroke="#b6d6ce" fill="none" strokeLinejoin="round">
          <path d="M-215 39 -147 14 -120 64 -80 45 -51 96 M-204 -53 -163 3 -112 -22 -134 -68 M-2 -132 32 -77 90 -109 75 -132 M130 -49 215 -99 M163 31 247 -8" opacity=".55" />
          <path d="M-230 116 244 -99 M-223 128 245 -84 M-95 -132 23 132 M-79 -132 42 132" strokeWidth="1.25" opacity=".8" />
          <path d="m-87 -36 58 -26 28 62 -58 26z" fill="url(#survey-hatch)" stroke="#ddf9e5" strokeWidth="1.8" />
          <path d="m-81 -28 15 -7 8 18 -15 7z M-97 -40 -34 -69 M-98 -44 -95 -36 M-37 -73 -33 -65" opacity=".85" />
        </g>
        <g stroke="#c7e8d7" strokeWidth="1" fill="none">
          <path d="M-92 -36h10m-5 -5v10 M-6 0H4m-5 -5v10 M-34 -62h10m-5 -5v10 M-64 26h10m-5 -5v10" />
          <path d="m104 30 16 -8 10 19 -16 8z m28 -13 28 -12 8 18 -27 12z" opacity=".55" />
        </g>
        <g transform="translate(17 -17)" fill="#eef8eb">
          <text fontSize="8" letterSpacing="1.3">物件資料 ／ 架空の土地</text>
          <text y="27" fontSize="24" fontFamily="serif" fontWeight="600">販売図面</text>
          <text y="48" fontSize="12">登記簿面積　120.00 ㎡</text>
        </g>
      </svg>
      <div className={styles.draftLayer}>
        <div className={styles.form}>
          <p>土地売買　／　下書き例</p>
          <strong>重要事項説明書</strong>
          <dl>
            <div><dt>所在地</dt><dd>○○市○○町</dd></div>
            <div><dt>登記簿面積</dt><dd>120.00 ㎡</dd></div>
            <div><dt>実測面積</dt><dd>要確認</dd></div>
          </dl>
        </div>
      </div>
    </div>
  )
}

export function MobilePortalCaption() {
  return (
    <div className={styles.portalCaption}>
      <div className={styles.readout}>
        <div className={styles.sourceCopy}>
          <h2>一枚の物件資料から。</h2>
          <p>スクロールで、重説の下書きへ。<span aria-hidden="true"> ↓</span></p>
        </div>
        <div className={styles.writingCopy}>
          <h2>重説の下書きに転記。</h2>
          <p>AIが資料から所在地や面積を拾います。</p>
        </div>
        <div className={styles.reviewCopy}>
          <h2>AI <span>×</span> 不動産事業</h2>
          <p>担当者が照合・追記し、宅建士が最終確認します。</p>
        </div>
      </div>
      <div className={styles.portalLinks}>
        <Link href="/initiatives">依頼・取り組みを見る <span aria-hidden="true">→</span></Link>
        <div className={styles.relatedLinks}>
          <Link href="/services/ai-training">AI研修</Link>
          <span aria-hidden="true">・</span>
          <Link href="/services/ai-consulting" aria-label="FDE・AI仕組み化の支援を見る">FDE <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
  )
}
