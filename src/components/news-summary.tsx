import type { NewsListItem } from "@/lib/news-data"

type BadgeProps = {
  item: Pick<NewsListItem, "category" | "categoryColor">
  className?: string
}

export function NewsBadge({ item, className }: BadgeProps) {
  const classes = [
    "inline-block px-3 py-1 text-xs font-medium rounded-full",
    className,
    item.categoryColor,
  ]
  return <span className={classes.filter(Boolean).join(" ")}>{item.category}</span>
}

export function NewsListTitle({ item }: { item: NewsListItem }) {
  return (
    <>
      {item.title}
      {item.subtitle && (
        <span className="mt-1 block text-xs text-[#35655e] text-balance">{item.subtitle}</span>
      )}
    </>
  )
}
