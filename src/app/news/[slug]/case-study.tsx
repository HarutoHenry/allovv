import Link from "next/link"
import { JusetsuFlow } from "@/components/guides/jusetsu-flow"
import { PhraseWrap, Sentences } from "@/components/phrase-wrap"
import type { NewsCaseStudy } from "@/lib/news-data"

export function CaseStudy({ study }: { study: NewsCaseStudy }) {
  return (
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
  )
}
