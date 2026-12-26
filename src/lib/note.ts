export const NOTE_PROFILE_URL = "https://note.com/allovv"

const NOTE_API = "https://note.com/api/v2/creators/allovv/contents?kind=note"

/** 1時間ごとに再取得（noteへの投稿が自動で反映される） */
const REVALIDATE_SECONDS = 3600

export type NoteArticle = {
  key: string
  title: string
  url: string
  eyecatch: string | null
  publishedAt: string
  displayDate: string
  likeCount: number
}

type NoteApiContent = {
  key: string
  name: string
  noteUrl: string
  eyecatch: string | null
  publishAt: string
  likeCount: number
  status: string
}

type NoteApiResponse = {
  data?: {
    contents?: NoteApiContent[]
    isLastPage?: boolean
  }
}

function formatDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ""
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}.${m}.${day}`
}

async function fetchPage(page: number): Promise<NoteApiContent[]> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(`${NOTE_API}&page=${page}`, {
        next: { revalidate: REVALIDATE_SECONDS },
        // 返事が来ないまま待ち続けない。signal を渡すと、同じ描画の中での
        // 使い回し（React の fetch メモ化）も外れ、やり直しが本当に取りに行く
        signal: AbortSignal.timeout(6000),
      })
      if (!res.ok) throw new Error(`note API responded ${res.status}`)
      const json = (await res.json()) as NoteApiResponse
      if (!Array.isArray(json.data?.contents)) throw new Error("note API returned no contents")
      return json.data.contents
    } catch (error) {
      if (attempt >= 3) throw error
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt))
    }
  }
}

/**
 * note の公開記事を新しい順に取得する。
 * 公開後の再生成で失敗した時は、あえて例外にする。Next.js が前回うまく作れたページを
 * 残すので、記事一覧が消えたページに置き換わらない。
 * ビルド中と開発中は残すページが無いので、空配列を返して先へ進める。
 */
export async function getNoteArticles(limit = 8): Promise<NoteArticle[]> {
  try {
    const collected: NoteApiContent[] = []
    for (let page = 1; page <= 3 && collected.length < limit; page++) {
      const contents = await fetchPage(page)
      if (contents.length === 0) break
      collected.push(...contents)
    }

    return collected
      .filter((c) => c.status === "published")
      .slice(0, limit)
      .map((c) => ({
        key: c.key,
        title: c.name,
        url: c.noteUrl,
        eyecatch: c.eyecatch || null,
        publishedAt: c.publishAt,
        displayDate: formatDate(c.publishAt),
        likeCount: c.likeCount ?? 0,
      }))
  } catch (error) {
    console.error("Failed to fetch note articles:", error)
    const regenerating =
      process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build"
    if (regenerating) throw error
    return []
  }
}
