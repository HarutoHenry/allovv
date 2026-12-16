import type { initiativeArticles } from "@/lib/initiative-articles"
import styles from "./article-cover.module.css"

export function ArticleCoverText({ article }: {
  article: (typeof initiativeArticles)[number]
}) {
  return (
    <span className={styles.copy}>
      <span className={styles.title}>{article.title}</span>
      {"subtitle" in article && (
        <span className={styles.subtitle}>
          {article.subtitle[0]}<wbr />{article.subtitle[1]}
        </span>
      )}
      <span className={styles.read}>
        {article.action}<span aria-hidden="true">→</span>
      </span>
    </span>
  )
}
