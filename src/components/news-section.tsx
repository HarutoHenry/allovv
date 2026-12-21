"use client"

import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import type { NewsListItem } from "@/lib/news-data"
import { NewsBadge, NewsListTitle } from "@/components/news-summary"

export function NewsSection({ items }: { items: NewsListItem[] }) {
  const { ref, isVisible } = useScrollAnimation()
  const reveal = isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
  const revealRow = isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"

  return (
    <section id="news" className="py-[clamp(7rem,10vw,9rem)] bg-lavender-bg">
      <div ref={ref} className="max-w-[900px] mx-auto px-5 text-center">
        {/* Section Label */}
        <p className={`font-display font-light text-xs tracking-[0.2em] uppercase text-accent-purple mb-6 transition-all duration-600 ${reveal}`}>
          NEWS
        </p>

        {/* Heading */}
        <h2 className={`text-navy font-bold text-2xl md:text-3xl leading-relaxed mb-16 transition-all duration-600 delay-100 ${reveal}`}>
          最新のお知らせ
        </h2>

        {/* News List */}
        <ul className={`glass-card divide-y divide-navy/8 overflow-hidden text-left mb-12 transition-all duration-600 delay-200 ${reveal}`}>
          {items.map((item, index) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`group flex flex-col md:flex-row md:items-center gap-2 md:gap-6 px-6 md:px-8 py-6 transition-all duration-500 hover:bg-white/70 ${revealRow}`}
                style={{ transitionDelay: `${250 + index * 100}ms` }}
              >
                <div className="flex items-center gap-4 shrink-0">
                  <time className="font-display text-sm text-navy/50 tabular-nums w-24">
                    {item.date}
                  </time>
                  <NewsBadge item={item} className="whitespace-nowrap" />
                </div>
                <h3 className="flex-1 text-navy text-sm leading-relaxed group-hover:text-accent-purple transition-colors">
                  <NewsListTitle item={item} />
                </h3>
                <svg
                  className="hidden md:block w-4 h-4 text-navy/30 shrink-0 transition-all group-hover:text-accent-purple group-hover:translate-x-1"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          href="/news"
          className={`inline-flex items-center gap-2 px-8 py-4 bg-white text-navy font-medium rounded-full transition-all hover:-translate-y-0.5 hover:shadow-lg ${reveal}`}
          style={{ transitionDelay: '500ms' }}
        >
          すべて見る
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
