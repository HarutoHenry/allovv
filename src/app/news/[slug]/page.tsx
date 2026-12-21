import { PhraseWrap, Sentences } from "@/components/phrase-wrap"
import { JusetsuFlow } from "@/components/guides/jusetsu-flow"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { newsItems } from "@/lib/news-data"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { ORG_ID, SITE_URL, breadcrumbJsonLd, pageMetadata } from "@/lib/seo"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }))
}

/** 表示用の「2026.08.30」→ 検索エンジン向けの「2026-08-30」 */
function isoDate(date: string) {
  return date.replace(/\./g, "-")
}

function summary(body: string) {
  return body.slice(0, 120).replace(/[#*\n]/g, "")
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const item = newsItems.find((n) => n.slug === slug)
  if (!item) return {}
  return pageMetadata({
    title: item.title,
    description: item.description ?? summary(item.body),
    path: `/news/${item.slug}`,
    article: { publishedTime: isoDate(item.date) },
    images: item.image ? [item.image] : undefined,
  })
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params
  const item = newsItems.find((n) => n.slug === slug)
  if (!item) notFound()

  const paragraphs = item.body.split("\n\n")
  const study = item.caseStudy

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: item.title,
      ...(item.subtitle && { alternativeHeadline: item.subtitle }),
      description: item.description ?? summary(item.body),
      datePublished: isoDate(item.date),
      url: `${SITE_URL}/news/${item.slug}`,
      ...(item.image && { image: [`${SITE_URL}${item.image}`] }),
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
    },
    breadcrumbJsonLd([
      { name: "TOP", path: "/" },
      { name: "お知らせ", path: "/news" },
      { name: item.title, path: `/news/${item.slug}` },
    ]),
  ]

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navigation />
      <main id="main" className="min-h-screen bg-white pt-32 pb-24">
        <div className="max-w-[720px] mx-auto px-5">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-navy/40 mb-12">
            <Link href="/" className="hover:text-navy transition-colors">TOP</Link>
            <span>/</span>
            <Link href="/news" className="hover:text-navy transition-colors">お知らせ</Link>
            <span>/</span>
            <span className="text-navy/60">{item.category}</span>
          </div>

          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-5">
              <span className="font-display text-sm text-navy/40">{item.date}</span>
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${item.categoryColor}`}>
                {item.category}
              </span>
            </div>
            <h1 className={`text-navy text-xl md:text-2xl leading-relaxed ${item.subtitle ? "font-bold" : ""}`}>
              {item.title}
            </h1>
            {item.subtitle && (
              <p className="mt-3 text-base md:text-lg font-medium text-[#22665e]">
                <PhraseWrap text={item.subtitle} />
              </p>
            )}
          </div>

          {item.image && (
            <figure className="mb-12 -mx-5 sm:mx-0">
              <div className="relative aspect-[4/3] sm:rounded-xl overflow-hidden bg-navy/5">
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  fill
                  priority
                  sizes="(min-width: 760px) 720px, 100vw"
                  className="object-cover"
                />
              </div>
              {item.imageCaption && (
                <figcaption className="mt-3 px-5 sm:px-0 text-xs text-navy/45 leading-relaxed">
                  {item.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="w-full h-px bg-navy/10 mb-12" />

          {/* Body */}
          <div className="prose-custom text-navy/80 text-sm leading-[2]">
            {paragraphs.map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-navy text-base font-medium mt-12 mb-4">
                    {block.replace("## ", "")}
                  </h2>
                )
              }
              if (block.startsWith("- ")) {
                const items = block.split("\n").filter((l) => l.startsWith("- "))
                return (
                  <ul key={i} className="list-disc list-outside pl-5 mb-6 space-y-2">
                    {items.map((li, j) => (
                      <li key={j} className="text-balance">{li.replace(/^- /, "").replace(/\*\*/g, "")}</li>
                    ))}
                  </ul>
                )
              }
              if (!block.includes("**") && !/https?:/.test(block)) {
                return <p key={i} className="mb-6"><Sentences>{block}</Sentences></p>
              }
              const withBold = block.replace(/\*\*(.+?)\*\*/g, (_, t) => `<strong>${t}</strong>`)
              const withLinks = withBold.replace(
                /(https?:\/\/[^\s<]+)/g,
                `<a href="$1" target="_blank" rel="noopener noreferrer" class="text-accent-purple underline underline-offset-2 hover:opacity-70 break-all transition-opacity">$1</a>`
              )
              return (
                <p key={i} className="mb-6" dangerouslySetInnerHTML={{ __html: withLinks }} />
              )
            })}
          </div>

          {study && (
            <>
              <section className="mt-10 space-y-5 border-t border-navy/10 pt-10 text-sm text-navy/85">
                <h2 className="text-xl font-bold leading-relaxed text-navy">
                  <PhraseWrap text={study.heading} />
                </h2>
                {study.solution.map((paragraph) => (
                  <p key={paragraph} className="whitespace-pre-line leading-[2]"><Sentences>{paragraph}</Sentences></p>
                ))}
              </section>

              {study.video === "jusetsu" && (
                <div className="mt-10 border-t border-navy/10 pt-10 [--sub:#415a60] [--flow-width:100%] [&_video]:max-h-[calc(100svh-7rem)]">
                  <JusetsuFlow />
                </div>
              )}

              <section aria-labelledby="customer-feedback" className="mt-10 border-y border-[#bfdcd6] bg-soft-bg px-5 py-7 sm:px-8 sm:py-9">
                <h2 id="customer-feedback" className="text-navy text-lg font-bold">
                  お客様の声<span className="ml-3 text-xs font-medium text-[#35655e]">ご感想の要約</span>
                </h2>
                <div className="mt-5 space-y-4 text-sm text-navy">
                  {study.customerFeedback.map((paragraph) => (
                    <p key={paragraph} className="leading-[2]"><Sentences>{paragraph}</Sentences></p>
                  ))}
                </div>
              </section>

              <section className="mt-10 text-navy">
                <h2 className="text-xl font-bold leading-relaxed">
                  <PhraseWrap text="御社の業務も、一緒に見直しませんか。" />
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-[2] text-navy/85">
                  <Sentences>{study.closing}</Sentences>
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <Link href="/#contact" className="svc-btn svc-btn--pastel">
                    自社の業務を相談する <span aria-hidden="true">→</span>
                  </Link>
                  <Link href={study.relatedLink.href} className="inline-flex items-center gap-2 text-sm font-semibold text-[#22665e] underline decoration-[#88c8bd] underline-offset-4 hover:decoration-current">
                    {study.relatedLink.label} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </section>
            </>
          )}

          <div className="w-full h-px bg-navy/10 mt-16 mb-10" />

          {/* Back */}
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-navy/60 hover:text-navy transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            お知らせ一覧へ戻る
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
