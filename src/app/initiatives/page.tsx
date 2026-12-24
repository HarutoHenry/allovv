import { CopyLine, Sentences } from "@/components/phrase-wrap"
import { SiteImage } from "@/components/site-image"
import Link from "next/link"
import storyStyles from "@/components/guides/initiative-story.module.css"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { Navigation } from "@/components/navigation"
import { initiativeArticles } from "@/lib/initiative-articles"
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo"

const title = "Allovvの取り組み"
const path = "/initiatives"

export const metadata = pageMetadata({
  title: "不動産のAI活用と法人のAI研修・FDEの取り組み",
  description: "不動産の現場でのヒアリングから始める業務の仕組み化と、企業向けのAI研修・FDEを紹介します。重説の下書きなど、具体的な業務例もご覧いただけます。",
  path,
  images: ["/images/initiatives/overview.webp"],
})

const initiatives = [
  {
    title: "AI導入・業務改善",
    description: "日々の仕事の流れを一緒に整理し、AIに任せる作業と人が確認する箇所を決めます。現場のツールに合わせて実装し、運用に定着するまで伴走します。",
    href: "/services/ai-consulting",
    label: "AI導入支援の内容を見る",
    color: "from-mint-light/70",
  },
  {
    title: "AI研修",
    description: "自社の業務や書類を題材に、指示の出し方や回答の確認を実践します。研修だけのご相談も可能です。",
    href: "/services/ai-training",
    label: "AI研修の内容を見る",
    color: "from-lavender-bg",
  },
  {
    title: "AIクリエイティブ制作",
    description: "伝えたい内容や使う場所に合わせて、生成AIを活用した画像・動画・広告コピーを制作します。",
    href: "/#creative",
    label: "クリエイティブ制作例を見る",
    color: "from-pink-light",
  },
]

export default function InitiativesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "トップ", path: "/" }, { name: title, path }])} />
      <Navigation />
      <main id="main" className="bg-linear-to-b from-soft-bg via-white to-soft-bg text-navy">
        <div className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8 md:pt-36 md:pb-28">
          <nav aria-label="パンくずリスト" className="flex flex-wrap items-center gap-2 text-sm text-navy/70">
            <Link href="/" className="underline underline-offset-4">トップ</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>

          <div className="mt-8 grid items-center gap-7 md:grid-cols-[1.1fr_1fr] md:gap-12">
            <div>
              <h1 className="text-[clamp(1.75rem,4vw,3.25rem)] leading-tight font-bold tracking-tight">{title}</h1>
              <p className="mt-5 max-w-[30em] text-base leading-[1.9] text-navy/80 md:text-lg">
                <CopyLine>現場の業務を洗い出し、<wbr />AIで改善できるところから<wbr />仕組みを作ります。</CopyLine>
                <CopyLine>社員が仕事でAIを使えるようになるための研修や、</CopyLine>
                <CopyLine>AIを使った制作にも取り組んでいます。</CopyLine>
              </p>
            </div>
            <SiteImage
              src="/images/initiatives/overview.webp"
              alt=""
              width={960}
              height={540}
              sizes="(min-width: 1152px) 500px, (min-width: 768px) 44vw, calc(100vw - 40px)"
              className="h-auto w-full rounded-2xl border border-navy/10"
              loading="eager"
            />
          </div>

          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2">
            {initiativeArticles.map(topic => (
              <section id={topic.id} key={topic.id} data-topic={topic.id} className={storyStyles.card}>
                <Link href={topic.path} aria-labelledby={`${topic.id}-category ${topic.id}-title`}>
                  <span className={storyStyles.cardArt}>
                    <SiteImage src={topic.art} alt="" fill sizes="(min-width: 1152px) 520px, (min-width: 768px) 46vw, 94vw" />
                  </span>
                  <p id={`${topic.id}-category`} className={storyStyles.category}>{topic.category}</p>
                  <h2 id={`${topic.id}-title`}>{topic.heading.join("")}</h2>
                  <p>{topic.summaryLines.map(line => <CopyLine key={line}>{line}</CopyLine>)}</p>
                  <span id={topic.id === "real-estate-ai" ? "real-estate-ai-actions" : undefined} className={storyStyles.cardRead}>取り組みを読む <span aria-hidden="true">→</span></span>
                </Link>
              </section>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
            {initiatives.map((initiative) => (
              <section
                key={initiative.href}
                className={`flex flex-col rounded-2xl border border-navy/10 bg-linear-to-br to-white p-5 sm:p-6 ${initiative.color}`}
              >
                <h2 className="text-xl leading-snug font-bold">{initiative.title}</h2>
                <p className="mt-3 grow text-[15px] leading-[1.85] text-navy/80"><Sentences>{initiative.description}</Sentences></p>
                <Link
                  href={initiative.href}
                  className="mt-3 flex min-h-11 items-center gap-2 self-start text-sm leading-snug font-bold underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
                >
                  {initiative.label} <span aria-hidden="true">→</span>
                </Link>
              </section>
            ))}
          </div>

          <section className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-navy/12 pt-7 sm:flex-row sm:items-center md:mt-16">
            <div>
              <h2 className="text-xl font-bold">AI活用・制作について相談する</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/80"><Sentences>改善したい業務や、作りたいものをお聞かせください。</Sentences></p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full bg-navy px-5 text-sm font-bold text-white transition-colors hover:bg-navy-dark"
            >
              お問い合わせ <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>
      </main>
      <Footer seamless />
    </>
  )
}
