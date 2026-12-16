import type { ReactNode } from "react"
import { ReplayHandover } from "@/components/guides/replay-handover"
import layout from "../real-estate-ai/real-estate.module.css"
import styles from "./training.module.css"
import art from "./work-examples.module.css"

function MeetingScreen() {
  return (
    <figure>
      <div className={art.call}>
        <h3>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="5" width="14" height="14" rx="3" />
            <path d="m16 10 6-4v12l-6-4" />
          </svg>
          展示会の準備会議
          <span>12:08</span>
        </h3>
        <div className={art.people} aria-hidden="true">
          <div>
            <svg viewBox="0 0 120 94">
              <path fill="#b4ccc9" d="M0 0h120v94H0z" />
              <path fill="#d4e6e2" d="M9 0h22v33H9zm26 0h22v33H35zM9 37h48v35H9z" />
              <path fill="#314763" d="M17 95q1-23 31-29h24q30 6 31 29" />
              <path fill="#fff" d="M43 67h34L67 95H53z" />
              <path fill="#698db6" d="m54 75 6-4 6 4-4 5 3 15H55l3-15z" />
              <path fill="#edb18c" d="M51 51h18v16l-9 6-9-6z" />
              <rect x="39" y="19" width="42" height="42" rx="19" fill="#ffd4b4" />
              <path fill="#293946" d="M40 41Q27 7 60 9q27-1 21 31l-6-12q-11-1-18-8-3 6-14 10z" />
              <g fill="none" stroke="#364958" strokeWidth="1.65">
                <rect x="44" y="35" width="13" height="9" rx="3" />
                <rect x="63" y="35" width="13" height="9" rx="3" />
                <path d="M57 38h6m-8 12q5 4 10 0" />
              </g>
            </svg>
            <span>田中</span>
          </div>
          <div className={art.speaker}>
            <svg viewBox="0 0 120 94">
              <path fill="#d9d6ed" d="M0 0h120v94H0z" />
              <path fill="#c5c1df" d="M79 0h4v94h-4zm8 0h33v94H87z" />
              <path fill="#343442" d="M32 72Q25 6 60 7q29-2 29 64z" />
              <path fill="#43857f" d="M16 95q2-27 45-30 43 3 43 30" />
              <path fill="#f6b796" d="M51 48h18v20l-9 9-9-9z" />
              <path fill="#fff" d="m49 63 11 13-10 6-5-16zm22 0L60 76l10 6 5-16z" />
              <path fill="#ffdbbf" d="M39 34q18-4 25-14 4 11 16 13 0 27-20 28-20-1-21-27" />
              <path fill="#453941" d="M49 35h3v4h-3zm18 0h3v4h-3z" />
              <path fill="#af5b5e" d="M54 48h11q-5 9-11 0" />
              <path d="M37 42v6m45-6v6" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span>佐藤</span>
            <i />
          </div>
          <div>
            <svg viewBox="0 0 120 94">
              <path fill="#e3d6c4" d="M0 0h120v94H0z" />
              <path fill="#f1e8d7" d="M72 10h40v52H72z" />
              <path fill="#c2d3bc" d="M76 57q20-42 32-24v24z" />
              <path fill="#3a4657" d="M16 95q2-26 42-29 40 3 43 29" />
              <path fill="#f5c198" d="M48 48h19v22q-9 10-19 0z" />
              <rect x="37" y="18" width="41" height="44" rx="19" fill="#ffd7b4" />
              <path fill="#54403a" d="M37 42q-7-8-4-17-5-13 11-13 4-10 18-4 11-5 19 6 7 3-1 13l-2 14-6-15q-22 7-30-1z" />
              <path d="M47 38v1m18-1v1" stroke="#503e3b" strokeWidth="3" strokeLinecap="round" />
              <path d="M50 50q6 4 12-1" fill="none" stroke="#995b49" strokeWidth="1.6" />
            </svg>
            <span>森</span>
          </div>
        </div>
        <blockquote><b>佐藤</b>木曜までに私が案内文を作ります。公開日は次回決めましょう。</blockquote>
      </div>
      <div className={art.minutes}>
        <h4>AIによる議事録の要約</h4>
        <p><b>決定</b>案内文の作成<span>佐藤・木曜まで</span></p>
        <p><b>保留</b>公開日<span>次回の会議で決定</span></p>
      </div>
      <figcaption>発言を決定事項と保留事項に分け、木曜が「作成期限」として記録されているか確かめます。</figcaption>
    </figure>
  )
}

function MailThread() {
  return (
    <figure>
      <div className={art.inbox}>
        <h3>会議用チェアの見積依頼</h3>
        <div className={art.sender}>
          <span aria-hidden="true">山</span>
          <b>山本 健太</b>東浜商事
          <time>10:24</time>
        </div>
        <blockquote>先日ご提案いただいた会議用チェア30脚分のお見積もりを、送料込みでお願いできますか。</blockquote>
      </div>
      <div className={art.reply}>
        <h4>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4 2 11l8 7v-4c6 0 9 1 12 6 0-8-4-12-12-12z" /></svg>
          返信<span>AIの下書き</span>
        </h4>
        <dl>
          <div><dt>宛先</dt><dd>山本 健太 様</dd></div>
          <div><dt>件名</dt><dd>Re: 会議用チェアの見積依頼</dd></div>
        </dl>
        <p>東浜商事株式会社　山本様</p>
        <p>お世話になっております。<br />みなと家具の田中です。</p>
        <p>30脚分のお見積もりのご依頼、ありがとうございます。送料の算出にあたり、<mark>納品先のご住所</mark>をお知らせいただけますでしょうか。</p>
      </div>
      <figcaption>見積もりに必要な情報をAIに洗い出してもらい、宛先と確認事項を見直してから返信します。</figcaption>
    </figure>
  )
}

function Presentation() {
  return (
    <figure>
      <div className={art.prompt}>
        <h3>AIへの指示</h3>
        <p>展示会の来場者は前回120名、今回180名。人数の変化と増加率を、社外向けのスライド1枚にまとめて。</p>
      </div>
      <svg className={art.down} viewBox="0 0 24 32" aria-hidden="true"><path d="M12 0v30m-9-9 9 9 9-9" /></svg>
      <div className={art.slide}>
        <h4>展示会の来場実績</h4>
        <div className={art.increase}>前回比<b>+50<small>%</small></b></div>
        <div className={art.chart}>
          <div><span>120名</span><i />前回</div>
          <div><span>180名</span><i />今回</div>
        </div>
      </div>
      <div className={art.replay}><ReplayHandover label="指示からスライドができるまでをもう一度見る" /></div>
      <figcaption>社内の集計から社外に出せる数字を選び、グラフの高さや増加率を元の数字と照らし合わせます。</figcaption>
    </figure>
  )
}

function SalesRecord() {
  return (
    <figure>
      <div className={art.deal}>
        <div className={art.account}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 21h20M4 21V3h10v18m0-12h6v12M8 7h2m-2 4h2m-2 4h2m7-2h.5M17 17h.5" /></svg>
          北浜物流株式会社
          <span>担当　田中</span>
        </div>
        <h3>横浜倉庫への端末導入</h3>
        <ol aria-label="案件の進み具合">
          <li>初回訪問</li><li aria-current="step">提案準備</li><li>見積提出</li><li>受注</li>
        </ol>
        <div className={art.timeline}>
          <div>
            <h4><time>5/12</time>訪問メモ</h4>
            <blockquote>全拠点での導入は未定。まず横浜で10台試したい。月末の稟議に初期費用と月額の内訳が必要。</blockquote>
          </div>
          <div>
            <h4><time>5/19</time>次回の訪問に向けて<span>AIの提案</span></h4>
            <dl>
              <dt>用意するもの</dt>
              <dd>初期費用と月額を分けた10台分の見積書</dd>
              <dt>先方に聞くこと</dt>
              <dd>「どんな結果が出れば、他の拠点でも導入を検討できますか？」</dd>
            </dl>
          </div>
        </div>
      </div>
      <figcaption>訪問メモから次の提案を準備します。お客様が希望した条件と、こちらから提案する内容を区別します。</figcaption>
    </figure>
  )
}

const topics = [
  { name: "会議要約", task: "決定事項と保留を分ける", Example: MeetingScreen },
  { name: "メール自動化", task: "見積依頼への返信を作る", Example: MailThread },
  { name: "社内外用 資料作成", task: "集計からスライドを作る", Example: Presentation },
  { name: "営業効率化", task: "訪問メモから次の提案を練る", Example: SalesRecord },
]

export function PracticeExamples({ children }: { children: ReactNode }) {
  return (
    <div className={`${layout.columns} ${styles.gallery}`}>
      <div className={`${layout.prose} ${styles.lesson}`} id="examples">
        {children}
        <fieldset className={styles.picker}>
          <legend>練習する業務を選ぶ</legend>
          {topics.map(({ name, task }, index) => (
            <label key={name}>
              <input type="radio" name="practice" value={index} defaultChecked={index === 0} aria-controls={`practice-${index}`} />
              <strong>{name}</strong>
              <span>{task}</span>
              <i aria-hidden="true" />
            </label>
          ))}
        </fieldset>
      </div>
      <div className={styles.sheets} id="report">
        <div id="report-example" aria-live="polite" className={art.examples}>
          {topics.map(({ name, Example }, index) => (
            <div id={`practice-${index}`} key={name} className={styles.sample}>
              <Example />
            </div>
          ))}
        </div>
        <small className={art.disclaimer}>研修のイメージ・架空の業務例</small>
      </div>
    </div>
  )
}
