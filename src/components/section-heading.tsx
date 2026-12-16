import type { ReactNode } from "react"
import { ScrollReveal } from "./scroll-reveal"
import styles from "./section-heading.module.css"

export function SectionHeading({ label, children, id }: { label: string; children: ReactNode; id?: string }) {
  return (
    <ScrollReveal threshold={0.1} className={styles.heading}>
      <div className="mb-4 overflow-hidden">
        <p lang="en" className="text-center font-display font-light text-xs tracking-[0.2em] uppercase text-[#5fb8ab] leading-[1.6]">
          {label}
        </p>
      </div>
      <div className="overflow-hidden">
        <h2 id={id} className="text-center text-navy font-bold text-2xl md:text-3xl leading-relaxed">
          {children}
        </h2>
      </div>
    </ScrollReveal>
  )
}
