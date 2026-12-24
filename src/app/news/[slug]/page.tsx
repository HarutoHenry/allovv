import { SiteImage } from "@/components/site-image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { NewsBadge } from "@/components/news-summary"
import { PhraseWrap } from "@/components/phrase-wrap"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { newsItems } from "@/lib/news-data"
import { ORG_ID, SITE_URL, breadcrumbJsonLd, pageMetadata } from "@/lib/seo"
import { CaseStudy } from "./case-study"
import { NewsBody } from "./news-body"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }))
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params
  return newsItems.find((item) => item.slug === slug)
}

export async function generateMetadata({ params }: Props) {
  const item = await getArticle(params)
  if (!item) return {}

  return pageMetadata({
    title: item.title,
    description: item.description,
    path: item.path,
    article: { publishedTime: item.publishedTime },
    images: item.image ? [item.image] : undefined,
  })
}

export default async function NewsDetailPage({ params }: Props) {
  const item = await getArticle(params)
  if (!item) notFound()

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: item.title,
      ...(item.subtitle && { alternativeHeadline: item.subtitle }),
      description: item.description,
      datePublished: item.publishedTime,
      url: `${SITE_URL}${item.path}`,
      ...(item.image && { image: [`${SITE_URL}${item.image}`] }),
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
    },
    breadcrumbJsonLd([
      { name: "TOP", path: "/" },
      { name: "お知らせ", path: "/news" },
      { name: item.title, path: item.path },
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
              <NewsBadge item={item} />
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
                <SiteImage
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  fill
                  preload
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

          <NewsBody body={item.body} />
          {item.caseStudy && <CaseStudy study={item.caseStudy} />}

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
